"""Quantities: read, combine and write amounts with units.

Pure logic: no Home Assistant objects, no I/O. Everything here works on the
models from ``models.py`` and a ``UnitCatalog`` built from the stored units.

Rules:

* Amounts with the same unit are added: ``2 cans + 1 can = 3 cans``.
* Amounts of the same convertible dimension (mass, volume) are added and
  shown in the largest unit that keeps the amount at 1 or more:
  ``1 l + 500 ml = 1.5 l``, ``600 g + 600 g = 1.2 kg``.
* A number without a unit counts pieces: ``2`` is read as ``2 pc``, so
  ``1 pc + 2 = 3 pc``.
* Everything else is kept side by side: ``500 g + 1 can``.
* Text Dishcart cannot read stays as text and is never lost.

Scaling to other portions rounds to what
can be bought: g and ml to steps, small amounts up to halves, everything else
up to whole numbers. See ``scale_quantity``.
"""

from __future__ import annotations

from collections.abc import Iterable
from decimal import ROUND_CEILING, ROUND_HALF_UP, Decimal, InvalidOperation
import re

from .const import COUNT_UNIT_ID
from .models import FreeText, Measure, Quantity, QuantityPart, Unit, UnitDimension
from .spoken_numbers import is_number_word, parse_spoken_number

# Amounts are kept to three decimal places (1 g in kg, 1 ml in l).
_AMOUNT_STEP = Decimal("0.001")
# Far more than anyone buys, and small enough to calculate exactly. A longer
# number is something else, for example a barcode in the description of an item.
_MAX_AMOUNT = Decimal(1_000_000_000)

# Dimensions whose units can be converted into each other.
_CONVERTIBLE = frozenset({UnitDimension.MASS, UnitDimension.VOLUME})

# Separator between parts when reading and writing: "500 g + 1 can".
_PART_SEPARATOR = "+"

# Languages that write decimals with a comma.
_DECIMAL_COMMA_LANGUAGES = frozenset({"de"})

# Words that mean "times" after a number ("2x", or with the multiplication
# sign U+00D7): a count without unit.
# Spoken forms count as well: "zwei mal", "two times".
_TIMES_WORDS = frozenset({"x", "\u00d7", "mal", "times"})

_VULGAR_FRACTIONS = {"½": Decimal("0.5"), "¼": Decimal("0.25"), "¾": Decimal("0.75")}

# A number at the start of a part: "1", "1.5", "1,5", "1/2", "1 1/2", "1½", "½".
_NUMBER_PATTERN = re.compile(
    r"""
    ^\s*
    (?:
        (?P<whole>\d+)\s+(?P<mixed_num>\d+)/(?P<mixed_den>\d+)   # 1 1/2
      | (?P<num>\d+)/(?P<den>\d+)                                # 1/2
      | (?P<int_part>\d+)?(?P<vulgar>[½¼¾])                       # 1½ or ½
      | (?P<decimal>\d+(?:[.,]\d+)?)                             # 1 / 1.5 / 1,5
    )
    \s*(?P<rest>.*?)\s*$
    """,
    re.VERBOSE,
)


def _normalize_unit_text(text: str) -> str:
    """Normalise a unit spelling for lookup: "Stk." -> "stk"."""
    return text.strip().rstrip(".").casefold()


def clean_amount(amount: Decimal) -> Decimal:
    """Round an amount to three decimals and drop trailing zeros.

    Example: ``Decimal("1.5000")`` -> ``Decimal("1.5")``,
    ``Decimal("1000")`` stays ``Decimal("1000")`` (not ``1E+3``).
    """
    rounded = amount.quantize(_AMOUNT_STEP, rounding=ROUND_HALF_UP)
    return Decimal(format(rounded.normalize(), "f"))


