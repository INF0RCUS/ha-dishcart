"""The local shopping list: add, change, check off and remove items.

This is the leading copy of the list; Bring! only mirrors it.
Every change goes through ``ShoppingList``, which

1. changes the data model in the store,
2. schedules a save,
3. tells all listeners what changed (``ListChange``). The WebSocket API
   pushes the new list to open cards; the Bring! mirror (``bring_sync.py``)
   turns the changes into outbox entries.

Rules:

* There is at most one item per normalised name.
* Adding an open item again merges the quantities (if the option is on),
  otherwise the item is reported as already on the list.
* An added item in the singular goes to the open item in the plural and the
  other way round: "1 Zwiebel" on top of "2 Zwiebeln" (``word_forms.py``).
  Items from Bring! are compared by their exact name only, because an item of
  the mirror must stay the same item on both sides.
* Adding a checked item again reopens it with the new quantity and note.
* Moving an item to another category teaches Dishcart that category for the
  name.
* Adding several items with ``async_add_batch`` can be undone right after:
  every item that is still as the batch left it goes back to its
  state before (new items are removed), and the suggestions are restored.
  Items changed since are left alone.
* Deleting one item or all checked items can be undone as well: the items
  come back as they were, unless an item with the same name was added since.
* Undo records are kept in memory only.
"""

from __future__ import annotations

from collections import OrderedDict
from collections.abc import Callable, Sequence
import copy
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from enum import StrEnum
import logging
import uuid

from homeassistant.core import CALLBACK_TYPE, callback
from homeassistant.util import dt as dt_util

from .categories import (
    CategoryCatalogue,
    name_sort_key,
    normalize_name,
    resolve_category,
)
from .exceptions import (
    CategoryNotFoundError,
    ItemNameExistsError,
    ItemNotFoundError,
    SuggestionNotFoundError,
    UndoNotAvailableError,
)
from .models import (
    DishcartData,
    ItemHistoryEntry,
    ItemStatus,
    Quantity,
    ShoppingItem,
)
from .quantities import UnitCatalog, merge_quantities, parse_quantity
from .store import DishcartStore
from .word_forms import WordForms

_LOGGER = logging.getLogger(__name__)

# How many recent quantities and notes are remembered per item.
HISTORY_VALUES_PER_ITEM = 5
# How many item names are remembered in total; the least recently used go.
HISTORY_MAX_ITEMS = 500
# How many recent batches can be undone. Older ones are forgotten.
UNDO_MAX_RECORDS = 20


@dataclass(frozen=True, slots=True)
class ListOptions:
    """Options of the integration that change how the list behaves."""

    merge_quantities: bool = True
    keep_done_days: int = 30


class ChangeOrigin(StrEnum):
    """Where a change came from. Mirrors use it to avoid sending echoes back."""

    LOCAL = "local"
    BRING = "bring"
    ALEXA = "alexa"


class AddOutcome(StrEnum):
    """What adding an item did."""

    ADDED = "added"
    MERGED = "merged"
    REOPENED = "reopened"
    ALREADY_ON_LIST = "already_on_list"


@dataclass(frozen=True, slots=True)
class ItemChange:
    """One item before and after a change.

    ``before`` is ``None`` for a new item, ``after`` is ``None`` for a
    removed item. Both are copies and safe to keep.
    """

    before: ShoppingItem | None
    after: ShoppingItem | None


@dataclass(frozen=True, slots=True)
class ListChange:
    """Everything that changed in one operation."""

    origin: ChangeOrigin
    items: tuple[ItemChange, ...] = ()
    # True when store categories or units changed (see list_settings.py).
    settings: bool = False


@dataclass(frozen=True, slots=True)
class NewItem:
    """An item to add with ``ShoppingList.async_add_many``.

    ``category_id`` ``None`` lets Dishcart pick the store category (learned,
    catalogue, "Other"); a given category is also learned for the name.
    """

    name: str
    quantity: Quantity | None = None
    note: str | None = None
    category_id: str | None = None


@dataclass(frozen=True, slots=True)
class AddResult:
    """Result of ``ShoppingList.add``."""

    outcome: AddOutcome
    item: ShoppingItem


@dataclass(frozen=True, slots=True)
class AddBatch:
    """Result of ``ShoppingList.async_add_batch``.

    ``undo_id`` names the undo record, or is ``None`` when nothing changed.
    """

    results: list[AddResult]
    undo_id: str | None


