"""Read a pasted list of ingredients, one ingredient per line.

Pure logic: no Home Assistant objects, no I/O.

People copy the ingredients of a recipe from a website, a note or a message
and paste them into the dish editor. This module turns the text into names
and quantities, using the same rules as the editor's own fields (see
``ingredients.read_ingredient``) plus what is typical for recipe texts:

* bullets and check boxes in front of a line are dropped,
* the amount may stand on a line of its own above the name (copied tables),
* "2-3 onions" takes the larger number and "approx." is dropped, because the
  amount is meant for shopping,
* measures that are no unit in Dishcart ("2 cloves garlic") stay as text in
  the quantity, so the name is only the item,
* "to taste" or "optional" marks the ingredient as needed only when wanted,
* "Ingredients for 4 servings" gives the portions of the dish.

Lines that are no ingredient, such as "For the sauce:", are returned as
``skipped``, so that the editor can show what was left out. When a whole
recipe was pasted, reading stops at the heading of the instructions.
"""

from __future__ import annotations

from collections.abc import Sequence
from dataclasses import dataclass, replace
from decimal import Decimal
import re
import unicodedata

from .const import MAX_INGREDIENTS, MAX_NAME_LENGTH
from .ingredients import is_readable_amount, read_ingredient
from .models import FreeText, Quantity
from .quantities import (
    UnitCatalog,
    clean_amount,
    parse_quantity,
    split_name_and_quantity,
)
from .spoken_numbers import parse_spoken_number


@dataclass(frozen=True, slots=True)
class ReadIngredient:
    """One ingredient found in the text.

    ``optional`` is set when the text says that it is only used when wanted
    ("to taste", "optional").
    """

    name: str
    quantity: Quantity | None = None
    optional: bool = False


@dataclass(frozen=True, slots=True)
class ReadRecipe:
    """Everything found in a pasted text.

    ``portions`` is ``None`` when the text does not say for how many the
    amounts are. ``skipped`` holds the lines that are no ingredient, as they
    were pasted; of the instructions only the heading.
    """

    ingredients: tuple[ReadIngredient, ...]
    portions: int | None
    skipped: tuple[str, ...]


# --- What a line can be -----------------------------------------------------------

# Hyphen, en dash and em dash, for use in a character class.
_DASHES = "\\-\u2013\u2014"

# Bullets and check boxes in front of a line. A dash or an asterisk only
# counts with a space behind it.
_BULLET = re.compile(rf"^(?:[•·●○◦▪▫■□▢☐☑☒✓✔‣]\s*|[{_DASHES}*]\s+|\[[ xX]?\]\s*)+")

# A title over the whole list. It says nothing, so it is not even reported.
_LIST_TITLE = re.compile(r"^(?:zutaten(?:liste)?|ingredients)\s*:?$", re.IGNORECASE)

# "Zutaten für 4 Portionen", "Für 4 Personen:", "4 servings", "Serves 4".
# One or two digits: exactly the portions a dish may have (1 to 99).
_PORTIONS = re.compile(
    r"""
    ^(?:zutaten|ingredients)?\s*
    \(?\s*
    (?:
        (?:für|for|serves|ergibt|makes)?\s*
        (?P<before>[1-9]\d?)\s*
        (?:portion(?:en|s)?|person(?:en|s)?|people|servings?)
      | (?:serves|servings|portions|portionen|personen)\s*:?\s*(?P<after>[1-9]\d?)
    )
    \s*\)?\s*:?$
    """,
    re.IGNORECASE | re.VERBOSE,
)

# A heading inside the list: "Für den Teig:", "For the sauce", "Zutaten Teig".
_HEADING = re.compile(
    r"^(?:.*:|(?:für\s+(?:den|die|das)|for\s+the)\b\D*|(?:zutaten|ingredients)\b.*)$",
    re.IGNORECASE,
)

