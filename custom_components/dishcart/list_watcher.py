"""Watch one to-do entity of another integration and work on it in rounds.

Shared by the Bring! mirror (``bring_sync.py``) and the Alexa inbox
(``inbox.py``). Both follow the same rules:

* The list is only read with ``todo.get_items`` and only changed with the
  other ``todo.*`` services, never through another integration's internals.
* A round starts when the entity changes or reports an unchanged state (a
  poll of the other integration), never by polling of our own.
* Rounds never overlap. A request during a round leads to exactly one more
  round afterwards.
* A list that is unknown to Home Assistant raises a repair issue; a list that
  is only loading or unavailable is waited for.
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any

from homeassistant.components.todo import (
    DOMAIN as TODO_DOMAIN,
    TodoItemStatus,
    TodoServices,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_ENTITY_ID, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import (
    CALLBACK_TYPE,
    Event,
    EventStateChangedData,
    EventStateReportedData,
    HomeAssistant,
    State,
    callback,
)
from homeassistant.helpers import entity_registry as er, issue_registry as ir
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_state_report_event,
)

from .const import DOMAIN
from .models import BringSnapshotItem


class TodoListWatcher(ABC):
    """Base class: run ``_async_round`` whenever the watched list may have changed.

    Subclasses implement ``_async_round`` and may add listeners in
    ``_async_start_listeners``.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry[Any],
        *,
        entity_id: str,
        issue_id: str,
        task_name: str,
    ) -> None:
        """Prepare the watcher; nothing happens before ``async_start``."""
        self._hass = hass
        self._entry = entry
        self._entity_id = entity_id
        self._issue_id = issue_id
        self._task_name = task_name
        self._unsubscribers: list[CALLBACK_TYPE] = []
        self._running = False
        self._run_again = False

    # --- Life cycle -------------------------------------------------------------------

    @callback
    def async_start(self) -> None:
        """Start listening to the entity, then run one round."""
        self._unsubscribers = [
            *self._start_listeners(),
            async_track_state_change_event(
                self._hass, self._entity_id, self._on_entity_changed
            ),
            async_track_state_report_event(
                self._hass, self._entity_id, self._on_entity_reported
            ),
        ]
        self._check_entity_exists()
        self.async_request_run()

    @callback
    def async_stop(self) -> None:
        """Stop listening. A running round is cancelled with the config entry."""
        for unsubscribe in self._unsubscribers:
            unsubscribe()
        self._unsubscribers.clear()

    def _start_listeners(self) -> list[CALLBACK_TYPE]:
        """Return further listeners of a subclass; none by default."""
        return []

    @callback
    def _check_entity_exists(self) -> None:
        """Raise a repair issue if the chosen list is gone for good.

        A list that exists in the entity registry but has no state yet is
        still loading (for example Bring! starts after Dishcart); that is
        not a problem.
        """
        known = (
            self._hass.states.get(self._entity_id) is not None
            or er.async_get(self._hass).async_get(self._entity_id) is not None
        )
        if known:
            ir.async_delete_issue(self._hass, DOMAIN, self._issue_id)
            return
        ir.async_create_issue(
            self._hass,
            DOMAIN,
            self._issue_id,
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key=self._issue_id,
            translation_placeholders={"entity_id": self._entity_id},
        )

    # --- Triggers ---------------------------------------------------------------------

    @callback
    def _on_entity_changed(self, event: Event[EventStateChangedData]) -> None:
        """React to the entity appearing, changing or disappearing."""
        self._check_entity_exists()
        if event.data["new_state"] is not None:
            self.async_request_run()

    @callback
    def _on_entity_reported(self, event: Event[EventStateReportedData]) -> None:
        """React to a poll that changed nothing visible in the state.

        The item count can stay the same while items changed, so the list is
        read again. Reports during a running round are ignored: lists that
        poll write their state after every service call, including our own
        ``todo.get_items``, which would otherwise start round after round.
        """
        if not self._running:
            self.async_request_run()

    @callback
    def async_request_run(self) -> None:
        """Run one round now, or once more right after the running one."""
        if self._running:
            self._run_again = True
            return
        self._running = True
        self._entry.async_create_background_task(
            self._hass, self._async_run(), self._task_name
        )

    async def _async_run(self) -> None:
        """Run rounds until no further request came in while running."""
        try:
            while True:
                self._run_again = False
                await self._async_round()
                if not self._run_again:
                    return
        finally:
            self._running = False

    @abstractmethod
    async def _async_round(self) -> None:
        """Do the work of one round (implemented by subclasses)."""

    # --- Helpers for rounds -----------------------------------------------------------

    def _entity_state(self) -> State | None:
        """Return the entity's state if the list can be used right now."""
        state = self._hass.states.get(self._entity_id)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            return None
        return state

    async def _async_get_items(self) -> list[BringSnapshotItem]:
        """Read all items of the list (open and completed)."""
        response = await self._hass.services.async_call(
            TODO_DOMAIN,
            TodoServices.GET_ITEMS,
            {ATTR_ENTITY_ID: self._entity_id},
            blocking=True,
            return_response=True,
        )
        return parse_items(response.get(self._entity_id) if response else None)

    async def _async_call(self, service: TodoServices, data: dict[str, Any]) -> None:
        """Call a ``todo`` service on the watched entity and wait for it."""
        await self._hass.services.async_call(
            TODO_DOMAIN,
            service,
            {ATTR_ENTITY_ID: self._entity_id, **data},
            blocking=True,
        )


def parse_items(result: object) -> list[BringSnapshotItem]:
    """Read the answer of ``todo.get_items`` for one entity.

    Items are returned in the same form as the stored Bring! snapshot, which
    already describes one to-do item (name, completed, description, UID).

    Expected shape: ``{"items": [{"summary": ..., "uid": ..., "status": ...,
    "description": ...}]}``. Entries without a name are skipped.
    """
    raw_items = result.get("items") if isinstance(result, dict) else None
    items: list[BringSnapshotItem] = []
    for raw in raw_items if isinstance(raw_items, list) else []:
        if not isinstance(raw, dict):
            continue
        summary, uid, description = (
            raw.get("summary"),
            raw.get("uid"),
            raw.get("description"),
        )
        if not isinstance(summary, str) or not summary:
            continue
        items.append(
            BringSnapshotItem(
                name=summary,
                completed=raw.get("status") == TodoItemStatus.COMPLETED,
                description=description
                if isinstance(description, str) and description
                else None,
                uid=uid if isinstance(uid, str) else None,
            )
        )
    return items