def _is_usable_amount(amount: Decimal) -> bool:
    """Return whether Dishcart can calculate with this number as an amount.

    It must be above zero, also after rounding to three decimals, and not
    absurdly large.

    Example: ``Decimal("1.5")`` -> ``True``; ``Decimal(0)``,
    ``Decimal("0.0001")`` and ``Decimal("9999999999")`` -> ``False``.
    """
    return 0 < amount <= _MAX_AMOUNT and clean_amount(amount) > 0


class UnitCatalog:
    """Look up units by ID or by any spelling of their name."""

    def __init__(self, units: Iterable[Unit]) -> None:
        """Index the given units."""
        self._by_id: dict[str, Unit] = {}
        self._by_spelling: dict[str, Unit] = {}
        for unit in units:
            self._by_id[unit.id] = unit
            for spelling in (unit.name, unit.id, *unit.aliases):
                # The first unit that claims a spelling keeps it.
                self._by_spelling.setdefault(_normalize_unit_text(spelling), unit)

    def get(self, unit_id: str | None) -> Unit | None:
        """Return the unit with this ID, or ``None`` if it is unknown."""
        if unit_id is None:
            return None
        return self._by_id.get(unit_id)

    @property
    def count_unit_id(self) -> str | None:
        """Return the unit ID for a plain count, or ``None`` if it was removed.

        A number without a unit means pieces. If an admin removed the piece
        unit, such numbers stay without a unit.
        """
        return COUNT_UNIT_ID if COUNT_UNIT_ID in self._by_id else None

    def find(self, spelling: str) -> Unit | None:
        """Return the unit written as ``spelling`` ("kg", "Kilo", "Dosen" ...)."""
        return self._by_spelling.get(_normalize_unit_text(spelling))

    def of_dimension(self, dimension: UnitDimension) -> list[Unit]:
        """Return all units of a dimension, smallest first."""
        return sorted(
            (unit for unit in self._by_id.values() if unit.dimension is dimension),
            key=lambda unit: unit.factor,
        )


# --- Reading ----------------------------------------------------------------------


def _parse_number(match: re.Match[str]) -> Decimal | None:
    """Turn the number groups of ``_NUMBER_PATTERN`` into a Decimal."""
    try:
        if match["whole"] is not None:
            return Decimal(match["whole"]) + Decimal(match["mixed_num"]) / Decimal(
                match["mixed_den"]
            )
        if match["num"] is not None:
            return Decimal(match["num"]) / Decimal(match["den"])
        if match["vulgar"] is not None:
            whole = Decimal(match["int_part"] or 0)
            return whole + _VULGAR_FRACTIONS[match["vulgar"]]
        return Decimal(match["decimal"].replace(",", "."))
    except InvalidOperation, ZeroDivisionError:
        # "1/0" and similar: not a number Dishcart can use.
        return None


def _parse_part(text: str, units: UnitCatalog) -> QuantityPart | None:
    """Read one part such as "500 g". Returns ``None`` for an empty part."""
    text = text.strip()
    if not text:
        return None
    match = _NUMBER_PATTERN.match(text)
    if match is None:
        return _parse_part_without_digits(text, units)
    amount = _parse_number(match)
    if amount is None or not _is_usable_amount(amount):
        return FreeText(text)
    rest = match["rest"]
    if not rest or _normalize_unit_text(rest) in _TIMES_WORDS:
        return Measure(amount=clean_amount(amount), unit_id=units.count_unit_id)
    unit = units.find(rest)
    if unit is None:
        return FreeText(text)
    return Measure(amount=clean_amount(amount), unit_id=unit.id)