# The instructions start here; their sentences are no ingredients.
_INSTRUCTIONS = re.compile(
    r"^(?:zubereitung(?:sschritte)?|anleitung|arbeitsschritte"
    r"|preparation|instructions|directions|method)\s*:?$",
    re.IGNORECASE,
)

# --- Parts of an ingredient line --------------------------------------------------

# Only used when wanted. Dots and spaces of "n. B." vary.
_AS_NEEDED = re.compile(
    r"""
    \(?\s*
    (?:
        \bn\.\s?b\.
      | \b(?:etwas\s+)?nach\s+(?:bedarf|belieben|geschmack)\b
      | \b(?:optional|eventuell|gegebenenfalls)\b
      | \b(?:evtl|ggf)\b\.?
      | \b(?:to\s+taste|as\s+needed|if\s+(?:desired|needed))\b
    )
    \s*\)?
    """,
    re.IGNORECASE | re.VERBOSE,
)

# "Zwiebel(n)", "Ei(er)", "Dose/n": the ending for more than one.
_PLURAL_ENDING = re.compile(
    r"(?<=[^\W\d_])(?:\((?P<ending>n|en|e|er|s)\)|/(?P<slash_ending>n|en|e|er|s)\b)"
)
# One of something or a part of one at the start of a line, but not "1 1/2".
_ONE_OR_LESS = re.compile(r"^(?:1(?:/[1-9]\d*)?|[¼½¾⅐-⅞])\s+(?![\d¼½¾⅐-⅞])")

# A remark in brackets, moved behind the name: "1 can (400 g) tomatoes".
_BRACKETS = re.compile(r"\s*(\([^()]*\))\s*")

# "ca. 500 g", "about 2 onions".
_ABOUT = re.compile(
    r"^(?:ca\.?|circa|etwa|ungefähr|bis\s+zu|approx\.?|approximately|about|up\s+to)\s+"
    r"(?=\d)",
    re.IGNORECASE,
)

# "1 gestr. TL", "2 heaped tbsp": how full the spoon is does not matter for
# shopping, but it would hide the unit.
_SPOON_FILL = re.compile(
    r"(?<=\d)\s*(?:gestr(?:ichene[rn]?|\.)?|geh(?:äufte[rn]?|\.)?|heaped|heaping|level)"
    r"\s+(?=\S+\s)",
    re.IGNORECASE,
)

# "1 TL, gestr. Backpulver", "2 EL, gehäuft Mehl": the same behind the unit.
_SPOON_FILL_BEHIND = re.compile(
    r"^(?P<spoon>[\d.,/]+\s*[^\W\d_]+)\.?\s*,\s*"
    r"(?:gestr(?:ichen\w*|\.)?|geh(?:äuft\w*|\.)?|heaped|heaping|level)\s+(?=\S)",
    re.IGNORECASE,
)

# "a pinch of salt": here "a" is the amount.
_A_MEASURE_OF = re.compile(r"^an?\s+(?=\S+\s+of\s)", re.IGNORECASE)
# "2 cups of milk".
_OF = re.compile(r"^of\s+(?=\S)", re.IGNORECASE)

# --- Numbers ----------------------------------------------------------------------

# "1½", "1 ½" or "⅓". ``unicodedata.numeric`` knows the value of the sign.
_FRACTION_SIGN = re.compile(r"(?:(?P<whole>\d+)\s?)?(?P<sign>[¼½¾⅐-⅞])")
# "1 1/2".
_MIXED_NUMBER = re.compile(r"\b(?P<whole>\d+)\s+(?P<top>\d+)/(?P<bottom>[1-9]\d*)\b")
# "1.000 g" and "1,000 g" are a thousand grams: nobody writes thousandths of
# a gram. With other units ("1,250 kg") it is a decimal number.
_THOUSANDS = re.compile(
    r"\b(?P<high>[1-9]\d{0,2})[.,](?P<low>\d{3})"
    r"(?=\s*(?:g|gr|gramm|grams?|ml|milliliters?|millilitres?)\b)",
    re.IGNORECASE,
)
_NUMBER = r"\d+/[1-9]\d*|\d+(?:[.,]\d+)?"
# "2-3", "2 bis 3" at the start of a line.
_RANGE = re.compile(
    rf"^(?P<low>{_NUMBER})\s*(?:[{_DASHES}]|\bbis\b|\bto\b)\s*"
    rf"(?P<high>{_NUMBER})(?![\d/.,])",
    re.IGNORECASE,
)

