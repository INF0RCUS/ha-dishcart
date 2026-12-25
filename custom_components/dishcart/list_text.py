"""Write the open items as a text for people, for example for a message.

Pure logic: no Home Assistant objects, no I/O.

The text has one block per store category in the order of the shop, and one
line per item::

    🥖 Bread & bakery
    • Rolls (6 pc)

    🧀 Dairy & cheese
    • Milk (1.5 l, lactose-free)
    • Yoghurt
"""

from __future__ import annotations

from collections.abc import Iterable, Sequence
from dataclasses import dataclass, field

from .models import Category, ItemStatus, ShoppingItem
from .quantities import UnitCatalog, format_quantity

_BULLET = "•"


@dataclass(frozen=True, slots=True)
class CategoryBlock:
    """The open items of one store category."""

    category: Category
    items: list[ShoppingItem] = field(default_factory=list)


def open_items_by_category(
    items: Iterable[ShoppingItem], categories: Sequence[Category]
) -> list[CategoryBlock]:
    """Group the open items by category; the order of the items is kept.

    An item whose category no longer exists belongs to the fallback category,
    as in the card. Categories without open items are left out.
    """
    blocks = {category.id: CategoryBlock(category) for category in categories}
    fallback = next(category for category in categories if category.is_fallback)
    for item in items:
        if item.status is ItemStatus.OPEN:
            blocks.get(item.category_id, blocks[fallback.id]).items.append(item)
    return [block for block in blocks.values() if block.items]


def write_item(item: ShoppingItem, units: UnitCatalog, language: str) -> str:
    """Write one item with quantity and note.

    Example: ``"Milk (1.5 l, lactose-free)"``; without both just ``"Milk"``.
    """
    details = [format_quantity(item.quantity, units, language), item.note or ""]
    text = ", ".join(detail for detail in details if detail)
    return f"{item.name} ({text})" if text else item.name


def write_list(
    blocks: Iterable[CategoryBlock], units: UnitCatalog, language: str
) -> str:
    """Write all blocks as one text; empty when there is nothing to buy."""
    return "\n\n".join(
        "\n".join(
            [
                f"{block.category.emoji} {block.category.name}".strip(),
                *(
                    f"{_BULLET} {write_item(item, units, language)}"
                    for item in block.items
                ),
            ]
        )
        for block in blocks
    )
