"""Content of dishes: small amounts, what to buy, links, preparation steps.

Pure logic: no Home Assistant objects, no I/O.

Rules:

* An ingredient is a **small amount** when every measure of its quantity uses
  a unit marked ``small_amount`` (tbsp, tsp, pinch by default). Small amounts
  are usually at home and are not preselected.
* When a small-amount ingredient is put on the list anyway, the household's
  **purchase amount** for that item is used instead (milk 1 l instead of
  1 tbsp). Without a purchase amount the item goes on the list without
  quantity.
* Every other ingredient goes on the list with its own quantity.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from urllib.parse import urlsplit

from .categories import normalize_name
from .models import (
    FreeText,
    Ingredient,
    Measure,
    PurchaseAmount,
    Quantity,
    QuantityPart,
)
from .quantities import (
    UnitCatalog,
    parse_quantity,
    reread_free_text,
    split_name_and_quantity,
)

# Longest accepted recipe link. Long enough for every real recipe page.
MAX_RECIPE_URL_LENGTH = 2000

_RECIPE_URL_SCHEMES = frozenset({"http", "https"})


def is_small_amount(quantity: Quantity | None, units: UnitCatalog) -> bool:
    """Return whether a quantity only uses "small amount" units.

    Examples (tbsp and pinch are small amounts)::

        1 tbsp           -> True
        1 tbsp + 1 pinch -> True
        1 tbsp + 100 ml  -> False   (the 100 ml has to be bought)
        2 (pieces)       -> False
        "a bit" (text)   -> False   (Dishcart cannot tell)
        no quantity      -> False
    """
    if quantity is None or not quantity.parts:
        return False
    for part in quantity.parts:
        if isinstance(part, FreeText):
            return False
        unit = units.get(part.unit_id)
        if unit is None or not unit.small_amount:
            return False
    return True


def read_ingredient(
    name: str, quantity_text: str | None, units: UnitCatalog
) -> tuple[str, Quantity | None]:
    """Read name and quantity of an ingredient as entered in the dish editor.

    People often write the amount together with the name, in either field.
    So small amounts are recognised, the amount is taken out:

    * Quantity field with the name in it: the name is removed and the rest
      read as amount.
    * Empty quantity field and an amount in the name: the amount is moved to
      the quantity, but only when it is clear. A trailing number without a
      unit stays in the name ("Mehl Type 405").

    Examples::

        ("Salz", "1 Prise Salz")  -> ("Salz", 1 pinch)
        ("Öl", "3 EL Öl")         -> ("Öl", 3 tbsp)
        ("1 Prise Salz", "")      -> ("Salz", 1 pinch)
        ("Mehl 500 g", None)      -> ("Mehl", 500 g)
        ("2 Eier", None)          -> ("Eier", 2 pc)
        ("Mehl Type 405", None)   -> ("Mehl Type 405", None)
    """
    name = name.strip()
    quantity = parse_quantity(quantity_text, units)
    if quantity is not None:
        return name, _without_name(quantity, name, units)
    rest, amount_text = split_name_and_quantity(name, units)
    if amount_text is None or not rest:
        return name, None
    amount = parse_quantity(amount_text, units)
    if amount is None or not _is_clear_amount_in_name(name, amount_text, amount, units):
        return name, None
    return rest, amount


def reread_ingredient_quantity(
    name: str, quantity: Quantity, units: UnitCatalog
) -> Quantity:
    """Read text parts of a saved ingredient quantity again.

    Used for dishes saved before Dishcart understood the text ("eine Prise",
    "1 Prise Salz") or before a unit was added. Amounts are not touched; the
    ingredient name is never changed here.

    Example: ("Salz", FreeText("1 Prise Salz")) -> 1 pinch.
    """
    return _without_name(reread_free_text(quantity, units), name, units)


def _without_name(quantity: Quantity, name: str, units: UnitCatalog) -> Quantity:
    """Read text parts that start or end with the ingredient name without it."""
    parts: list[QuantityPart] = []
    for part in quantity.parts:
        if isinstance(part, FreeText):
            parts.append(_read_without_name(part, name, units))
        else:
            parts.append(part)
    return Quantity(parts=tuple(parts))


def _read_without_name(part: FreeText, name: str, units: UnitCatalog) -> QuantityPart:
    """Return the amount in ``part`` once the name is cut off, else ``part``."""
    amount_text = _cut_name(part.text, name)
    if amount_text is None:
        return part
    amount = parse_quantity(amount_text, units)
    if amount is None or len(amount.parts) != 1:
        return part
    (read,) = amount.parts
    return part if isinstance(read, FreeText) else read


def _cut_name(text: str, name: str) -> str | None:
    """Return ``text`` without the name at its end or start, if it is there.

    Example: ("1 Prise Salz", "Salz") -> "1 Prise".
    """
    words = text.split()
    name_words = normalize_name(name).split()
    count = len(name_words)
    if not count or len(words) <= count:
        return None
    if normalize_name(" ".join(words[-count:])) == " ".join(name_words):
        return " ".join(words[:-count])
    if normalize_name(" ".join(words[:count])) == " ".join(name_words):
        return " ".join(words[count:])
    return None


def _is_clear_amount_in_name(
    name: str, amount_text: str, amount: Quantity, units: UnitCatalog
) -> bool:
    """Return whether an amount found in a name is meant as amount.

    It must be read completely, and a plain number of pieces only counts at
    the start ("2 Eier"), because at the end it is often part of the name
    ("Mehl Type 405").
    """
    if any(isinstance(part, FreeText) for part in amount.parts):
        return False
    if any(
        isinstance(part, Measure) and part.unit_id != units.count_unit_id
        for part in amount.parts
    ):
        return True
    first_word = name.split()[0]
    return normalize_name(first_word) == normalize_name(amount_text.split()[0])


def quantity_to_buy(
    ingredient: Ingredient,
    units: UnitCatalog,
    purchase_amounts: Mapping[str, PurchaseAmount],
) -> Quantity | None:
    """Return the quantity that goes on the list for a selected ingredient.

    Example: "Milk, 2 tbsp" with the purchase amount "milk: 1 l" -> 1 l;
    "Flour, 500 g" -> 500 g.
    """
    if not is_small_amount(ingredient.quantity, units):
        return ingredient.quantity
    purchase_amount = purchase_amounts.get(normalize_name(ingredient.name))
    return purchase_amount.quantity if purchase_amount is not None else None


def is_readable_amount(quantity: Quantity | None) -> bool:
    """Return whether a quantity consists only of numbers with known units.

    Purchase amounts must be readable, so that they can be merged on the list.
    """
    return (
        quantity is not None
        and bool(quantity.parts)
        and all(isinstance(part, Measure) for part in quantity.parts)
    )


def clean_steps(steps: Iterable[str]) -> list[str]:
    """Return preparation steps to store: one line each, without empty ones.

    Line breaks and repeated spaces inside a step become one space.

    Example: ``[" Boil   water. ", "", "Add noodles."]`` ->
    ``["Boil water.", "Add noodles."]``
    """
    lines = (" ".join(step.split()) for step in steps)
    return [line for line in lines if line]


def clean_recipe_url(url: str | None) -> str | None:
    """Return a recipe link to store, or ``None`` for an empty one.

    Only ``http`` and ``https`` links with a host are accepted, so
    no script or local file can be opened from a dish. Raises ``ValueError`` otherwise.

    Example: ``" https://example.com/pasta "`` -> ``"https://example.com/pasta"``
    """
    return _clean_http_url(url)


def clean_image_url(url: str) -> str:
    """Return an image link to store; the same rules as for recipe links.

    Raises ``ValueError`` for an empty or invalid link.
    """
    cleaned = _clean_http_url(url)
    if cleaned is None:
        raise ValueError("empty image link")
    return cleaned


def _clean_http_url(url: str | None) -> str | None:
    """Check an http(s) link; ``None`` for an empty one, ``ValueError`` if invalid."""
    if url is None or not url.strip():
        return None
    url = url.strip()
    if len(url) > MAX_RECIPE_URL_LENGTH or any(char.isspace() for char in url):
        raise ValueError("invalid link")
    parts = urlsplit(url)
    if parts.scheme.lower() not in _RECIPE_URL_SCHEMES or not parts.netloc:
        raise ValueError("invalid link")
    return url
