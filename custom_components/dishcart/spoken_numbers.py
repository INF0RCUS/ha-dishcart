"""Numbers written as words, as voice assistants write them (pure logic).

Alexa writes a spoken "zwei Tomaten" as "Zwei Tomate" and "500 Gramm Mehl"
sometimes as "fünf hundert Gramm Mehl". This module reads such numbers in
German and English:

- whole numbers from 1 up to 9999 ("zwei", "fünf hundert", "twenty-one"),
- halves and quarters ("zweieinhalb", "anderthalb", "ein halbes",
  "dreiviertel", "ein viertel", "half"),
- dozens ("ein Dutzend", "halbes Dutzend", "two dozen"),
- decimals ("eins komma fünf", "one point five").

No ``hass``, no I/O.

The words of a number may be written together or apart ("fünfhundert",
"fünf hundert", "twenty-one", "twenty one"). A number must be well formed:
"zwei drei" is not a number.
"""

from __future__ import annotations

from decimal import Decimal
import re

# Values of the number words. Where one word starts another ("ein",
# "einhalb"), the tokenizer takes the longest match.
_UNITS: dict[str, int] = {
    # German
    "ein": 1,
    "eine": 1,
    "einen": 1,
    "eins": 1,
    "zwei": 2,
    "drei": 3,
    "vier": 4,
    "fünf": 5,
    "sechs": 6,
    "sieben": 7,
    "acht": 8,
    "neun": 9,
    # English ("a" is left out: "Vitamin A" is no amount)
    "one": 1,
    "two": 2,
    "three": 3,
    "four": 4,
    "five": 5,
    "six": 6,
    "seven": 7,
    "eight": 8,
    "nine": 9,
}
_TEENS: dict[str, int] = {
    "zehn": 10,
    "elf": 11,
    "zwölf": 12,
    "dreizehn": 13,
    "vierzehn": 14,
    "fünfzehn": 15,
    "sechzehn": 16,
    "siebzehn": 17,
    "achtzehn": 18,
    "neunzehn": 19,
    "ten": 10,
    "eleven": 11,
    "twelve": 12,
    "thirteen": 13,
    "fourteen": 14,
    "fifteen": 15,
    "sixteen": 16,
    "seventeen": 17,
    "eighteen": 18,
    "nineteen": 19,
}
_TENS: dict[str, int] = {
    "zwanzig": 20,
    "dreißig": 30,
    "dreissig": 30,
    "vierzig": 40,
    "fünfzig": 50,
    "sechzig": 60,
    "siebzig": 70,
    "achtzig": 80,
    "neunzig": 90,
    "twenty": 20,
    "thirty": 30,
    "forty": 40,
    "fifty": 50,
    "sixty": 60,
    "seventy": 70,
    "eighty": 80,
    "ninety": 90,
}
_HUNDRED = frozenset({"hundert", "hundred"})
_THOUSAND = frozenset({"tausend", "thousand"})
# German "und" joins units and tens ("einundzwanzig"); English "and" may
# follow "hundred" ("two hundred and fifty").
_AND = frozenset({"und", "and"})
_HALF = frozenset({"einhalb"})
_ONE_AND_A_HALF = frozenset({"anderthalb", "eineinhalb"})
# "ein halbes Kilo", "half a pound": a half on its own.
_HALF_ALONE = frozenset({"halb", "halbe", "halber", "halbes", "halben", "half"})
_QUARTER = frozenset({"viertel", "quarter", "quarters"})
_DOZEN = frozenset({"dutzend", "dozen"})
_POINT = frozenset({"komma", "point"})
_ZERO = frozenset({"null", "zero"})

_VOCABULARY: dict[str, str] = {
    **dict.fromkeys(_UNITS, "U"),
    **dict.fromkeys(_TEENS, "T"),
    **dict.fromkeys(_TENS, "X"),
    **dict.fromkeys(_HUNDRED, "H"),
    **dict.fromkeys(_THOUSAND, "K"),
    **dict.fromkeys(_AND, "&"),
    **dict.fromkeys(_HALF, "½"),
    **dict.fromkeys(_ONE_AND_A_HALF, "Q"),
    **dict.fromkeys(_HALF_ALONE, "h"),
    **dict.fromkeys(_QUARTER, "V"),
    **dict.fromkeys(_DOZEN, "D"),
    **dict.fromkeys(_POINT, "."),
    **dict.fromkeys(_ZERO, "0"),
}
# Longest words first, so "einhalb" wins over "ein" and "sechzehn" over "sechs".
_WORDS_BY_LENGTH = sorted(_VOCABULARY, key=len, reverse=True)

