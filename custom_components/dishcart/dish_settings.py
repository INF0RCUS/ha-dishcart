"""Dish categories, tags and purchase amounts.

* Dish categories and tags are maintained by admins (the WebSocket API checks
  that). Removing one removes it from every dish; nothing else changes.
* Purchase amounts may be changed by every user, because they are filled
  while cooking and shopping. They are kept per normalised item name.

All changes go through ``DishBook.async_notify`` so that open cards see them
at once and the data is saved.
"""

from __future__ import annotations

import uuid

from homeassistant.core import callback

from .categories import normalize_name
from .dishes import DishBook
from .exceptions import (
    DishCategoryNotFoundError,
    InvalidPurchaseAmountError,
    PurchaseAmountNotFoundError,
    TagNotFoundError,
)
from .ingredients import is_readable_amount
from .models import Label, PurchaseAmount
from .quantities import parse_quantity


class DishSettings:
    """Change dish categories, tags and purchase amounts."""

    def __init__(self, dish_book: DishBook) -> None:
        """Work on the data of ``dish_book``."""
        self._book = dish_book

    # --- Dish categories (admins) --------------------------------------------------

    @callback
    def async_add_dish_category(self, name: str, emoji: str = "") -> Label:
        """Add a dish category at the end."""
        label = _new_label(name, emoji)
        self._book.data.dish_categories.append(label)
        self._book.async_notify()
        return label

    @callback
    def async_update_dish_category(
        self, category_id: str, *, name: str | None = None, emoji: str | None = None
    ) -> Label:
        """Rename a dish category or change its emoji."""
        label = _find(self._book.data.dish_categories, category_id)
        if label is None:
            raise DishCategoryNotFoundError
        _update_label(label, name, emoji)
        self._book.async_notify()
        return label

    @callback
    def async_remove_dish_category(self, category_id: str) -> int:
        """Remove a dish category; its dishes have no category afterwards.

        Returns how many dishes lost the category.
        """
        data = self._book.data
        label = _find(data.dish_categories, category_id)
        if label is None:
            raise DishCategoryNotFoundError
        data.dish_categories.remove(label)
        changed = 0
        for dish in data.dishes:
            if dish.category_id == category_id:
                dish.category_id = None
                changed += 1
        self._book.async_notify()
        return changed

    # --- Tags (admins) -------------------------------------------------------------

    @callback
    def async_add_tag(self, name: str, emoji: str = "") -> Label:
        """Add a tag at the end."""
        label = _new_label(name, emoji)
        self._book.data.tags.append(label)
        self._book.async_notify()
        return label

    @callback
    def async_update_tag(
        self, tag_id: str, *, name: str | None = None, emoji: str | None = None
    ) -> Label:
        """Rename a tag or change its emoji."""
        label = _find(self._book.data.tags, tag_id)
        if label is None:
            raise TagNotFoundError
        _update_label(label, name, emoji)
        self._book.async_notify()
        return label

    @callback
    def async_remove_tag(self, tag_id: str) -> int:
        """Remove a tag from the list and from every dish.

        Returns how many dishes had the tag.
        """
        data = self._book.data
        label = _find(data.tags, tag_id)
        if label is None:
            raise TagNotFoundError
        data.tags.remove(label)
        changed = 0
        for dish in data.dishes:
            if tag_id in dish.tag_ids:
                dish.tag_ids.remove(tag_id)
                changed += 1
        self._book.async_notify()
        return changed

    # --- Purchase amounts (all users) ----------------------------------------------

    @callback
    def async_set_purchase_amount(
        self, name: str, quantity_text: str
    ) -> PurchaseAmount:
        """Store how much of an item is usually bought, e.g. "Milk", "1 l".

        The amount must be numbers with known units (or plain counts), so that
        it can be merged on the list; otherwise ``InvalidPurchaseAmountError``.
        """
        quantity = parse_quantity(quantity_text, self._book.units)
        if quantity is None or not is_readable_amount(quantity):
            raise InvalidPurchaseAmountError
        amount = PurchaseAmount(name=name.strip(), quantity=quantity)
        self._book.data.purchase_amounts[normalize_name(name)] = amount
        self._book.async_notify()
        return amount

    @callback
    def async_remove_purchase_amount(self, name: str) -> None:
        """Forget the purchase amount of an item."""
        key = normalize_name(name)
        if key not in self._book.data.purchase_amounts:
            raise PurchaseAmountNotFoundError
        del self._book.data.purchase_amounts[key]
        self._book.async_notify()


def _new_label(name: str, emoji: str) -> Label:
    """Create a dish category or tag with a new ID."""
    return Label(id=uuid.uuid4().hex, name=name.strip(), emoji=emoji)


def _find(labels: list[Label], label_id: str) -> Label | None:
    """Return the label with this ID, if any."""
    return next((label for label in labels if label.id == label_id), None)


def _update_label(label: Label, name: str | None, emoji: str | None) -> None:
    """Apply a new name and/or emoji."""
    if name is not None:
        label.name = name.strip()
    if emoji is not None:
        label.emoji = emoji