# --- Measures without a unit in Dishcart ------------------------------------------

# Measures of recipes that are no unit in the household's list. They are kept
# as text ("2 Zehen"). If a unit with this name exists, it is used instead.
_RECIPE_MEASURES = frozenset(
    {
        # German
        *("becher", "beutel", "blatt", "blätter", "cl", "dl", "ecke", "ecken"),
        *("flasche", "flaschen", "glas", "gläser", "handvoll", "kästchen"),
        *("knolle", "knollen", "kopf", "köpfe", "kugel", "kugeln", "msp"),
        *("messerspitze", "messerspitzen", "netz", "päckchen", "riegel"),
        *("rolle", "rollen", "schale", "schalen", "scheibe", "scheiben"),
        *("schuss", "spritzer", "stange", "stangen", "stiel", "stiele"),
        *("tafel", "tafeln", "tasse", "tassen", "tropfen", "tube", "tuben"),
        *("tüte", "tüten", "würfel", "zehe", "zehen", "zweig", "zweige"),
        # English
        *("bag", "bags", "bottle", "bottles", "bulb", "bulbs", "clove", "cloves"),
        *("cube", "cubes", "cup", "cups", "dash", "dashes", "drop", "drops"),
        *("handful", "handfuls", "head", "heads", "jar", "jars", "lb", "lbs"),
        *("ounce", "ounces", "oz", "packet", "packets", "pound", "pounds"),
        *("slice", "slices", "splash", "sprig", "sprigs", "stalk", "stalks"),
        *("stick", "sticks", "tub", "tubs"),
    }
)
# An amount in digits, also "1 ½" and "2-3", with the word behind it.
_MEASURE = re.compile(
    rf"""
    ^(?P<amount>
        [\d¼½¾⅐-⅞](?:[{_DASHES}\d\s.,/\u2044¼½¾⅐-⅞]|\bbis\b|\bto\b)*
        (?P<measure>[^\W\d_]+)\.?
    )
    (?:\s+(?P<name>\S.*))?$
    """,
    re.VERBOSE,
)


def read_recipe_text(text: str, units: UnitCatalog) -> ReadRecipe:
    """Read a pasted list of ingredients.

    Example::

        Zutaten für 4 Portionen       -> portions 4
        500 g Nudeln                  -> Nudeln, 500 g
        2-3 Zehen Knoblauch           -> Knoblauch, "2-3 Zehen"
        Für die Soße:                 -> skipped
        ca. 200 ml                    -> amount of the next line
        Sahne                         -> Sahne, 200 ml
        Salz, nach Belieben           -> Salz, only when wanted
    """
    lines: list[_Line] = []
    skipped: list[str] = []
    portions: int | None = None
    in_instructions = False
    for raw_line in text.splitlines():
        line = _clean_line(raw_line)
        if not line:
            continue
        found_portions = _read_portions(line)
        if found_portions is not None or _LIST_TITLE.match(line):
            # A text with several recipes: the first number counts.
            portions = portions or found_portions
            in_instructions = False
            continue
        if in_instructions:
            continue
        if _INSTRUCTIONS.match(line):
            skipped.append(line)
            in_instructions = True
            continue
        read = None if _HEADING.match(line) else _read_line(line, units)
        if read is None:
            skipped.append(line)
        else:
            lines.append(read)
    ingredients, amounts_left = _join_amount_lines(lines)
    skipped.extend(amounts_left)
    skipped.extend(line.text for line in ingredients[MAX_INGREDIENTS:])
    return ReadRecipe(
        ingredients=tuple(
            ReadIngredient(line.name, line.quantity, line.optional)
            for line in ingredients[:MAX_INGREDIENTS]
        ),
        portions=portions,
        skipped=tuple(skipped),
    )