# Allowed token sequences. A group below 1000: optional "<unit> hundred",
# then teens, tens with an optional unit (English), or unit with "und" and
# tens (German), or a unit. A number: optional "<group> thousand", a group,
# and an optional half at the end. "Q" (one and a half) stands alone.
_GROUP = r"(?:U?H&?)?(?:T|XU?|U&X|X|U)?"
_SHAPE = re.compile(rf"^(?:Q|(?:(?:{_GROUP})K&?)?{_GROUP}½?)$")
# A half on its own, quarters and dozens: "ein halbes", "dreiviertel",
# "zwei Dutzend", "halbes Dutzend".
_FRACTION_SHAPE = re.compile(r"^(?:U?h|U?V|(?:U|h)?D)$")
# A decimal: a whole number, "komma"/"point", then single digits.
_DIGIT_SHAPE = re.compile(r"^[U0]+$")


def _tokens(word: str) -> list[str] | None:
    """Split one word into number words, or ``None`` if it is not made of them.

    Examples: "fünfhundert" -> ["fünf", "hundert"];
    "twenty-one" -> ["twenty", "one"]; "tomate" -> None.
    """
    tokens: list[str] = []
    for part in word.casefold().split("-"):
        rest = part
        if not rest:
            return None
        while rest:
            match = next((w for w in _WORDS_BY_LENGTH if rest.startswith(w)), None)
            if match is None:
                return None
            tokens.append(match)
            rest = rest[len(match) :]
    return tokens


def is_number_word(word: str) -> bool:
    """Return whether a word consists only of number words ("fünfhundert")."""
    return _tokens(word) is not None


def parse_spoken_number(words: list[str]) -> Decimal | None:
    """Read words that together write one number, or return ``None``.

    Examples::

        ["Zwei"]                -> 2
        ["fünf", "hundert"]     -> 500
        ["zweihundertfünfzig"]  -> 250
        ["einundzwanzig"]       -> 21
        ["zweieinhalb"]         -> 2.5
        ["twenty-one"]          -> 21
        ["zwei", "drei"]        -> None (not one number)
        ["und"]                 -> None
    """
    tokens: list[str] = []
    for word in words:
        word_tokens = _tokens(word)
        if word_tokens is None:
            return None
        tokens.extend(word_tokens)
    if not tokens:
        return None
    shape = "".join(_VOCABULARY[token] for token in tokens)
    if "." in shape:
        return _decimal(tokens, shape)
    if _FRACTION_SHAPE.match(shape):
        return _fraction(tokens, shape)
    if not _SHAPE.match(shape):
        return None
    return _value(tokens)


def _decimal(tokens: list[str], shape: str) -> Decimal | None:
    """Read "eins komma fünf" (1.5); every digit after the point is one word."""
    whole_shape, _, digit_shape = shape.partition(".")
    if not digit_shape or not _DIGIT_SHAPE.match(digit_shape):
        return None
    whole_tokens = tokens[: len(whole_shape)]
    digit_tokens = tokens[len(whole_shape) + 1 :]
    if whole_shape == "0":
        whole = Decimal(0)
    elif _SHAPE.match(whole_shape):
        whole = _value(whole_tokens)
    else:
        return None
    digits = "".join(str(_UNITS.get(token, 0)) for token in digit_tokens)
    return whole + Decimal(f"0.{digits}")


def _fraction(tokens: list[str], shape: str) -> Decimal | None:
    """Read halves, quarters and dozens (shapes checked by ``_FRACTION_SHAPE``).

    Before a half only "ein"/"eine" may stand ("ein halbes" is 0.5, "zwei
    halbe" is no amount anyone says).
    """
    count = Decimal(_UNITS[tokens[0]]) if shape[0] == "U" else Decimal(1)
    if shape.endswith("h"):
        return Decimal("0.5") if count == 1 else None
    if shape.endswith("V"):
        return count / 4
    # Dozens: "halbes Dutzend" is six.
    if shape[0] == "h":
        return Decimal(6)
    return count * 12


def _value(tokens: list[str]) -> Decimal:
    """Add up well-formed number tokens (checked by ``_SHAPE``)."""
    total = Decimal(0)
    group = Decimal(0)
    for token in tokens:
        if token in _HUNDRED:
            group = (group or Decimal(1)) * 100
        elif token in _THOUSAND:
            total += (group or Decimal(1)) * 1000
            group = Decimal(0)
        elif token in _HALF:
            group += Decimal("0.5")
        elif token in _ONE_AND_A_HALF:
            group += Decimal("1.5")
        elif token in _AND:
            continue
        else:
            group += _UNITS.get(token) or _TEENS.get(token) or _TENS[token]
    return total + group
