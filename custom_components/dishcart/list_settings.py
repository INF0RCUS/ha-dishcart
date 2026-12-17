"""Store categories and units: the lists admins maintain.

All changes go through ``ShoppingList.async_notify`` so that open cards see
them at once and the data is saved. Changes that also touch dishes (removing
a store category or a unit used by ingredients) tell ``DishBook`` as well.
"""

from __future__ import annotations

import copy
import uuid

from homeassistant.core import callback

from .categories import normalize_name
from .dishes import DishBook
from .exceptions import (
    CategoryNotFoundError,
    FallbackCategoryError,
    InvalidCategoryOrderError,
    UnitNameExistsError,
    UnitNotFoundError,
)
from .models import (
    Category,
    FreeText,
    Measure,
    Quantity,
    QuantityPart,
    Unit,
    UnitDimension,
)
from .quantities import format_amount
from .shopping_list import ChangeOrigin, ItemChange, ListChange, ShoppingList


class ListSettings:
    """Change store categories and units."""

    def __init__(
        self, shopping_list: ShoppingList, dish_book: DishBook, language: str
    ) -> None:
        """Work on the data of ``shopping_list`` and ``dish_book``.

        ``language`` is used to write amounts as text when a unit in use is
        removed.
        """
        self._list = shopping_list
        self._book = dish_book
        self._language = language

    # --- Store categories --------------------------------------------------------

    def _get_category(self, category_id: str) -> Category:
        for category in self._list.data.store_categories:
            if category.id == category_id:
                return category
        raise CategoryNotFoundError

    @callback
    def async_add_category(self, name: str, emoji: str = "") -> Category:
        """Add a store category in front of "Other"."""
        category = Category(id=uuid.uuid4().hex, name=name.strip(), emoji=emoji)
        categories = self._list.data.store_categories
        fallback_index = next(
            index for index, cat in enumerate(categories) if cat.is_fallback
        )
        categories.insert(fallback_index, category)
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        return category

    @callback
    def async_update_category(
        self, category_id: str, *, name: str | None = None, emoji: str | None = None
    ) -> Category:
        """Rename a category or change its emoji. Applies everywhere at once."""
        category = self._get_category(category_id)
        if name is not None:
            category.name = name.strip()
        if emoji is not None:
            category.emoji = emoji
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        return category

    @callback
    def async_remove_category(self, category_id: str) -> int:
        """Remove a category; its items move to "Other".

        Learned assignments to the category are forgotten; remembered barcodes
        move to "Other" as well. Returns how many
        items were moved.
        """
        category = self._get_category(category_id)
        if category.is_fallback:
            raise FallbackCategoryError
        data = self._list.data
        fallback_id = next(cat.id for cat in data.store_categories if cat.is_fallback)
        changes: list[ItemChange] = []
        for item in data.items:
            if item.category_id == category_id:
                before = copy.deepcopy(item)
                item.category_id = fallback_id
                changes.append(ItemChange(before=before, after=copy.deepcopy(item)))
        data.store_categories.remove(category)
        for name, learned_id in list(data.item_categories.items()):
            if learned_id == category_id:
                del data.item_categories[name]
        # Remembered barcodes keep their name; only the category falls back.
        for barcode in data.barcodes.values():
            if barcode.category_id == category_id:
                barcode.category_id = fallback_id
        # Ingredients pick their category automatically again.
        for dish in data.dishes:
            for ingredient in dish.ingredients:
                if ingredient.category_id == category_id:
                    ingredient.category_id = None
        self._list.async_notify(
            ListChange(origin=ChangeOrigin.LOCAL, items=tuple(changes), settings=True)
        )
        self._book.async_notify()
        return len(changes)

    @callback
    def async_reorder_categories(self, category_ids: list[str]) -> None:
        """Put the categories in the given order (the path through the shop)."""
        categories = self._list.data.store_categories
        by_id = {category.id: category for category in categories}
        if sorted(category_ids) != sorted(by_id):
            raise InvalidCategoryOrderError
        categories[:] = [by_id[category_id] for category_id in category_ids]
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))

    # --- Units -------------------------------------------------------------------

    @callback
    def async_add_unit(self, name: str) -> Unit:
        """Add a unit such as "jar". New units do not convert into others."""
        name = name.strip()
        if self._list.units.find(name) is not None:
            raise UnitNameExistsError
        unit = Unit(
            id=uuid.uuid4().hex,
            name=name,
            dimension=UnitDimension.OTHER,
            aliases=[normalize_name(name)],
        )
        self._list.data.units.append(unit)
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        # Ingredient amounts kept as text may use the new unit ("1 Glas").
        self._book.async_reread_free_text_quantities()
        return unit

    @callback
    def async_set_unit_small_amount(self, unit_id: str, small_amount: bool) -> Unit:
        """Mark a unit as "small amount" or not."""
        unit = self._get_unit(unit_id)
        unit.small_amount = small_amount
        self._list.async_notify(ListChange(origin=ChangeOrigin.LOCAL, settings=True))
        return unit

    @callback
    def async_remove_unit(self, unit_id: str) -> int:
        """Remove a unit. Returns how many items used it.

        Items, ingredients and purchase amounts that use it keep their amount
        as text, e.g. "2 jars", so nothing is lost (the card asks before
        removing a unit in use).
        """
        data = self._list.data
        unit = self._get_unit(unit_id)
        changes: list[ItemChange] = []
        for item in data.items:
            if item.quantity is None or not _uses_unit(item.quantity, unit_id):
                continue
            before = copy.deepcopy(item)
            item.quantity = self._as_text(item.quantity, unit)
            changes.append(ItemChange(before=before, after=copy.deepcopy(item)))
        for dish in data.dishes:
            for ingredient in dish.ingredients:
                if ingredient.quantity is not None:
                    ingredient.quantity = self._as_text(ingredient.quantity, unit)
        for amount in data.purchase_amounts.values():
            amount.quantity = self._as_text(amount.quantity, unit)
        data.units.remove(unit)
        self._list.async_notify(
            ListChange(origin=ChangeOrigin.LOCAL, items=tuple(changes), settings=True)
        )
        self._book.async_notify()
        return len(changes)

    def _get_unit(self, unit_id: str) -> Unit:
        unit = next(
            (unit for unit in self._list.data.units if unit.id == unit_id), None
        )
        if unit is None:
            raise UnitNotFoundError
        return unit

    def _as_text(self, quantity: Quantity, unit: Unit) -> Quantity:
        """Write every part measured in ``unit`` as text; keep the others."""
        return Quantity(
            parts=tuple(
                _part_as_text(part, unit, self._language) for part in quantity.parts
            )
        )


def _uses_unit(quantity: Quantity, unit_id: str) -> bool:
    """Return whether any part of ``quantity`` is measured in ``unit_id``."""
    return any(
        isinstance(part, Measure) and part.unit_id == unit_id for part in quantity.parts
    )


def _part_as_text(part: QuantityPart, unit: Unit, language: str) -> QuantityPart:
    """Turn a part measured in ``unit`` into text; leave other parts alone."""
    if isinstance(part, Measure) and part.unit_id == unit.id:
        return FreeText(f"{format_amount(part.amount, language)} {unit.name}")
    return part