# --- Lines ------------------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class _Line:
    """A line that was read; without a name it is only an amount."""

    text: str
    name: str
    quantity: Quantity | None
    optional: bool


def _clean_line(line: str) -> str:
    """Drop bullets and repeated spaces; "" for a line without any text.

    Example: "  •  500\u00a0g   Nudeln" -> "500 g Nudeln".
    """
    line = _BULLET.sub("", " ".join(line.split()))
    return line if any(char.isalnum() for char in line) else ""


def _read_portions(line: str) -> int | None:
    """Return the portions from "Zutaten für 4 Portionen" or "Serves 4"."""
    match = _PORTIONS.match(line)
    if match is None:
        return None
    return int(match["before"] or match["after"])


def _join_amount_lines(lines: Sequence[_Line]) -> tuple[list[_Line], list[str]]:
    """Join amounts on a line of their own with the name next to them.

    Copied tables often put amount and name on separate lines. Usually the
    amount comes first; when the list starts with a name and an amount below
    it, the whole list is read that way round.

    Returns the ingredients and the amounts that belong to no name.
    """
    names_first = (
        len(lines) > 1
        and lines[0].name != ""
        and lines[0].quantity is None
        and lines[1].name == ""
    )
    joined: list[_Line] = []
    left: list[str] = []
    waiting: _Line | None = None
    # Read backwards, a list with the names first has the amounts first.
    for line in reversed(lines) if names_first else lines:
        if waiting is not None and line.quantity is not None:
            left.append(waiting.text)
            waiting = None
        if not line.name:
            waiting = line
        elif waiting is not None:
            joined.append(
                replace(
                    line,
                    quantity=waiting.quantity,
                    optional=line.optional or waiting.optional,
                )
            )
            waiting = None
        else:
            joined.append(line)
    if waiting is not None:
        left.append(waiting.text)
    if names_first:
        joined.reverse()
        left.reverse()
    return joined, left


def _read_line(text: str, units: UnitCatalog) -> _Line | None:
    """Read one ingredient line, or return ``None`` if it cannot be one."""
    if len(text) > MAX_NAME_LENGTH:
        # A sentence of the instructions.
        return None
    line, as_needed = _AS_NEEDED.subn(" ", text)
    line = _write_out_plural(_ABOUT.sub("", _trim(line)))
    line, remarks = _take_remarks(line)
    line = _A_MEASURE_OF.sub("1 ", _trim(line))
    if not line:
        return None
    name, quantity = _split_measure(line, units) or _split_line(
        _simplify_amount(line), units
    )
    if quantity is not None:
        name = _OF.sub("", name)
    name = _trim(name)
    if name and remarks:
        name = f"{name} {remarks}"
    if len(name) > MAX_NAME_LENGTH:
        return None
    return _Line(text, name, quantity, optional=as_needed > 0)


def _split_measure(line: str, units: UnitCatalog) -> tuple[str, Quantity] | None:
    """Split a line whose measure is no unit in Dishcart, or return ``None``.

    The amount is kept as it was written.

    Examples::

        "1 ½ Tassen Mehl"      -> ("Mehl", "1 ½ Tassen")
        "eine Handvoll Rucola" -> ("Rucola", "eine Handvoll")
        "2 Zehen"              -> ("", "2 Zehen")
        "2 Dosen Mais"         -> None   (a can is a unit)
    """
    match = _MEASURE.match(line)
    if match is not None:
        measure, amount, name = match["measure"], match["amount"], match["name"] or ""
    else:
        words = line.split()
        if len(words) < 2 or parse_spoken_number(words[:1]) is None:
            return None
        measure, amount = words[1].rstrip("."), " ".join(words[:2])
        name = " ".join(words[2:])
    if measure.casefold() not in _RECIPE_MEASURES or units.find(measure) is not None:
        return None
    return name, Quantity((FreeText(amount),))