def _parse_part_without_digits(text: str, units: UnitCatalog) -> QuantityPart:
    """Read a part written without digits, as people say it.

    A unit alone means one of it; a spoken number may stand before the unit
    or alone. Anything else stays text.

    Examples::

        "Prise"         -> Measure(1, "pinch")
        "eine Prise"    -> Measure(1, "pinch")
        "zwei EL"       -> Measure(2, "tbsp")
        "ein halber TL" -> Measure(0.5, "tsp")
        "drei"          -> Measure(3, "piece")
        "zweimal"       -> Measure(2, "piece")
        "ein bisschen"  -> FreeText("ein bisschen")
    """
    words = text.split()
    unit = units.find(text)
    if unit is not None:
        return Measure(amount=Decimal(1), unit_id=unit.id)
    times = _spoken_times(text) if len(words) == 1 else None
    if times is not None:
        # "zweimal" is read like "2x".
        return _parse_part(times, units) or FreeText(text)
    # The longest run of leading words that writes one number.
    for count in range(len(words), 0, -1):
        amount = parse_spoken_number(words[:count])
        if amount is None:
            continue
        if amount <= 0:
            break
        rest = " ".join(words[count:])
        if not rest or _normalize_unit_text(rest) in _TIMES_WORDS:
            return Measure(amount=clean_amount(amount), unit_id=units.count_unit_id)
        unit = units.find(rest)
        if unit is not None:
            return Measure(amount=clean_amount(amount), unit_id=unit.id)
        break
    return FreeText(text)


def reread_free_text(quantity: Quantity, units: UnitCatalog) -> Quantity:
    """Read text parts of a quantity again with the current rules and units.

    Parts that were kept as text because Dishcart could not read them then
    ("eine Prise" before 0.6.0, or a unit added later) become amounts where
    possible. Amounts are not touched.

    Example: FreeText("eine Prise") -> Measure(1, "pinch").
    """
    parts: list[QuantityPart] = []
    for part in quantity.parts:
        if isinstance(part, FreeText):
            parts.append(_parse_part(part.text, units) or part)
        else:
            parts.append(part)
    return Quantity(parts=tuple(parts))


def parse_quantity(text: str | None, units: UnitCatalog) -> Quantity | None:
    """Read a quantity written by a person or another app.

    Each "+"-separated part becomes a ``Measure`` if it is a number with a
    known unit (or none, which counts pieces), otherwise it is kept as
    ``FreeText``.

    Examples::

        "1,5 l"          -> Measure(1.5, "l")
        "500 g + 1 Dose" -> Measure(500, "g"), Measure(1, "can")
        "2"              -> Measure(2, "piece")
        "2x"             -> Measure(2, "piece")
        "eine Prise"     -> Measure(1, "pinch")
        "Prise"          -> Measure(1, "pinch")
        "a handful"      -> FreeText("a handful")
        ""               -> None
    """
    if text is None:
        return None
    parts = [
        part
        for part in (_parse_part(raw, units) for raw in text.split(_PART_SEPARATOR))
        if part is not None
    ]
    return Quantity(parts=tuple(parts)) if parts else None


# A word that is only a number: "2", "1,5", "1/2", "½".
_NUMBER_WORD = re.compile(r"^(?:\d+(?:[.,]\d+)?|\d+/\d+|\d*[½¼¾])$")
# A number with its unit written together: "500g", "1l", "2x".
_NUMBER_WITH_UNIT_WORD = re.compile(
    r"^(?:\d+(?:[.,]\d+)?|\d+/\d+|\d*[½¼¾])(?P<unit>[^\W\d_]+\.?|\u00d7)$"
)


def _merge_spoken_numbers(words: list[str]) -> list[tuple[str, str]]:
    """Pair each word with its amount text; spoken numbers become digits.

    Neighbouring number words that write one number become one pair, so
    "fünf hundert" counts as one word with the amount "500". Every other word
    is paired with itself.

    Example: ["Fünf", "hundert", "Gramm", "Mehl"] ->
    [("Fünf hundert", "500"), ("Gramm", "Gramm"), ("Mehl", "Mehl")].
    """
    pairs: list[tuple[str, str]] = []
    index = 0
    while index < len(words):
        times = _spoken_times(words[index])
        if times is not None:
            pairs.append((words[index], times))
            index += 1
            continue
        end = index
        while end < len(words) and is_number_word(words[end]):
            end += 1
        if end == index:
            pairs.append((words[index], words[index]))
            index += 1
            continue
        run = words[index:end]
        number = parse_spoken_number(run)
        if number is not None:
            pairs.append((" ".join(run), format(number, "f")))
        else:
            # Not one number together ("zwei drei"): each word on its own.
            for word in run:
                single = parse_spoken_number([word])
                pairs.append((word, word if single is None else format(single, "f")))
        index = end
    return pairs


