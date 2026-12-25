"""Backup: export the household's dishes and lists, and import them again.

A backup is a JSON document with the stored form of
store categories, units, dish categories, tags, purchase amounts, dishes and
(since 0.4.0) customer cards. A backup without ``customer_cards`` (written by
0.3.0) is read as one without cards.
The shopping list and uploaded image files are not part of it; image links are.

Importing:

* The document is read and checked completely first (``read_backup``). A
  broken document changes nothing.
* **Add** keeps everything that exists. Entries whose ID or normalised name
  already exists are skipped, and references to them are mapped to the
  existing entry. Purchase amounts are only added where none exists.
* **Replace** replaces the six parts. The shopping list stays; items whose
  store category or unit no longer exists are handled exactly like a removal
  in the settings (``ListSettings``): category -> "Other", unit -> text.
* Dishes with an uploaded image keep it only if the file exists here (same
  installation); otherwise they are imported without image.
* Customer cards: **Add** skips a card whose ID or number already exists;
  **Replace** replaces all cards.

``plan_import`` works out what would happen without changing anything; the
card shows that as the preview. ``BackupManager.async_import`` applies it.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable, Mapping
import copy
from dataclasses import dataclass, field
from datetime import datetime
from decimal import InvalidOperation
from enum import StrEnum
from typing import Any

from homeassistant.core import callback

from .cards import CustomerCards, clean_card_number
from .categories import normalize_name
from .const import (
    FALLBACK_CATEGORY_ID,
    MAX_DISH_NOTE_LENGTH,
    MAX_EMOJI_LENGTH,
    MAX_INGREDIENTS,
    MAX_NAME_LENGTH,
    MAX_NOTE_LENGTH,
    MAX_PORTIONS,
    MAX_STEP_LENGTH,
    MAX_STEPS,
    MAX_TAGS_PER_DISH,
    MIN_PORTIONS,
)
from .dishes import DishBook
from .exceptions import BackupTooNewError, InvalidBackupError, InvalidCardNumberError
from .images import ImageStore, is_image_id
from .ingredients import (
    clean_image_url,
    clean_recipe_url,
    clean_steps,
    is_readable_amount,
)
from .list_settings import ListSettings
from .models import (
    Category,
    CustomerCard,
    Dish,
    DishcartData,
    DishImage,
    DishImageKind,
    Label,
    Measure,
    PurchaseAmount,
    Quantity,
    QuantityPart,
    Unit,
)
from .shopping_list import ChangeOrigin, ListChange, ShoppingList

BACKUP_FORMAT = "dishcart-backup"
# Raised when the stored form changes in a way older versions cannot read.
BACKUP_VERSION = 1

# Errors ``from_dict`` raises for malformed entries.
_ENTRY_ERRORS = (KeyError, TypeError, ValueError, AttributeError, InvalidOperation)


class ImportMode(StrEnum):
    """How an import treats what already exists."""

    ADD = "add"
    REPLACE = "replace"


@dataclass(slots=True)
class BackupContent:
    """The checked content of a backup document."""

    store_categories: list[Category]
    units: list[Unit]
    dish_categories: list[Label]
    tags: list[Label]
    purchase_amounts: list[PurchaseAmount]
    dishes: list[Dish]
    customer_cards: list[CustomerCard] = field(default_factory=list)


@dataclass(frozen=True, slots=True)
class SectionCounts:
    """What an import does to one part: new, replaced, skipped, removed entries."""

    new: int = 0
    replaced: int = 0
    skipped: int = 0
    removed: int = 0

    def to_dict(self) -> dict[str, int]:
        """Return the form sent to the card."""
        return {
            "new": self.new,
            "replaced": self.replaced,
            "skipped": self.skipped,
            "removed": self.removed,
        }


_SECTIONS = (
    "store_categories",
    "units",
    "dish_categories",
    "tags",
    "purchase_amounts",
    "dishes",
    "customer_cards",
)


@dataclass(slots=True)
class ImportPlan:
    """What an import will do, worked out before anything changes."""

    mode: ImportMode
    counts: dict[str, SectionCounts]
    # The content to apply, with references already mapped (add) or checked
    # (replace).
    content: BackupContent
    # Replace only: store categories and units that will be removed.
    removed_category_ids: list[str] = field(default_factory=list)
    removed_unit_ids: list[str] = field(default_factory=list)

    def summary(self) -> dict[str, dict[str, int]]:
        """Return the counts per part, as sent to the card."""
        return {section: self.counts[section].to_dict() for section in _SECTIONS}


# --- Export ------------------------------------------------------------------------


def build_backup(data: DishcartData, version: str, now: datetime) -> dict[str, Any]:
    """Return the backup document for the current data.

    ``version`` is the Dishcart version that wrote it (for people reading the
    file); ``BACKUP_VERSION`` is what an import checks.
    """
    return {
        "format": BACKUP_FORMAT,
        "version": BACKUP_VERSION,
        "exported_at": now.isoformat(),
        "dishcart_version": version,
        "store_categories": [category.to_dict() for category in data.store_categories],
        "units": [unit.to_dict() for unit in data.units],
        "dish_categories": [label.to_dict() for label in data.dish_categories],
        "tags": [label.to_dict() for label in data.tags],
        "purchase_amounts": [
            amount.to_dict() for amount in data.purchase_amounts.values()
        ],
        "dishes": [dish.to_dict() for dish in data.dishes],
        "customer_cards": [card.to_dict() for card in data.customer_cards],
    }


# --- Reading and checking ----------------------------------------------------------


def read_backup(document: Mapping[str, Any]) -> BackupContent:
    """Read and check a backup document.

    Raises ``InvalidBackupError`` for anything that is not a complete, valid
    Dishcart backup, and ``BackupTooNewError`` for a backup written by a
    newer, incompatible Dishcart.
    """
    if document.get("format") != BACKUP_FORMAT:
        raise InvalidBackupError
    version = document.get("version")
    if not isinstance(version, int) or isinstance(version, bool) or version < 1:
        raise InvalidBackupError
    if version > BACKUP_VERSION:
        raise BackupTooNewError
    try:
        content = BackupContent(
            store_categories=_entries(document, "store_categories", Category.from_dict),
            units=_entries(document, "units", Unit.from_dict),
            dish_categories=_entries(document, "dish_categories", Label.from_dict),
            tags=_entries(document, "tags", Label.from_dict),
            purchase_amounts=_entries(
                document, "purchase_amounts", PurchaseAmount.from_dict
            ),
            dishes=_entries(document, "dishes", Dish.from_dict),
            customer_cards=_entries(
                document, "customer_cards", CustomerCard.from_dict, optional=True
            ),
        )
    except _ENTRY_ERRORS as err:
        raise InvalidBackupError from err
    _check(content)
    return content


def _entries[T](
    document: Mapping[str, Any],
    section: str,
    read: Callable[[dict[str, Any]], T],
    *,
    optional: bool = False,
) -> list[T]:
    """Read one part of the document; every entry must be an object.

    An ``optional`` part (added in a later Dishcart) may be missing.
    """
    if optional and section not in document:
        return []
    raw = document.get(section)
    if not isinstance(raw, list) or not all(isinstance(entry, dict) for entry in raw):
        raise InvalidBackupError
    return [read(entry) for entry in raw]


def _check(content: BackupContent) -> None:
    """Apply the same rules as the WebSocket commands to every entry."""
    fallbacks = [
        category for category in content.store_categories if category.is_fallback
    ]
    if len(fallbacks) != 1 or fallbacks[0].id != FALLBACK_CATEGORY_ID:
        raise InvalidBackupError
    for named in (
        content.store_categories,
        content.units,
        content.dish_categories,
        content.tags,
        content.dishes,
        content.customer_cards,
    ):
        _check_ids_and_names(named)
    for labelled in (content.store_categories, content.dish_categories, content.tags):
        for entry in labelled:
            _require(
                isinstance(entry.emoji, str) and len(entry.emoji) <= MAX_EMOJI_LENGTH
            )
    for unit in content.units:
        _require(unit.factor > 0 and all(isinstance(a, str) for a in unit.aliases))
    unit_ids = {unit.id for unit in content.units}
    for amount in content.purchase_amounts:
        _check_name(amount.name)
        _require(is_readable_amount(amount.quantity))
        _check_units(amount.quantity, unit_ids)
    for card in content.customer_cards:
        _check_card(card)
    for dish in content.dishes:
        _check_dish(dish)
        for ingredient in dish.ingredients:
            if ingredient.quantity is not None:
                _check_units(ingredient.quantity, unit_ids)


def _check_units(quantity: Quantity, unit_ids: set[str]) -> None:
    """Every measure must use a unit of the backup itself.

    A backup written by Dishcart always contains the units its amounts use;
    without this rule an import could leave amounts pointing to nothing.
    """
    for part in quantity.parts:
        if isinstance(part, Measure) and part.unit_id is not None:
            _require(part.unit_id in unit_ids)


def _check_ids_and_names(
    entries: Iterable[Category | Unit | Label | Dish | CustomerCard],
) -> None:
    """IDs must be unique non-empty texts and names valid."""
    seen: set[str] = set()
    for entry in entries:
        _require(isinstance(entry.id, str) and entry.id != "" and entry.id not in seen)
        seen.add(entry.id)
        _check_name(entry.name)


def _check_name(name: object) -> None:
    _require(isinstance(name, str) and 0 < len(name.strip()) <= MAX_NAME_LENGTH)


def _check_dish(dish: Dish) -> None:
    """Check one dish; steps, links and images are cleaned in place."""
    _require(
        isinstance(dish.portions, int)
        and not isinstance(dish.portions, bool)
        and MIN_PORTIONS <= dish.portions <= MAX_PORTIONS
        and len(dish.ingredients) <= MAX_INGREDIENTS
        and len(dish.tag_ids) <= MAX_TAGS_PER_DISH
        and all(isinstance(tag_id, str) for tag_id in dish.tag_ids)
        and isinstance(dish.hidden, bool)
        and (dish.note is None or len(dish.note) <= MAX_DISH_NOTE_LENGTH)
        and len(dish.steps) <= MAX_STEPS
        and all(
            isinstance(step, str) and len(step) <= MAX_STEP_LENGTH
            for step in dish.steps
        )
    )
    dish.steps = clean_steps(dish.steps)
    ingredient_ids: set[str] = set()
    for ingredient in dish.ingredients:
        _check_name(ingredient.name)
        _require(isinstance(ingredient.id, str) and ingredient.id not in ingredient_ids)
        ingredient_ids.add(ingredient.id)
    try:
        dish.recipe_url = clean_recipe_url(dish.recipe_url)
        if dish.image is not None and dish.image.kind is DishImageKind.LINK:
            dish.image = DishImage(
                kind=DishImageKind.LINK, ref=clean_image_url(dish.image.ref)
            )
    except ValueError as err:
        raise InvalidBackupError from err
    if dish.image is not None and dish.image.kind is DishImageKind.UPLOAD:
        _require(is_image_id(dish.image.ref))


def _check_card(card: CustomerCard) -> None:
    """Check one customer card; the number is cleaned in place."""
    _require(
        isinstance(card.emoji, str)
        and len(card.emoji) <= MAX_EMOJI_LENGTH
        and (card.note is None or len(card.note) <= MAX_NOTE_LENGTH)
    )
    try:
        card.number = clean_card_number(card.number, card.format)
    except InvalidCardNumberError as err:
        raise InvalidBackupError from err


def _require(condition: bool) -> None:
    if not condition:
        raise InvalidBackupError


# --- Planning ------------------------------------------------------------------------


def plan_import(
    data: DishcartData,
    content: BackupContent,
    mode: ImportMode,
    has_image: Callable[[str], bool],
) -> ImportPlan:
    """Work out what importing ``content`` would do, without changing ``data``.

    ``has_image`` tells whether an uploaded image file exists here.
    """
    content = copy.deepcopy(content)
    for dish in content.dishes:
        if (
            dish.image is not None
            and dish.image.kind is DishImageKind.UPLOAD
            and not has_image(dish.image.ref)
        ):
            dish.image = None
    if mode is ImportMode.REPLACE:
        return _plan_replace(data, content)
    return _plan_add(data, content)


def _replace_counts(
    existing_ids: Iterable[str], new_ids: Iterable[str]
) -> SectionCounts:
    existing = set(existing_ids)
    new = set(new_ids)
    return SectionCounts(
        new=len(new - existing),
        replaced=len(new & existing),
        removed=len(existing - new),
    )


def _plan_replace(data: DishcartData, content: BackupContent) -> ImportPlan:
    """Replace the six parts; references inside the backup are cleaned."""
    category_ids = {category.id for category in content.store_categories}
    unit_ids = {unit.id for unit in content.units}
    dish_category_ids = {label.id for label in content.dish_categories}
    tag_ids = {label.id for label in content.tags}
    for dish in content.dishes:
        _clean_dish_references(dish, category_ids, dish_category_ids, tag_ids)
    current_amounts = set(data.purchase_amounts)
    new_amounts = {normalize_name(amount.name) for amount in content.purchase_amounts}
    return ImportPlan(
        mode=ImportMode.REPLACE,
        content=content,
        counts={
            "store_categories": _replace_counts(
                (category.id for category in data.store_categories), category_ids
            ),
            "units": _replace_counts((unit.id for unit in data.units), unit_ids),
            "dish_categories": _replace_counts(
                (label.id for label in data.dish_categories), dish_category_ids
            ),
            "tags": _replace_counts((label.id for label in data.tags), tag_ids),
            "purchase_amounts": _replace_counts(current_amounts, new_amounts),
            "dishes": _replace_counts(
                (dish.id for dish in data.dishes), (dish.id for dish in content.dishes)
            ),
            "customer_cards": _replace_counts(
                (card.id for card in data.customer_cards),
                (card.id for card in content.customer_cards),
            ),
        },
        removed_category_ids=[
            category.id
            for category in data.store_categories
            if category.id not in category_ids
        ],
        removed_unit_ids=[unit.id for unit in data.units if unit.id not in unit_ids],
    )


def _clean_dish_references(
    dish: Dish,
    store_category_ids: set[str],
    dish_category_ids: set[str],
    tag_ids: set[str],
) -> None:
    """Drop references to entries that do not exist (unknown -> none)."""
    if dish.category_id not in dish_category_ids:
        dish.category_id = None
    dish.tag_ids = [
        tag_id for tag_id in dict.fromkeys(dish.tag_ids) if tag_id in tag_ids
    ]
    for ingredient in dish.ingredients:
        if ingredient.category_id not in store_category_ids:
            ingredient.category_id = None


class _Matcher[T: (Category, Unit, Label)]:
    """Map entries of a backup to existing entries by ID or normalised name."""

    def __init__(
        self, existing: Iterable[T], names: Callable[[T], Iterable[str]]
    ) -> None:
        self._names: Callable[[T], Iterable[str]] = names
        self._by_id: dict[str, str] = {}
        self._by_name: dict[str, str] = {}
        for entry in existing:
            self._remember(entry)

    def _remember(self, entry: T) -> None:
        self._by_id[entry.id] = entry.id
        for name in self._names(entry):
            self._by_name.setdefault(normalize_name(name), entry.id)

    def match(self, entry: T) -> str | None:
        """Return the ID of the existing entry this one stands for, if any."""
        if entry.id in self._by_id:
            return entry.id
        for name in self._names(entry):
            if (existing := self._by_name.get(normalize_name(name))) is not None:
                return existing
        return None

    def add(self, entry: T) -> None:
        """Remember a new entry, so later entries with its name match it."""
        self._remember(entry)


def _plan_add(data: DishcartData, content: BackupContent) -> ImportPlan:
    """Add what does not exist yet and map references to what does."""
    category_map, new_categories = _merge(
        data.store_categories,
        content.store_categories,
        lambda category: [category.name],
        fallback_id=FALLBACK_CATEGORY_ID,
    )
    unit_map, new_units = _merge(
        data.units, content.units, lambda unit: [unit.name, *unit.aliases]
    )
    dish_category_map, new_dish_categories = _merge(
        data.dish_categories, content.dish_categories, lambda label: [label.name]
    )
    tag_map, new_tags = _merge(data.tags, content.tags, lambda label: [label.name])

    new_amounts: list[PurchaseAmount] = []
    amount_keys = set(data.purchase_amounts)
    for amount in content.purchase_amounts:
        key = normalize_name(amount.name)
        if key in amount_keys:
            continue
        amount_keys.add(key)
        amount.quantity = _map_units(amount.quantity, unit_map)
        new_amounts.append(amount)

    new_dishes: list[Dish] = []
    dish_ids = {dish.id for dish in data.dishes}
    dish_names = {normalize_name(dish.name) for dish in data.dishes}
    for dish in content.dishes:
        name = normalize_name(dish.name)
        if dish.id in dish_ids or name in dish_names:
            continue
        dish_ids.add(dish.id)
        dish_names.add(name)
        dish.category_id = dish_category_map.get(dish.category_id or "")
        dish.tag_ids = list(
            dict.fromkeys(
                tag_map[tag_id] for tag_id in dish.tag_ids if tag_id in tag_map
            )
        )
        for ingredient in dish.ingredients:
            ingredient.category_id = category_map.get(ingredient.category_id or "")
            if ingredient.quantity is not None:
                ingredient.quantity = _map_units(ingredient.quantity, unit_map)
        new_dishes.append(dish)

    new_cards: list[CustomerCard] = []
    card_ids = {card.id for card in data.customer_cards}
    card_numbers = {card.number for card in data.customer_cards}
    for card in content.customer_cards:
        if card.id in card_ids or card.number in card_numbers:
            continue
        card_ids.add(card.id)
        card_numbers.add(card.number)
        new_cards.append(card)

    def counts(total: int, new: int) -> SectionCounts:
        return SectionCounts(new=new, skipped=total - new)

    return ImportPlan(
        mode=ImportMode.ADD,
        content=BackupContent(
            store_categories=new_categories,
            units=new_units,
            dish_categories=new_dish_categories,
            tags=new_tags,
            purchase_amounts=new_amounts,
            dishes=new_dishes,
            customer_cards=new_cards,
        ),
        counts={
            "store_categories": counts(
                len(content.store_categories), len(new_categories)
            ),
            "units": counts(len(content.units), len(new_units)),
            "dish_categories": counts(
                len(content.dish_categories), len(new_dish_categories)
            ),
            "tags": counts(len(content.tags), len(new_tags)),
            "purchase_amounts": counts(len(content.purchase_amounts), len(new_amounts)),
            "dishes": counts(len(content.dishes), len(new_dishes)),
            "customer_cards": counts(len(content.customer_cards), len(new_cards)),
        },
    )


def _merge[T: (Category, Unit, Label)](
    existing: list[T],
    incoming: list[T],
    names: Callable[[T], Iterable[str]],
    fallback_id: str | None = None,
) -> tuple[dict[str, str], list[T]]:
    """Return a map backup ID -> local ID and the entries that are new.

    The fallback category always maps to the local fallback category.
    """
    matcher = _Matcher(existing, names)
    mapping: dict[str, str] = {}
    new: list[T] = []
    for entry in incoming:
        if isinstance(entry, Category) and entry.is_fallback and fallback_id:
            mapping[entry.id] = fallback_id
            continue
        if (match := matcher.match(entry)) is not None:
            mapping[entry.id] = match
            continue
        mapping[entry.id] = entry.id
        matcher.add(entry)
        new.append(entry)
    return mapping, new


def _map_units(quantity: Quantity, unit_map: Mapping[str, str]) -> Quantity:
    """Point every measure of ``quantity`` to the local unit of the same name."""
    parts: list[QuantityPart] = []
    for part in quantity.parts:
        if (
            isinstance(part, Measure)
            and part.unit_id is not None
            and part.unit_id in unit_map
        ):
            parts.append(Measure(amount=part.amount, unit_id=unit_map[part.unit_id]))
        else:
            parts.append(part)
    return Quantity(parts=tuple(parts))


# --- Applying -----------------------------------------------------------------------


class BackupManager:
    """Export and import backups of the household's data."""

    def __init__(
        self,
        shopping_list: ShoppingList,
        list_settings: ListSettings,
        dish_book: DishBook,
        images: ImageStore,
        cards: CustomerCards,
    ) -> None:
        """Work on the data of ``shopping_list``, ``dish_book`` and ``cards``."""
        self._list = shopping_list
        self._settings = list_settings
        self._book = dish_book
        self._images = images
        self._cards = cards

    def export(self, version: str, now: datetime) -> dict[str, Any]:
        """Return the backup document for the current data."""
        return build_backup(self._list.data, version, now)

    def preview(self, document: Mapping[str, Any], mode: ImportMode) -> ImportPlan:
        """Return what an import would do, without changing anything."""
        return plan_import(
            self._list.data, read_backup(document), mode, self._images.has
        )

    @callback
    def async_import(self, document: Mapping[str, Any], mode: ImportMode) -> ImportPlan:
        """Import a backup and return what was done."""
        plan = self.preview(document, mode)
        if plan.mode is ImportMode.REPLACE:
            self._apply_replace(plan)
        else:
            self._apply_add(plan)
        return plan

    def _apply_replace(self, plan: ImportPlan) -> None:
        data = self._list.data
        used_before = self._book.used_image_ids()
        # Removing first keeps items, learned categories and barcodes consistent,
        # exactly as if an admin had removed them in the settings.
        for unit_id in plan.removed_unit_ids:
            self._settings.async_remove_unit(unit_id)
        for category_id in plan.removed_category_ids:
            self._settings.async_remove_category(category_id)
        content = plan.content
        data.store_categories = content.store_categories
        data.units = content.units
        data.dish_categories = content.dish_categories
        data.tags = content.tags
        data.purchase_amounts = {
            normalize_name(amount.name): amount for amount in content.purchase_amounts
        }
        data.dishes = content.dishes
        data.customer_cards = content.customer_cards
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        self._book.async_notify()
        self._cards.async_notify()
        unused = used_before - self._book.used_image_ids()
        if unused:
            self._images.async_schedule_delete(unused)

    def _apply_add(self, plan: ImportPlan) -> None:
        data = self._list.data
        content = plan.content
        fallback_index = next(
            index
            for index, category in enumerate(data.store_categories)
            if category.is_fallback
        )
        data.store_categories[fallback_index:fallback_index] = content.store_categories
        data.units.extend(content.units)
        data.dish_categories.extend(content.dish_categories)
        data.tags.extend(content.tags)
        for amount in content.purchase_amounts:
            data.purchase_amounts[normalize_name(amount.name)] = amount
        data.dishes.extend(content.dishes)
        data.customer_cards.extend(content.customer_cards)
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        self._book.async_notify()
        self._cards.async_notify()
