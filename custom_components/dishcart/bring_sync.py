"""Mirror the local shopping list to a Bring! to-do list, in both directions.

Dishcart's own list leads; the Bring! list is a mirror. These
rules are only changed together with tests:

* **Identity** (2.1): items are matched by normalised name, because Bring!
  gives an item a new UID when it is renamed.
* **Push** (2.2): every local change becomes an *outbox entry*. The outbox is
  stored, so nothing is lost on a restart or while Bring! is unreachable, and
  it is sent in order through the ``todo.*`` services, with growing pauses
  between attempts after a failure.
* **Pull** (2.3): the Bring! list is read with ``todo.get_items`` whenever its
  entity reports an update (after every Bring! poll and after every own
  call) and compared with the *snapshot*: what Dishcart believes the Bring!
  list looks like. Only differences are changes made in Bring!.
* **No echoes**: after Dishcart sends a change, it applies the same change to
  the snapshot, so its own changes never come back as remote ones. Local
  changes are recorded with ``ChangeOrigin.BRING`` when they come from
  Bring!, and those are not sent back.
* **Conflicts**: an item with a change still waiting in the outbox is left
  alone by the pull; the local change is newer and is sent afterwards.
* **First connection** (2.4): merge both lists, or replace the local list
  with the Bring! list.

Bring! is only reached through Home Assistant's ``todo`` services, never
through its own API, so this works with any to-do list
that can add, change and remove items.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
import copy
from dataclasses import replace
from enum import StrEnum
import logging
from typing import Any
import uuid

from homeassistant.components.todo import (
    TodoItemStatus,
    TodoListEntityFeature,
    TodoServices,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_SUPPORTED_FEATURES
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers.event import async_call_later
from homeassistant.util import dt as dt_util

from .categories import normalize_name
from .const import DOMAIN
from .list_watcher import TodoListWatcher
from .models import (
    BringSnapshotItem,
    BringSyncState,
    ItemStatus,
    Measure,
    OutboxEntry,
    OutboxOperation,
    ShoppingItem,
)
from .quantities import UnitCatalog, format_quantity, parse_quantity
from .shopping_list import ChangeOrigin, ItemChange, ListChange, ShoppingList
from .store import DishcartStore

_LOGGER = logging.getLogger(__name__)

# Quantity and note share the Bring! description: "1,5 l, lactose-free".
DESCRIPTION_SEPARATOR = ", "
# Pauses between attempts after a failed send: 30 s, 1 min, 2 min ... 10 min.
RETRY_FIRST_SECONDS = 30
RETRY_MAX_SECONDS = 600
# What the to-do list must be able to do to act as a mirror.
REQUIRED_FEATURES = (
    TodoListEntityFeature.CREATE_TODO_ITEM
    | TodoListEntityFeature.UPDATE_TODO_ITEM
    | TodoListEntityFeature.DELETE_TODO_ITEM
)
ISSUE_ENTITY_MISSING = "bring_entity_missing"


class FirstSyncMode(StrEnum):
    """What to do when a Bring! list is connected for the first time."""

    MERGE = "merge"
    REPLACE = "replace"


# --- Pure helpers (no Home Assistant, fully unit tested) -----------------------------


def build_description(item: ShoppingItem, units: UnitCatalog, language: str) -> str:
    """Write quantity and note of an item as the Bring! description.

    Example: 1.5 l and the note "lactose-free" -> ``"1,5 l, lactose-free"``
    in German. Returns ``""`` when the item has neither.
    """
    parts = [format_quantity(item.quantity, units, language), item.note or ""]
    return DESCRIPTION_SEPARATOR.join(part for part in parts if part)


def split_description(
    text: str | None, units: UnitCatalog
) -> tuple[str | None, str | None]:
    """Read a Bring! description back into quantity text and note.

    The first comma-separated part is the quantity if it is made only of
    numbers with known units; everything else is the note.

    Examples::

        "1,5 l, lactose-free" -> ("1,5 l", "lactose-free")
        "500 g"               -> ("500 g", None)
        "organic, 3.5 %"      -> (None, "organic, 3.5 %")
        ""                    -> (None, None)
    """
    text = (text or "").strip()
    if not text:
        return None, None
    first, _, rest = text.partition(DESCRIPTION_SEPARATOR)
    quantity = parse_quantity(first, units)
    if quantity is None or not all(isinstance(p, Measure) for p in quantity.parts):
        return None, text
    return first.strip(), rest.strip() or None


def outbox_operations(
    change: ItemChange, describe: Callable[[ShoppingItem], str]
) -> list[tuple[OutboxOperation, str, str | None]]:
    """Turn one local item change into Bring! operations.

    Returns ``(operation, name in Bring!, value)`` tuples in the order they
    must be sent. ``describe`` writes the Bring! description of an item.

    Example: renaming "Milk" to "Oat milk" and checking it off gives
    ``[(RENAME, "Milk", "Oat milk"), (COMPLETE, "Oat milk", None)]``.
    """
    before, after = change.before, change.after
    if after is None:
        return [] if before is None else [(OutboxOperation.REMOVE, before.name, None)]
    if before is None:
        if after.status is ItemStatus.DONE:
            return []
        return [(OutboxOperation.ADD, after.name, describe(after))]

    operations: list[tuple[OutboxOperation, str, str | None]] = []
    name = before.name
    if after.name != before.name:
        operations.append((OutboxOperation.RENAME, before.name, after.name))
        name = after.name
    if after.status is not before.status:
        if after.status is ItemStatus.DONE:
            operations.append((OutboxOperation.COMPLETE, name, None))
        else:
            operations.append((OutboxOperation.REOPEN, name, describe(after)))
    elif describe(after) != describe(before):
        operations.append((OutboxOperation.SET_QUANTITY, name, describe(after)))
    return operations


def retry_delay(attempts: int) -> int:
    """Return the pause in seconds before the next attempt.

    Example: 1 failed attempt -> 30, 2 -> 60, 3 -> 120, from 6 on -> 600.
    """
    exponent = max(attempts - 1, 0)
    return int(min(RETRY_FIRST_SECONDS * 2**exponent, RETRY_MAX_SECONDS))


def index_items(items: Iterable[BringSnapshotItem]) -> dict[str, BringSnapshotItem]:
    """Key Bring! items by normalised name.

    If Bring! holds two items whose names differ only in spelling ("Milk",
    "milk"), the open one counts.
    """
    index: dict[str, BringSnapshotItem] = {}
    for item in items:
        key = normalize_name(item.name)
        current = index.get(key)
        if current is None or (current.completed and not item.completed):
            index[key] = item
    return index


def apply_operation(
    index: dict[str, BringSnapshotItem], entry: OutboxEntry, with_description: bool
) -> None:
    """Change ``index`` the way the Bring! list changes when ``entry`` is sent.

    Used both to plan the calls and to keep the snapshot equal to what
    Bring! holds after Dishcart's own changes (echo suppression).
    """
    key = normalize_name(entry.name)
    current = index.get(key)
    description = (entry.value or None) if with_description else None
    match entry.operation:
        case OutboxOperation.ADD | OutboxOperation.REOPEN:
            if current is None:
                index[key] = BringSnapshotItem(
                    name=entry.name, completed=False, description=description
                )
            else:
                index[key] = replace(
                    current,
                    completed=False,
                    description=description
                    if with_description
                    else current.description,
                )
        case OutboxOperation.COMPLETE:
            if current is not None:
                index[key] = replace(current, completed=True)
        case OutboxOperation.SET_QUANTITY:
            if current is not None and with_description:
                index[key] = replace(current, description=description)
        case OutboxOperation.RENAME:
            if current is not None and entry.value is not None:
                del index[key]
                # Bring! replaces a renamed item; its new UID is learned on
                # the next pull.
                index[normalize_name(entry.value)] = replace(
                    current, name=entry.value, uid=None
                )
        case OutboxOperation.REMOVE:
            index.pop(key, None)


def pending_names(outbox: Iterable[OutboxEntry]) -> set[str]:
    """Return the normalised names that still have a change waiting to be sent."""
    names: set[str] = set()
    for entry in outbox:
        names.add(normalize_name(entry.name))
        if entry.operation is OutboxOperation.RENAME and entry.value:
            names.add(normalize_name(entry.value))
    return names


# --- The mirror -----------------------------------------------------------------------


class BringSync(TodoListWatcher):
    """Keep one Bring! to-do entity in step with the local list.

    Created by ``__init__.py`` when a list is chosen in the options, started
    with ``async_start`` and stopped when the config entry unloads.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry[Any],
        store: DishcartStore,
        shopping_list: ShoppingList,
        *,
        entity_id: str,
        first_sync_mode: FirstSyncMode,
        language: str,
        paused: bool = False,
    ) -> None:
        """Prepare the mirror; nothing happens before ``async_start``.

        While ``paused`` (option "Bring! sync" off), local changes
        are still collected in the outbox but nothing is read or sent; they
        go out when the sync is switched on again.
        """
        super().__init__(
            hass,
            entry,
            entity_id=entity_id,
            issue_id=ISSUE_ENTITY_MISSING,
            task_name=f"{DOMAIN} Bring! sync",
        )
        self._store = store
        self._list = shopping_list
        self._first_sync_mode = first_sync_mode
        self._language = language
        self._paused = paused
        self._cancel_retry: CALLBACK_TYPE | None = None
        self._unreachable_logged = False

    @property
    def _state(self) -> BringSyncState:
        """Return the stored sync state."""
        return self._store.data.sync.bring

    def _start_listeners(self) -> list[CALLBACK_TYPE]:
        """Also listen to local list changes."""
        return [self._list.async_add_listener(self._on_list_change)]

    @callback
    def async_stop(self) -> None:
        """Stop listening and cancel a planned retry. The outbox stays stored."""
        super().async_stop()
        self._cancel_retry_timer()

    # --- Triggers ---------------------------------------------------------------------

    @callback
    def _on_list_change(self, change: ListChange) -> None:
        """Queue local changes for Bring!; changes from Bring! are not sent back."""
        if change.origin is ChangeOrigin.BRING or not change.items:
            return
        now = dt_util.utcnow()
        units = self._list.units
        added = False
        for item_change in change.items:
            for operation, name, value in outbox_operations(
                item_change,
                lambda item: build_description(item, units, self._language),
            ):
                self._state.outbox.append(
                    OutboxEntry(
                        id=uuid.uuid4().hex,
                        operation=operation,
                        name=name,
                        created_at=now,
                        value=value,
                    )
                )
                added = True
        if added:
            self._store.async_schedule_save()
            self.async_request_run()

    @callback
    def _on_retry(self, _now: Any) -> None:
        """Try again after a pause."""
        self._cancel_retry = None
        self.async_request_run()

    # --- One sync round ---------------------------------------------------------------

    async def _async_round(self) -> None:
        """Read Bring!, take over its changes, then send the outbox."""
        if self._paused:
            return
        state = self._entity_state()
        if state is None:
            # Waiting for the list; its next state change starts a new round.
            return
        with_description = bool(
            state.attributes.get(ATTR_SUPPORTED_FEATURES, 0)
            & TodoListEntityFeature.SET_DESCRIPTION_ON_ITEM
        )
        try:
            remote = await self._async_get_items()
        except HomeAssistantError as err:
            self._handle_failure(err)
            return
        if self._state.entity_id != self._entity_id:
            self._connect(remote, with_description)
        else:
            self._pull(remote, with_description)
        await self._async_flush(index_items(remote), with_description)

    # --- First connection --------------------------------------------------

    def _connect(self, remote: list[BringSnapshotItem], with_description: bool) -> None:
        """Join the local list and a newly chosen Bring! list."""
        _LOGGER.info("Connecting %s (%s)", self._entity_id, self._first_sync_mode.value)
        state = self._state
        # An outbox and snapshot of a previous list do not apply to this one.
        state.outbox.clear()
        state.entity_id = self._entity_id
        state.last_snapshot = list(remote)
        remote_open = {
            key: item for key, item in index_items(remote).items() if not item.completed
        }
        if self._first_sync_mode is FirstSyncMode.REPLACE:
            self._replace_local(remote_open, with_description)
        else:
            self._merge_into_local(remote_open, with_description)
        self._store.async_schedule_save()

    def _merge_into_local(
        self, remote_open: dict[str, BringSnapshotItem], with_description: bool
    ) -> None:
        """Union of both lists; quantities of items on both are merged."""
        for item in remote_open.values():
            quantity, note = self._fields_from(item, with_description)
            self._list.async_add(
                item.name, quantity_text=quantity, note=note, origin=ChangeOrigin.BRING
            )
        # Every open local item (merged ones included) goes to Bring!. Sending
        # skips items that Bring! already has in the same state.
        units = self._list.units
        now = dt_util.utcnow()
        for local in self._list.data.items:
            if local.status is ItemStatus.OPEN:
                self._state.outbox.append(
                    OutboxEntry(
                        id=uuid.uuid4().hex,
                        operation=OutboxOperation.ADD,
                        name=local.name,
                        created_at=now,
                        value=build_description(local, units, self._language),
                    )
                )

    def _replace_local(
        self, remote_open: dict[str, BringSnapshotItem], with_description: bool
    ) -> None:
        """Make the open local items equal to the open Bring! items."""
        for local in list(self._list.data.items):
            if (
                local.status is ItemStatus.OPEN
                and normalize_name(local.name) not in remote_open
            ):
                self._list.async_remove(local.id, origin=ChangeOrigin.BRING)
        for item in remote_open.values():
            self._take_over_open(item, with_description)

    # --- Pull --------------------------------------------------------------

    def _pull(self, remote: list[BringSnapshotItem], with_description: bool) -> None:
        """Take over changes made in Bring! since the last snapshot."""
        state = self._state
        old = index_items(state.last_snapshot)
        new = index_items(remote)
        waiting = pending_names(state.outbox)
        for key in old.keys() | new.keys():
            if key in waiting:
                continue
            before, after = old.get(key), new.get(key)
            if before != after:
                self._apply_remote_change(before, after, with_description)
            if after is not None and after.uid:
                local = self._list.find_by_name(after.name)
                if local is not None:
                    self._list.async_set_bring_uid(local.id, after.uid)
        # Items with a waiting local change keep their old snapshot entry, so
        # a Bring! change to them is still seen after the outbox is sent.
        state.last_snapshot = [
            item for key, item in new.items() if key not in waiting
        ] + [item for key, item in old.items() if key in waiting]
        self._store.async_schedule_save()

    def _apply_remote_change(
        self,
        before: BringSnapshotItem | None,
        after: BringSnapshotItem | None,
        with_description: bool,
    ) -> None:
        """Apply one item that changed in Bring! to the local list."""
        if after is None:
            # Removed in Bring! (``before`` is set, the key came from the snapshot).
            removed = self._list.find_by_name(before.name) if before else None
            if removed is not None:
                self._list.async_remove(removed.id, origin=ChangeOrigin.BRING)
            return
        local = self._list.find_by_name(after.name)
        if after.completed:
            newly_completed = before is None or not before.completed
            if (
                newly_completed
                and local is not None
                and local.status is ItemStatus.OPEN
            ):
                self._list.async_set_done(local.id, True, origin=ChangeOrigin.BRING)
            return
        self._take_over_open(after, with_description)

    def _take_over_open(self, item: BringSnapshotItem, with_description: bool) -> None:
        """Make sure an item that is open in Bring! is open locally, as in Bring!.

        The change in Bring! is the newer one, so its quantity and note
        replace the local ones (no merging).
        """
        quantity, note = self._fields_from(item, with_description)
        local = self._list.find_by_name(item.name)
        if local is None:
            self._list.async_add(
                item.name, quantity_text=quantity, note=note, origin=ChangeOrigin.BRING
            )
            return
        if local.status is ItemStatus.DONE:
            self._list.async_set_done(local.id, False, origin=ChangeOrigin.BRING)
        if with_description:
            self._list.async_update(
                local.id,
                quantity_text=quantity,
                clear_quantity=quantity is None,
                note=note,
                clear_note=note is None,
                origin=ChangeOrigin.BRING,
            )

    def _fields_from(
        self, item: BringSnapshotItem, with_description: bool
    ) -> tuple[str | None, str | None]:
        """Return quantity text and note of a Bring! item."""
        if not with_description:
            return None, None
        return split_description(item.description, self._list.units)

    # --- Push --------------------------------------------------------------

    async def _async_flush(
        self, remote: dict[str, BringSnapshotItem], with_description: bool
    ) -> None:
        """Send waiting outbox entries in order until one fails."""
        state = self._state
        snapshot = index_items(state.last_snapshot)
        while state.outbox:
            entry = state.outbox[0]
            try:
                await self._async_send(entry, remote, with_description)
            except ServiceValidationError as err:
                # Bring! refused this change for good (for example the item
                # vanished in the meantime). Retrying would not help.
                _LOGGER.warning(
                    "A change could not be sent to %s and was dropped: %s",
                    self._entity_id,
                    err,
                )
            except HomeAssistantError as err:
                entry.attempts += 1
                self._store.async_schedule_save()
                self._handle_failure(err, attempts=entry.attempts)
                return
            state.outbox.pop(0)
            apply_operation(snapshot, entry, with_description)
            apply_operation(remote, entry, with_description)
            state.last_snapshot = list(snapshot.values())
            self._store.async_schedule_save()
        self._handle_success()

    async def _async_send(
        self,
        entry: OutboxEntry,
        remote: dict[str, BringSnapshotItem],
        with_description: bool,
    ) -> None:
        """Send one outbox entry, skipping calls Bring! does not need."""
        current = remote.get(normalize_name(entry.name))
        expected = copy.copy(remote)
        apply_operation(expected, entry, with_description)

        if entry.operation is OutboxOperation.REMOVE:
            if current is not None:
                await self._async_call(
                    TodoServices.REMOVE_ITEM, {"item": [_reference(current)]}
                )
            return
        if entry.operation is OutboxOperation.RENAME:
            if current is not None and entry.value and entry.value != current.name:
                await self._async_call(
                    TodoServices.UPDATE_ITEM,
                    {"item": _reference(current), "rename": entry.value},
                )
            return

        target = expected.get(normalize_name(entry.name))
        if target is None:
            return
        if current is None:
            data: dict[str, Any] = {"item": target.name}
            if with_description and target.description:
                data["description"] = target.description
            await self._async_call(TodoServices.ADD_ITEM, data)
            return
        data = {"item": _reference(current)}
        if target.completed != current.completed:
            data["status"] = (
                TodoItemStatus.COMPLETED
                if target.completed
                else TodoItemStatus.NEEDS_ACTION
            )
        if with_description and target.description != current.description:
            data["description"] = target.description
        if len(data) > 1:
            await self._async_call(TodoServices.UPDATE_ITEM, data)

    # --- Failures ---------------------------------------------------------------------

    def _handle_failure(self, err: HomeAssistantError, attempts: int = 1) -> None:
        """Plan another attempt after a pause; log only once per outage.

        Logged at info level, as the quality scale rule
        ``log-when-unavailable`` asks.
        """
        delay = retry_delay(attempts)
        if self._unreachable_logged:
            _LOGGER.debug("%s still not reachable: %s", self._entity_id, err)
        else:
            _LOGGER.info(
                "%s is not reachable, changes are kept and sent later: %s",
                self._entity_id,
                err,
            )
            self._unreachable_logged = True
        self._cancel_retry_timer()
        self._cancel_retry = async_call_later(self._hass, delay, self._on_retry)

    def _handle_success(self) -> None:
        """Forget an earlier outage."""
        if self._unreachable_logged:
            _LOGGER.info("%s is reachable again", self._entity_id)
            self._unreachable_logged = False
        self._cancel_retry_timer()

    def _cancel_retry_timer(self) -> None:
        """Cancel a planned retry, if any."""
        if self._cancel_retry is not None:
            self._cancel_retry()
            self._cancel_retry = None


def _reference(item: BringSnapshotItem) -> str:
    """Return how the ``todo`` services find an item: by UID, else by name."""
    return item.uid or item.name