def _spoken_times(word: str) -> str | None:
    """Read "zweimal" as "2x", or return ``None`` for any other word."""
    if not word.casefold().endswith("mal") or len(word) <= 3:
        return None
    number = parse_spoken_number([word[:-3]])
    return None if number is None else f"{format(number, 'f')}x"


# Amounts people say without a number ("ein paar Bananen"). They are kept as
# the quantity text, so the name is only the item. Longest first.
_VAGUE_AMOUNTS: tuple[tuple[str, ...], ...] = (
    ("ein", "paar"),
    ("ein", "bisschen"),
    ("ein", "wenig"),
    ("a", "few"),
    ("a", "couple", "of"),
    ("paar",),
    ("etwas",),
    ("einige",),
    ("mehrere",),
    ("bisschen",),
    ("some",),
    ("several",),
)


def _vague_amount_length(words: list[str]) -> int:
    """Return how many leading words say a vague amount (0 if none)."""
    folded = [word.casefold() for word in words]
    for phrase in _VAGUE_AMOUNTS:
        if tuple(folded[: len(phrase)]) == phrase:
            return len(phrase)
    return 0


def _is_unit_word(word: str, units: UnitCatalog) -> bool:
    """Return whether a word is a known unit or means "times"."""
    return units.find(word) is not None or _normalize_unit_text(word) in _TIMES_WORDS


def _is_amount_word(word: str, units: UnitCatalog) -> bool:
    """Return whether a word is a number, alone or with a known unit ("500g")."""
    if _NUMBER_WORD.match(word):
        return True
    match = _NUMBER_WITH_UNIT_WORD.match(word)
    return match is not None and _is_unit_word(match["unit"], units)


def split_name_and_quantity(text: str, units: UnitCatalog) -> tuple[str, str | None]:
    """Split an item written in one line into name and quantity text.

    Used for items from lists that have no quantity field, such as the Alexa
    shopping list. A quantity is a number, optionally with a known unit or
    "mal"/"x", at the end or at the start. Numbers written as words ("zwei",
    "fünf hundert", "einen", "ein halbes", "zweimal", see ``spoken_numbers``)
    count there and are returned as digits, because voice assistants write
    them out. A vague amount at the start ("ein paar", "etwas") is split off
    as text. The name must start with a letter, so names like "7up" stay
    whole. Without a quantity the whole text is the name.

    Examples::

        "gurken 2 stück"  -> ("gurken", "2 stück")
        "milch 1,5 liter" -> ("milch", "1,5 liter")
        "eier 10"         -> ("eier", "10")       (read as 10 pc)
        "2 gurken"        -> ("gurken", "2")
        "500 g mehl"      -> ("mehl", "500 g")
        "7up"             -> ("7up", None)
        "Zwei Tomate"     -> ("Tomate", "2")
        "Ein Liter Milch" -> ("Milch", "1 Liter")
        "fünf hundert gramm mehl" -> ("mehl", "500 gramm")
        "ein halbes Kilo Mehl"    -> ("Mehl", "0.5 Kilo")
        "zweimal Milch"           -> ("Milch", "2x")
        "ein paar Bananen"        -> ("Bananen", "ein paar")
    """
    # Names are taken from ``words``, quantities from ``amounts`` (the same
    # words, with spoken numbers as digits).
    pairs = _merge_spoken_numbers(text.split())
    words = [word for word, _ in pairs]
    amounts = [amount for _, amount in pairs]
    # (name words, quantity words), most specific first: trailing number with
    # unit, trailing number, leading number with unit, leading number.
    candidates: list[tuple[list[str], list[str]]] = []
    vague = _vague_amount_length(words)
    if vague:
        # "ein paar Bananen": the vague words are the quantity. Without an
        # item after them, the line stays whole ("ein" is not one piece here).
        if len(words) == vague:
            return " ".join(words), None
        candidates.append((words[vague:], words[:vague]))
    if (
        len(words) >= 3
        and _NUMBER_WORD.match(amounts[-2])
        and _is_unit_word(amounts[-1], units)
    ):
        candidates.append((words[:-2], amounts[-2:]))
    if len(words) >= 2 and _is_amount_word(amounts[-1], units):
        candidates.append((words[:-1], amounts[-1:]))
    if (
        len(words) >= 3
        and _NUMBER_WORD.match(amounts[0])
        and _is_unit_word(amounts[1], units)
    ):
        candidates.append((words[2:], amounts[:2]))
    if len(words) >= 2 and _is_amount_word(amounts[0], units):
        candidates.append((words[1:], amounts[:1]))
    for name_words, quantity_words in candidates:
        if name_words[0][:1].isalpha():
            return " ".join(name_words), " ".join(quantity_words)
    return " ".join(words), None