def _split_line(line: str, units: UnitCatalog) -> tuple[str, Quantity | None]:
    """Split a simplified line into name and quantity.

    The name is empty when the line is only an amount.
    """
    if line[0].isdigit():
        quantity = parse_quantity(line, units)
        if is_readable_amount(quantity):
            return "", quantity
    name, quantity = read_ingredient(line, None, units)
    if quantity is not None:
        return name, quantity
    # "etwas Öl": no number, but clearly the amount.
    rest, amount_text = split_name_and_quantity(line, units)
    amount = parse_quantity(amount_text, units)
    if amount is not None and all(isinstance(part, FreeText) for part in amount.parts):
        return rest, amount
    return name, None


def _write_out_plural(line: str) -> str:
    """Decide between one and more: "2 Zwiebel(n)" -> "2 Zwiebeln".

    Example with one: "1 Dose/n Mais" -> "1 Dose Mais".
    """
    if _ONE_OR_LESS.match(line):
        return _PLURAL_ENDING.sub("", line)
    return _PLURAL_ENDING.sub(
        lambda match: match["ending"] or match["slash_ending"], line
    )


def _take_remarks(line: str) -> tuple[str, str]:
    """Take remarks in brackets out of a line, so they do not hide the amount.

    Example: "1 Dose (400 g) Tomaten" -> ("1 Dose Tomaten", "(400 g)").
    """
    remarks = " ".join(_BRACKETS.findall(line))
    rest = _BRACKETS.sub(" ", line)
    # A line that is only a remark stays as it is.
    return (rest, remarks) if _trim(rest) else (line, "")


def _trim(text: str) -> str:
    """Drop spaces and separators around a text: "Salz, " -> "Salz"."""
    return " ".join(text.split()).strip(" ,;:-\u2013\u2014")


# --- Amounts ----------------------------------------------------------------------


def _simplify_amount(line: str) -> str:
    """Write the amount of a line the way ``quantities`` reads it.

    Examples::

        "1 1/2 kg Kartoffeln"     -> "1.5 kg Kartoffeln"
        "2-3 Zwiebeln"            -> "3 Zwiebeln"
        "1.000 g Mehl"            -> "1000 g Mehl"
        "1 gestr. TL Backpulver"  -> "1 TL Backpulver"
        "1 TL, gestr. Backpulver" -> "1 TL Backpulver"
    """
    line = line.replace("\u2044", "/")
    line = _THOUSANDS.sub(r"\g<high>\g<low>", line)
    line = _FRACTION_SIGN.sub(_fraction_sign_to_number, line)
    line = _MIXED_NUMBER.sub(_mixed_to_number, line)
    line = _RANGE.sub(_larger_number, line)
    line = _SPOON_FILL_BEHIND.sub(r"\g<spoon> ", line)
    return _SPOON_FILL.sub(" ", line)


def _fraction_sign_to_number(match: re.Match[str]) -> str:
    """Turn "1½" into "1.5"."""
    value = Decimal(str(unicodedata.numeric(match["sign"])))
    return _number_text(Decimal(match["whole"] or 0) + value)


def _mixed_to_number(match: re.Match[str]) -> str:
    """Turn "1 1/2" into "1.5"."""
    fraction = Decimal(match["top"]) / Decimal(match["bottom"])
    return _number_text(Decimal(match["whole"]) + fraction)


def _larger_number(match: re.Match[str]) -> str:
    """Turn "2-3" into "3"; a pair that is no range stays as it is."""
    low, high = _number(match["low"]), _number(match["high"])
    return match["high"] if high > low else match[0]


def _number(text: str) -> Decimal:
    """Read a number as matched by ``_NUMBER``."""
    if "/" in text:
        top, bottom = text.split("/")
        return Decimal(top) / Decimal(bottom)
    return Decimal(text.replace(",", "."))


def _number_text(value: Decimal) -> str:
    """Write a number with at most three decimals."""
    return format(clean_amount(value), "f")
