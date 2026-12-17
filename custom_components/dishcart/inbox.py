"""Take over items from the Alexa shopping list.

Since 2024 Alexa can no longer write to other shopping lists. The official
Alexa Devices integration shows the Alexa shopping list as a to-do entity,
so Dishcart uses it as an *inbox*:

1. "Alexa, add milk to my shopping list" puts "milk" on the Alexa list.
2. The Alexa entity reports a change; Dishcart reads the open items.
3. Each new item is added to the Dishcart list the normal way (category,
   merging, and from there on to Bring!), then removed from the Alexa list.

An item is marked as taken over *before* it is removed, and the mark is
stored. So an item is never added twice, even if removing fails, Home
Assistant restarts in between, or the next change arrives quickly. Marks of
items that are no longer on the Alexa list are forgotten.

Alexa sends one line of text per item. A number with an optional unit at the
end or the start is read as the quantity ("gurken 2 stück" -> Gurken, 2 pc;
"Zwei Tomate" -> Tomate, 2 pc), the rest is the item name
(``quantities.split_name_and_quantity``).
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.todo import TodoListEntityFeature, TodoServices
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_SUPPORTED_FEATURES
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from .categories import normalize_name
from .const import DOMAIN
from .list_watcher import TodoListWatcher
from .models import AlexaInboxState
from .quantities import split_name_and_quantity
from .shopping_list import ChangeOrigin, ShoppingList
from .store import DishcartStore

_LOGGER = logging.getLogger(__name__)

ISSUE_ENTITY_MISSING = "alexa_entity_missing"


def display_name(spoken: str, remembered: dict[str, str]) -> str:
    """Return how an item from Alexa is written on the list.

    Alexa writes everything in lower case. A name the household has used
    before keeps its known spelling; a new one starts with a capital letter.

    Examples: "milk" with "Milk" remembered -> "Milk"; "oat milk" -> "Oat milk".
    """
    spoken = " ".join(spoken.split())
    known = remembered.get(normalize_name(spoken))
    if known is not None:
        return known
    return spoken[:1].upper() + spoken[1:]


class AlexaInbox(TodoListWatcher):
    """Move new items from the Alexa list to the Dishcart list."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry[Any],
        store: DishcartStore,
        shopping_list: ShoppingList,
        *,
        entity_id: str,
    ) -> None:
        """Prepare the inbox; nothing happens before ``async_start``."""
        super().__init__(
            hass,
            entry,
            entity_id=entity_id,
            issue_id=ISSUE_ENTITY_MISSING,
            task_name=f"{DOMAIN} Alexa inbox",
        )
        self._store = store
        self._list = shopping_list

    @property
    def _state(self) -> AlexaInboxState:
        """Return the stored inbox state."""
        return self._store.data.sync.alexa

    async def _async_round(self) -> None:
        """Take over new open items and empty the Alexa list."""
        state = self._entity_state()
        if state is None:
            return
        can_remove = bool(
            int(state.attributes.get(ATTR_SUPPORTED_FEATURES, 0))
            & TodoListEntityFeature.DELETE_TODO_ITEM
        )
        try:
            items = await self._async_get_items()
        except HomeAssistantError as err:
            _LOGGER.debug("Could not read %s: %s", self._entity_id, err)
            return

        # Alexa gives every item a UID; items without one cannot be marked.
        open_items = {
            item.uid: item.name for item in items if not item.completed and item.uid
        }
        self._forget_marks_except(set(open_items))
        for uid, name in open_items.items():
            if uid not in self._state.processed_uids:
                self._take_over(uid, name)
        if can_remove:
            await self._async_remove_taken_over(list(open_items))

    def _take_over(self, uid: str, name: str) -> None:
        """Mark an Alexa item as taken over, then add it to the Dishcart list."""
        self._state.processed_uids.append(uid)
        self._store.async_schedule_save()
        remembered = {
            key: entry.name for key, entry in self._list.data.item_history.items()
        }
        spoken_name, quantity = split_name_and_quantity(name, self._list.units)
        self._list.async_add(
            display_name(spoken_name, remembered),
            quantity_text=quantity,
            origin=ChangeOrigin.ALEXA,
        )

    async def _async_remove_taken_over(self, open_uids: list[str]) -> None:
        """Remove taken-over items from the Alexa list.

        A failure is only logged at debug level: the items stay marked, are
        not added again, and removing is tried again with the next change.
        """
        uids = [uid for uid in open_uids if uid in self._state.processed_uids]
        if not uids:
            return
        try:
            await self._async_call(TodoServices.REMOVE_ITEM, {"item": uids})
        except HomeAssistantError as err:
            _LOGGER.debug("Could not empty %s: %s", self._entity_id, err)

    def _forget_marks_except(self, present: set[str]) -> None:
        """Forget marks of items that are no longer on the Alexa list."""
        kept = [uid for uid in self._state.processed_uids if uid in present]
        if kept != self._state.processed_uids:
            self._state.processed_uids[:] = kept
            self._store.async_schedule_save()