# --- Combining ----------------------------------------------------------------------


def _try_combine(first: Measure, second: Measure, units: UnitCatalog) -> Measure | None:
    """Add two measures, or return ``None`` if they cannot be combined."""
    first_unit = units.get(first.unit_id)
    second_unit = units.get(second.unit_id)
    if (
        first_unit is not None
        and second_unit is not None
        and first_unit.dimension is second_unit.dimension
        and first_unit.dimension in _CONVERTIBLE
    ):
        base_amount = (
            first.amount * first_unit.factor + second.amount * second_unit.factor
        )
        target = _best_unit(base_amount, first_unit.dimension, units)
        return Measure(
            amount=clean_amount(base_amount / target.factor), unit_id=target.id
        )
    if first.unit_id == second.unit_id:
        # Same unit that cannot be converted (can, piece, no unit because the
        # piece unit was removed, or a unit that was removed meanwhile): add.
        return Measure(
            amount=clean_amount(first.amount + second.amount), unit_id=first.unit_id
        )
    return None


def _best_unit(
    base_amount: Decimal, dimension: UnitDimension, units: UnitCatalog
) -> Unit:
    """Pick the largest unit in which ``base_amount`` is still at least 1."""
    candidates = units.of_dimension(dimension)
    best = candidates[0]
    for unit in candidates:
        if base_amount / unit.factor >= 1:
            best = unit
    return best


def merge_quantities(
    existing: Quantity | None, added: Quantity | None, units: UnitCatalog
) -> Quantity | None:
    """Add ``added`` to ``existing`` following the rules in the module docstring.

    Examples::

        1 l      + 500 ml -> 1.5 l
        500 g    + 1 can  -> 500 g + 1 can
        None     + 2      -> 2 pc
        1 pc     + 2      -> 3 pc
        "a bit"  + "a bit"-> "a bit" + "a bit"   (text is never dropped)
    """
    if existing is None:
        return added
    if added is None:
        return existing
    parts: list[QuantityPart] = list(existing.parts)
    for new_part in added.parts:
        if isinstance(new_part, Measure):
            for index, old_part in enumerate(parts):
                if not isinstance(old_part, Measure):
                    continue
                combined = _try_combine(old_part, new_part, units)
                if combined is not None:
                    parts[index] = combined
                    break
            else:
                parts.append(new_part)
        else:
            parts.append(new_part)
    return Quantity(parts=tuple(parts))


# --- Scaling ------------------------------------------------------------------------

# Rounding steps for mass and volume, in the base unit (g, ml): an amount
# below the limit is rounded to the step. Larger amounts use the last step.
_SCALE_STEPS: tuple[tuple[Decimal, Decimal], ...] = (
    (Decimal(10), Decimal("0.5")),
    (Decimal(100), Decimal(1)),
    (Decimal(1000), Decimal(5)),
)
_LARGE_SCALE_STEP = Decimal(10)
_SMALL_AMOUNT_STEP = Decimal("0.5")
_WHOLE_STEP = Decimal(1)