@dataclass(frozen=True, slots=True)
class ClearResult:
    """Result of ``ShoppingList.async_clear_done``.

    ``undo_id`` names the undo record, or is ``None`` when nothing was deleted.
    """

    removed: int
    undo_id: str | None


@dataclass(frozen=True, slots=True)
class UndoResult:
    """What an undo did: items put back, and items left alone."""

    reverted: int
    skipped: int


@dataclass(frozen=True, slots=True)
class _UndoRecord:
    """What is needed to undo one step (a batch or a deletion).

    ``history`` and ``categories`` hold the suggestion entry and the learned
    category per normalised name before a batch (``None``: there was none).
    Deleting changes neither, so both are empty then.
    """

    changes: tuple[ItemChange, ...]
    history: dict[str, ItemHistoryEntry | None] = field(default_factory=dict)
    categories: dict[str, str | None] = field(default_factory=dict)


type ListListener = Callable[[ListChange], None]


class ShoppingList:
    """All operations on the local shopping list."""

    def __init__(
        self,
        store: DishcartStore,
        catalogue: CategoryCatalogue,
        word_forms: WordForms,
        options: Callable[[], ListOptions],
    ) -> None:
        """Create the list on top of loaded data.

        ``options`` is called on every operation, so changed integration
        options apply immediately.
        """
        self._store = store
        self._catalogue = catalogue
        self._word_forms = word_forms
        self._options = options
        self._listeners: list[ListListener] = []
        self._undo_records: OrderedDict[str, _UndoRecord] = OrderedDict()

    # --- Reading -------------------------------------------------------------------

    @property
    def data(self) -> DishcartData:
        """Return the data model (read only for callers)."""
        return self._store.data

    @property
    def units(self) -> UnitCatalog:
        """Return the current units for reading and writing quantities."""
        return UnitCatalog(self.data.units)

    def get_item(self, item_id: str) -> ShoppingItem:
        """Return the item with this ID or raise ``ItemNotFoundError``."""
        for item in self.data.items:
            if item.id == item_id:
                return item
        raise ItemNotFoundError

    def count_open(self) -> int:
        """Return how many items still have to be bought."""
        return sum(1 for item in self.data.items if item.status is ItemStatus.OPEN)

    def items_in_store_order(self) -> list[ShoppingItem]:
        """Return the items as the card shows them.

        Open items first, by store category (the way through the shop) and
        then by name; after them the checked items, last checked first.
        """
        position = {
            category.id: index
            for index, category in enumerate(self.data.store_categories)
        }
        open_items = [i for i in self.data.items if i.status is ItemStatus.OPEN]
        done_items = [i for i in self.data.items if i.status is ItemStatus.DONE]
        open_items.sort(
            key=lambda item: (
                position.get(item.category_id, len(position)),
                name_sort_key(item.name),
            )
        )
        done_items.sort(key=lambda item: item.done_at or item.updated_at, reverse=True)
        return open_items + done_items

    def find_by_name(self, name: str) -> ShoppingItem | None:
        """Return the item with this name (compared normalised), if any."""
        key = normalize_name(name)
        for item in self.data.items:
            if normalize_name(item.name) == key:
                return item
        return None

    def _find_same_item(self, name: str, origin: ChangeOrigin) -> ShoppingItem | None:
        """Return the item that an added name belongs to, if any.

        An open item with the same name comes first, then an open item that
        only differs in singular and plural, then a checked item with the
        same name.
        """
        same_name = self.find_by_name(name)
        if same_name is not None and same_name.status is ItemStatus.OPEN:
            return same_name
        if origin is not ChangeOrigin.BRING and self._options().merge_quantities:
            singular = self._word_forms.singular(name)
            for item in self.data.items:
                if (
                    item.status is ItemStatus.OPEN
                    and self._word_forms.singular(item.name) == singular
                ):
                    return item
        return same_name

    def suggestions(self) -> list[ItemHistoryEntry]:
        """Return remembered items, most used and most recent first."""
        return sorted(
            self.data.item_history.values(),
            key=lambda entry: (entry.times_added, entry.last_added),
            reverse=True,
        )

    @callback
    def async_forget_suggestion(
        self,
        name: str,
        *,
        quantity: Quantity | None = None,
        note: str | None = None,
    ) -> None:
        """Forget a remembered quantity or note of an item, or the whole item.

        With ``quantity`` or ``note`` only that value is removed from the
        suggestions; without both, everything remembered about the
        item is forgotten. The shopping list itself does not change.

        Raises ``SuggestionNotFoundError`` if the item or value is not there.
        Example: forgetting quantity "10 l" of "Milk" keeps "1 l" and "2 l".
        """
        entry = self.data.item_history.get(normalize_name(name))
        if entry is None:
            raise SuggestionNotFoundError
        if quantity is not None:
            if quantity not in entry.quantities:
                raise SuggestionNotFoundError
            entry.quantities = [
                value for value in entry.quantities if value != quantity
            ]
        elif note is not None:
            if note not in entry.notes:
                raise SuggestionNotFoundError
            entry.notes = [value for value in entry.notes if value != note]
        else:
            del self.data.item_history[normalize_name(name)]
        # Suggestions are not part of the list payload: save, nothing to send.
        self._store.async_schedule_save()

    # --- Listeners -----------------------------------------------------------------

    @callback
    def async_add_listener(self, listener: ListListener) -> CALLBACK_TYPE:
        """Call ``listener`` after every change. Returns a function to stop."""
        self._listeners.append(listener)

        @callback
        def remove_listener() -> None:
            self._listeners.remove(listener)

        return remove_listener

    @callback
    def async_notify(self, change: ListChange) -> None:
        """Save and tell all listeners about a change.

        Also used by ``list_settings.py`` for category and unit changes.
        """
        self._store.async_schedule_save()
        for listener in list(self._listeners):
            listener(change)

    # --- Changing ------------------------------------------------------------------

    @callback
    def async_add(
        self,
        name: str,
        *,
        quantity_text: str | None = None,
        note: str | None = None,
        category_id: str | None = None,
        origin: ChangeOrigin = ChangeOrigin.LOCAL,
    ) -> AddResult:
        """Add an item, or merge it into the item with the same name.

        Example: "Milk 1 l" is on the list; adding "milk" with "500 ml" makes
        it "Milk 1.5 l" and returns ``AddOutcome.MERGED``. The returned item
        may have another name than the added one ("Onions" for "onion").
        """
        new_item = NewItem(
            name=name,
            quantity=parse_quantity(quantity_text, self.units),
            note=note,
            category_id=category_id,
        )
        return self.async_add_many([new_item], origin=origin)[0]

    @callback
    def async_add_many(
        self,
        new_items: Sequence[NewItem],
        *,
        origin: ChangeOrigin = ChangeOrigin.LOCAL,
    ) -> list[AddResult]:
        """Add several items as one change, e.g. the ingredients of a dish.

        Each item is added or merged like with ``async_add``. Listeners are
        told once, so open cards update once and Bring! gets one round.
        All categories are checked first: an unknown one adds nothing.
        """
        results, changes = self._add_items(new_items, origin)
        if changes:
            self.async_notify(ListChange(origin=origin, items=changes))
        return results

    @callback
    def async_add_batch(
        self,
        new_items: Sequence[NewItem],
        *,
        origin: ChangeOrigin = ChangeOrigin.LOCAL,
    ) -> AddBatch:
        """Add several items like ``async_add_many`` and keep a way back.

        The returned ``undo_id`` can be passed to ``async_undo`` to take the
        batch back, for example when the ingredients of the wrong dish were
        added.
        """
        names = [item.name for item in new_items]
        # Suggestions are remembered under the name of the item on the list.
        targets = [self._find_same_item(name, origin) for name in names]
        names += [target.name for target in targets if target is not None]
        keys = list(dict.fromkeys(normalize_name(name) for name in names))
        history = {key: copy.deepcopy(self.data.item_history.get(key)) for key in keys}
        categories = {key: self.data.item_categories.get(key) for key in keys}
        results, changes = self._add_items(new_items, origin)
        if not changes:
            return AddBatch(results=results, undo_id=None)
        undo_id = self._keep_undo(
            _UndoRecord(changes=changes, history=history, categories=categories)
        )
        self.async_notify(ListChange(origin=origin, items=changes))
        return AddBatch(results=results, undo_id=undo_id)

    @callback
    def async_undo(
        self, undo_id: str, *, origin: ChangeOrigin = ChangeOrigin.LOCAL
    ) -> UndoResult:
        """Take back a batch (``async_add_batch``) or a deletion.

        An item is only put back while it is exactly as the step left it
        (name, quantity, note, category, status), so nothing changed since,
        on this or another phone or in Bring!, is lost. New items are
        removed, merged or reopened items get their former quantity, note,
        category and status, deleted items return. A record can be used once.

        Example: "Milk 1 l" was on the list and the dish added 500 ml, so the
        list showed "Milk 1.5 l". Undo makes it "Milk 1 l" again.
        """
        record = self._undo_records.pop(undo_id, None)
        if record is None:
            raise UndoNotAvailableError
        now = dt_util.utcnow()
        changes: list[ItemChange] = []
        skipped = 0
        # Last change first: an item added twice in the batch (butter for the
        # dough and for the filling) goes back step by step.
        for change in reversed(record.changes):
            reverted = self._revert(change, now)
            if reverted is None:
                skipped += 1
            else:
                changes.append(reverted)
        self._restore_suggestions(record)
        if changes:
            self.async_notify(ListChange(origin=origin, items=tuple(changes)))
        else:
            self._store.async_schedule_save()
        return UndoResult(reverted=len(changes), skipped=skipped)

    def _add_items(
        self, new_items: Sequence[NewItem], origin: ChangeOrigin
    ) -> tuple[list[AddResult], tuple[ItemChange, ...]]:
        """Add or merge items without telling listeners.

        All categories are checked first: an unknown one adds nothing.
        """
        for new_item in new_items:
            if new_item.category_id is not None:
                self._ensure_category(new_item.category_id)
        now = dt_util.utcnow()
        results: list[AddResult] = []
        changes: list[ItemChange] = []
        for new_item in new_items:
            result, change = self._add_one(new_item, now, origin)
            results.append(result)
            if change is not None:
                changes.append(change)
        return results, tuple(changes)

    def _revert(self, change: ItemChange, now: datetime) -> ItemChange | None:
        """Put one item back as it was before a batch or a deletion.

        Returns the change made, or ``None`` when the item was changed,
        removed or added again since and is left alone.
        """
        after = change.after
        if after is None:
            return self._bring_back(change.before, now)
        current = next((item for item in self.data.items if item.id == after.id), None)
        if current is None or _content(current) != _content(after):
            return None
        before_undo = copy.deepcopy(current)
        if change.before is None:
            self.data.items.remove(current)
            return ItemChange(before=before_undo, after=None)
        # Keep ID, creation time and Bring! identity; restore what the
        # household sees.
        current.name = change.before.name
        current.category_id = change.before.category_id
        current.quantity = change.before.quantity
        current.note = change.before.note
        current.status = change.before.status
        current.done_at = change.before.done_at
        current.updated_at = now
        return ItemChange(before=before_undo, after=copy.deepcopy(current))

    def _bring_back(
        self, deleted: ShoppingItem | None, now: datetime
    ) -> ItemChange | None:
        """Put a deleted item back on the list.

        Returns ``None`` when an item with this name was added since: that
        one is newer and there is at most one item per name.
        """
        if deleted is None or self.find_by_name(deleted.name) is not None:
            return None
        item = copy.deepcopy(deleted)
        if all(cat.id != item.category_id for cat in self.data.store_categories):
            # The category was removed in the meantime.
            item.category_id = self._category_for(item.name)
        item.updated_at = now
        # Bring! removed its item too and gives the new one another UID.
        item.bring_uid = None
        self.data.items.append(item)
        return ItemChange(before=None, after=copy.deepcopy(item))

    def _keep_undo(self, record: _UndoRecord) -> str:
        """Remember how to undo a step and return the ID for ``async_undo``."""
        undo_id = uuid.uuid4().hex
        self._undo_records[undo_id] = record
        while len(self._undo_records) > UNDO_MAX_RECORDS:
            self._undo_records.popitem(last=False)
        return undo_id

    def _restore_suggestions(self, record: _UndoRecord) -> None:
        """Restore suggestions and learned categories as before a batch."""
        for key, entry in record.history.items():
            if entry is None:
                self.data.item_history.pop(key, None)
            else:
                self.data.item_history[key] = copy.deepcopy(entry)
        for key, category_id in record.categories.items():
            if category_id is None:
                self.data.item_categories.pop(key, None)
            else:
                self.data.item_categories[key] = category_id

    def _add_one(
        self, new_item: NewItem, now: datetime, origin: ChangeOrigin
    ) -> tuple[AddResult, ItemChange | None]:
        """Add or merge one item without telling listeners.

        Returns the result and the change, or no change when the item was
        only reported as already on the list.
        """
        name = new_item.name.strip()
        note = _clean_note(new_item.note)
        quantity = new_item.quantity
        category_id = new_item.category_id

        existing = self._find_same_item(name, origin)
        if existing is None:
            item = ShoppingItem(
                id=uuid.uuid4().hex,
                name=name,
                category_id=category_id or self._category_for(name),
                created_at=now,
                updated_at=now,
                quantity=quantity,
                note=note,
            )
            self.data.items.append(item)
            outcome = AddOutcome.ADDED
            change = ItemChange(before=None, after=copy.deepcopy(item))
        else:
            before = copy.deepcopy(existing)
            if existing.status is ItemStatus.DONE:
                existing.status = ItemStatus.OPEN
                existing.done_at = None
                existing.quantity = quantity
                existing.note = note
                outcome = AddOutcome.REOPENED
            elif self._options().merge_quantities:
                existing.quantity = merge_quantities(
                    existing.quantity, quantity, self.units
                )
                existing.note = _merge_notes(existing.note, note)
                outcome = AddOutcome.MERGED
            else:
                return AddResult(
                    AddOutcome.ALREADY_ON_LIST, copy.deepcopy(existing)
                ), None
            if category_id is not None:
                existing.category_id = category_id
            existing.updated_at = now
            item = existing
            change = ItemChange(before=before, after=copy.deepcopy(existing))

        if category_id is not None:
            self._learn_category(name, category_id)
        self._remember(item.name, item.category_id, quantity, note, now)
        return AddResult(outcome, copy.deepcopy(item)), change

    @callback
    def async_update(
        self,
        item_id: str,
        *,
        name: str | None = None,
        quantity_text: str | None = None,
        clear_quantity: bool = False,
        note: str | None = None,
        clear_note: bool = False,
        category_id: str | None = None,
        origin: ChangeOrigin = ChangeOrigin.LOCAL,
    ) -> ShoppingItem:
        """Change name, quantity, note or category of an item.

        Fields left at ``None`` stay as they are. To remove the quantity or
        the note, use ``clear_quantity`` / ``clear_note``.
        """
        item = self.get_item(item_id)
        if category_id is not None:
            self._ensure_category(category_id)
        if name is not None:
            name = name.strip()
            other = self.find_by_name(name)
            if other is not None and other.id != item.id:
                raise ItemNameExistsError

        before = copy.deepcopy(item)
        if name is not None:
            item.name = name
        if clear_quantity:
            item.quantity = None
        elif quantity_text is not None:
            item.quantity = parse_quantity(quantity_text, self.units)
        if clear_note:
            item.note = None
        elif note is not None:
            item.note = _clean_note(note)
        if category_id is not None and category_id != item.category_id:
            item.category_id = category_id
            self._learn_category(item.name, category_id)
        if item == before:
            return copy.deepcopy(item)

        now = dt_util.utcnow()
        item.updated_at = now
        if quantity_text is not None or note is not None:
            self._remember(item.name, item.category_id, item.quantity, item.note, now)
        self.async_notify(
            ListChange(
                origin=origin,
                items=(ItemChange(before=before, after=copy.deepcopy(item)),),
            )
        )
        return copy.deepcopy(item)

    @callback
    def async_set_done(
        self, item_id: str, done: bool, *, origin: ChangeOrigin = ChangeOrigin.LOCAL
    ) -> ShoppingItem:
        """Check an item off (``done=True``) or put it back on the list."""
        item = self.get_item(item_id)
        status = ItemStatus.DONE if done else ItemStatus.OPEN
        if item.status is status:
            return copy.deepcopy(item)
        before = copy.deepcopy(item)
        now = dt_util.utcnow()
        item.status = status
        item.done_at = now if done else None
        item.updated_at = now
        self.async_notify(
            ListChange(
                origin=origin,
                items=(ItemChange(before=before, after=copy.deepcopy(item)),),
            )
        )
        return copy.deepcopy(item)

    @callback
    def async_remove(
        self, item_id: str, *, origin: ChangeOrigin = ChangeOrigin.LOCAL
    ) -> str | None:
        """Delete an item.

        Returns the ID to undo it with ``async_undo``. Only what was deleted
        in Dishcart can be undone here: for other origins it is ``None``.
        """
        item = self.get_item(item_id)
        changes = self._remove_where(lambda other: other is item, origin=origin)
        if origin is not ChangeOrigin.LOCAL:
            return None
        return self._keep_undo(_UndoRecord(changes=changes))

    @callback
    def async_clear_done(self) -> ClearResult:
        """Delete all checked items; ``async_undo`` can bring them back."""
        changes = self._remove_where(
            lambda item: item.status is ItemStatus.DONE, origin=ChangeOrigin.LOCAL
        )
        return ClearResult(
            removed=len(changes),
            undo_id=self._keep_undo(_UndoRecord(changes=changes)) if changes else None,
        )

    @callback
    def async_remove_old_done(self, now: datetime | None = None) -> int:
        """Delete checked items older than the "keep recently bought" option.

        Returns how many were deleted.
        """
        limit = (now or dt_util.utcnow()) - timedelta(
            days=self._options().keep_done_days
        )
        removed = self._remove_where(
            lambda item: (
                item.status is ItemStatus.DONE
                and item.done_at is not None
                and item.done_at < limit
            ),
            origin=ChangeOrigin.LOCAL,
        )
        return len(removed)

    @callback
    def async_set_bring_uid(self, item_id: str, uid: str | None) -> None:
        """Remember the Bring! UID of an item (a hint only).

        Not a visible change, so listeners are not told; it is only saved.
        """
        item = self.get_item(item_id)
        if item.bring_uid != uid:
            item.bring_uid = uid
            self._store.async_schedule_save()

    # --- Helpers -------------------------------------------------------------------

    def _remove_where(
        self, condition: Callable[[ShoppingItem], bool], *, origin: ChangeOrigin
    ) -> tuple[ItemChange, ...]:
        """Delete all items matching ``condition`` in one change and return it."""
        changes = tuple(
            ItemChange(before=item, after=None)
            for item in self.data.items
            if condition(item)
        )
        if changes:
            self.data.items[:] = [
                item for item in self.data.items if not condition(item)
            ]
            self.async_notify(ListChange(origin=origin, items=changes))
        return changes

    def _ensure_category(self, category_id: str) -> None:
        """Raise ``CategoryNotFoundError`` for an unknown category."""
        if all(category.id != category_id for category in self.data.store_categories):
            raise CategoryNotFoundError

    def _fallback_category_id(self) -> str:
        """Return the ID of the "Other" category (always present, see store.py)."""
        return next(cat.id for cat in self.data.store_categories if cat.is_fallback)

    def _category_for(self, name: str) -> str:
        """Pick the store category for a new item."""
        return resolve_category(
            name,
            learned=self.data.item_categories,
            catalogue=self._catalogue,
            known_category_ids=frozenset(cat.id for cat in self.data.store_categories),
            fallback_id=self._fallback_category_id(),
        )

    def _learn_category(self, name: str, category_id: str) -> None:
        """Remember the category the household chose for a name."""
        self.data.item_categories[normalize_name(name)] = category_id

    def _remember(
        self,
        name: str,
        category_id: str,
        quantity: Quantity | None,
        note: str | None,
        now: datetime,
    ) -> None:
        """Record an item in the history used for suggestions."""
        key = normalize_name(name)
        entry = self.data.item_history.get(key)
        if entry is None:
            entry = ItemHistoryEntry(name=name, category_id=category_id, last_added=now)
            entry.times_added = 0
            self.data.item_history[key] = entry
        entry.name = name
        entry.category_id = category_id
        entry.last_added = now
        entry.times_added += 1
        if quantity is not None:
            entry.quantities = _most_recent_first(entry.quantities, quantity)
        if note is not None:
            entry.notes = _most_recent_first(entry.notes, note)
        self._trim_history()

    def _trim_history(self) -> None:
        """Forget the least recently used names beyond ``HISTORY_MAX_ITEMS``."""
        history = self.data.item_history
        if len(history) <= HISTORY_MAX_ITEMS:
            return
        by_age = sorted(history, key=lambda key: history[key].last_added)
        for key in by_age[: len(history) - HISTORY_MAX_ITEMS]:
            del history[key]


def _content(
    item: ShoppingItem,
) -> tuple[str, str, Quantity | None, str | None, ItemStatus]:
    """Return what the household sees of an item, to tell if it changed."""
    return (item.name, item.category_id, item.quantity, item.note, item.status)


def _clean_note(note: str | None) -> str | None:
    """Strip a note; an empty note means no note."""
    if note is None:
        return None
    note = note.strip()
    return note or None


def _merge_notes(existing: str | None, added: str | None) -> str | None:
    """Combine two notes without repeating one that is already there.

    Example: "lactose-free" + "organic" -> "lactose-free, organic".
    """
    if added is None:
        return existing
    if existing is None:
        return added
    if added.casefold() in existing.casefold():
        return existing
    return f"{existing}, {added}"


def _most_recent_first[T](values: list[T], new: T) -> list[T]:
    """Put ``new`` in front, drop an older copy and keep the list short."""
    return [new, *(value for value in values if value != new)][:HISTORY_VALUES_PER_ITEM]