def _round_to_step(amount: Decimal, step: Decimal, rounding: str) -> Decimal:
    """Round ``amount`` to a multiple of ``step``; the result is at least ``step``."""
    steps = (amount / step).quantize(Decimal(1), rounding=rounding)
    return max(steps, Decimal(1)) * step


def _base_step(base_amount: Decimal) -> Decimal:
    """Return the rounding step for an amount in g or ml."""
    for limit, step in _SCALE_STEPS:
        if base_amount < limit:
            return step
    return _LARGE_SCALE_STEP


def _scale_measure(measure: Measure, factor: Decimal, units: UnitCatalog) -> Measure:
    """Scale one measure and round it to what can be bought."""
    unit = units.get(measure.unit_id)
    amount = measure.amount * factor
    if unit is not None and unit.dimension in _CONVERTIBLE:
        base_amount = amount * unit.factor
        base_amount = _round_to_step(
            base_amount, _base_step(base_amount), ROUND_HALF_UP
        )
        target = _best_unit(base_amount, unit.dimension, units)
        return Measure(
            amount=clean_amount(base_amount / target.factor), unit_id=target.id
        )
    step = _SMALL_AMOUNT_STEP if unit is not None and unit.small_amount else _WHOLE_STEP
    return Measure(
        amount=clean_amount(_round_to_step(amount, step, ROUND_CEILING)),
        unit_id=measure.unit_id,
    )


def scale_quantity(
    quantity: Quantity | None, factor: Decimal, units: UnitCatalog
) -> Quantity | None:
    """Scale a quantity by ``factor`` (wanted portions / base portions).

    Rounding, per part:

    * g and ml (also kg, l): below 10 to 0.5, below 100 to 1, below 1000 to
      5, otherwise to 10 (counted in g or ml), then shown in the best unit.
    * Units marked "small amount" (tbsp ...): up to the next half.
    * Every other unit and plain counts: up to the next whole number.
    * Text stays unchanged. A scaled amount is never 0.

    Examples::

        500 g   x 2    -> 1 kg
        250 g   x 2/3  -> 165 g      (166.67 g rounded to 5 g)
        3 pc    x 1/2  -> 2 pc       (1.5 eggs rounded up)
        1 tbsp  x 1.5  -> 1.5 tbsp
        "a bit" x 2    -> "a bit"
    """
    if quantity is None or factor == 1:
        return quantity
    parts: list[QuantityPart] = [
        _scale_measure(part, factor, units) if isinstance(part, Measure) else part
        for part in quantity.parts
    ]
    return Quantity(parts=tuple(parts))


# --- Writing ------------------------------------------------------------------------


def format_amount(amount: Decimal, language: str) -> str:
    """Write an amount for people: ``1.5`` in English, ``1,5`` in German."""
    text = format(clean_amount(amount), "f")
    if language.split("-")[0] in _DECIMAL_COMMA_LANGUAGES:
        text = text.replace(".", ",")
    return text


def format_quantity(
    quantity: Quantity | None, units: UnitCatalog, language: str
) -> str:
    """Write a quantity as text, for example for the Bring! description.

    Example: ``Measure(1.5, "l"), Measure(1, "can")`` -> ``"1,5 l + 1 Dose"``
    in German (unit names come from the stored units).
    A unit that no longer exists is written with its ID.
    """
    if quantity is None:
        return ""
    texts: list[str] = []
    for part in quantity.parts:
        if isinstance(part, FreeText):
            texts.append(part.text)
            continue
        amount = format_amount(part.amount, language)
        if part.unit_id is None:
            texts.append(amount)
            continue
        unit = units.get(part.unit_id)
        texts.append(f"{amount} {unit.name if unit else part.unit_id}")
    return f" {_PART_SEPARATOR} ".join(texts)
