"""Customer cards: the household's loyalty cards, shown as a barcode.

Every user may add, change and remove cards; they belong to the
whole household. Every change goes through
``CustomerCards``, which changes the data model, schedules a save and tells
all listeners (the WebSocket API pushes the cards to open cards).

The number must fit the barcode type, so the card
can always draw what is stored:

* EAN-13, EAN-8, UPC-A: digits only, with a correct check digit.
* ITF: digits only, an even number of them.
* Code 39: digits, upper-case letters and ``-.$/+%`` and space.
* Code 128: printable ASCII characters.
* QR code, Data Matrix, PDF417, Aztec: any text without control characters.

Spaces in numeric types are removed, so "4 006381 333931" is accepted.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, replace
import string
import uuid

from homeassistant.core import CALLBACK_TYPE, callback
from homeassistant.util import dt as dt_util

from .barcodes import gtin_check_digit
from .const import MAX_CARD_NUMBER_LENGTH
from .exceptions import CardNotFoundError, InvalidCardNumberError
from .models import CardColor, CardFormat, CustomerCard, DishcartData
from .store import DishcartStore

# Length of the number for the types with a fixed length.
_GTIN_LENGTHS: dict[CardFormat, int] = {
    CardFormat.EAN13: 13,
    CardFormat.EAN8: 8,
    CardFormat.UPCA: 12,
}
_NUMERIC_FORMATS = frozenset({*_GTIN_LENGTHS, CardFormat.ITF})
_CODE39_CHARACTERS = frozenset(string.digits + string.ascii_uppercase + "-.$/+% ")
# Code 128 can hold ASCII; only the printable part makes sense on a card.
_CODE128_CHARACTERS = frozenset(chr(code) for code in range(32, 127))


def clean_card_number(number: str, card_format: CardFormat) -> str:
    """Return the number as stored, or raise ``InvalidCardNumberError``.

    Examples::

        clean_card_number(" 4006381333931 ", EAN13) -> "4006381333931"
        clean_card_number("4 006381 333931", EAN13) -> "4006381333931"
        clean_card_number("4006381333932", EAN13)   -> error (check digit)
        clean_card_number("abc-1", CODE39)          -> "ABC-1"
    """
    number = number.strip()
    if card_format in _NUMERIC_FORMATS:
        number = "".join(number.split())
    elif card_format is CardFormat.CODE39:
        number = number.upper()
    if not number or len(number) > MAX_CARD_NUMBER_LENGTH:
        raise InvalidCardNumberError
    if not _fits_format(number, card_format):
        raise InvalidCardNumberError
    return number


def _fits_format(number: str, card_format: CardFormat) -> bool:
    """Return whether the barcode type can hold ``number``."""
    if card_format in _NUMERIC_FORMATS:
        if not (number.isascii() and number.isdigit()):
            return False
        if card_format is CardFormat.ITF:
            return len(number) % 2 == 0
        return len(number) == _GTIN_LENGTHS[card_format] and gtin_check_digit(
            number[:-1]
        ) == int(number[-1])
    if card_format is CardFormat.CODE39:
        return set(number) <= _CODE39_CHARACTERS
    if card_format is CardFormat.CODE128:
        return set(number) <= _CODE128_CHARACTERS
    # Two-dimensional codes hold any text; control characters are refused.
    return number.isprintable()


@dataclass(frozen=True, slots=True)
class CardInput:
    """The content of a card as entered in the card editor."""

    name: str
    number: str
    format: CardFormat
    color: CardColor = CardColor.BLUE
    emoji: str = ""
    note: str | None = None


type CardListener = Callable[[], None]


class CustomerCards:
    """Add, change and remove the household's customer cards."""

    def __init__(self, store: DishcartStore) -> None:
        """Work on the data of ``store``."""
        self._store = store
        self._listeners: list[CardListener] = []

    @property
    def data(self) -> DishcartData:
        """Return the data model (read only for callers)."""
        return self._store.data

    def sorted_cards(self) -> list[CustomerCard]:
        """Return the cards sorted by name."""
        return sorted(
            self.data.customer_cards, key=lambda card: (card.name.casefold(), card.id)
        )

    @callback
    def async_add_listener(self, listener: CardListener) -> CALLBACK_TYPE:
        """Call ``listener`` after every change. Returns a function to stop."""
        self._listeners.append(listener)

        @callback
        def remove_listener() -> None:
            self._listeners.remove(listener)

        return remove_listener

    @callback
    def async_notify(self) -> None:
        """Save and tell all listeners that the cards changed.

        Also used by ``backup.py`` after an import.
        """
        self._store.async_schedule_save()
        for listener in list(self._listeners):
            listener()

    @callback
    def async_create(self, card_input: CardInput) -> CustomerCard:
        """Add a card and return it."""
        checked = _checked(card_input)
        now = dt_util.utcnow()
        card = CustomerCard(
            id=uuid.uuid4().hex,
            name=checked.name,
            number=checked.number,
            format=checked.format,
            color=checked.color,
            emoji=checked.emoji,
            note=checked.note,
            created_at=now,
            updated_at=now,
        )
        self.data.customer_cards.append(card)
        self.async_notify()
        return card

    @callback
    def async_update(self, card_id: str, card_input: CardInput) -> CustomerCard:
        """Replace the content of a card and return it."""
        card = self._get(card_id)
        checked = _checked(card_input)
        card.name = checked.name
        card.number = checked.number
        card.format = checked.format
        card.color = checked.color
        card.emoji = checked.emoji
        card.note = checked.note
        card.updated_at = dt_util.utcnow()
        self.async_notify()
        return card

    @callback
    def async_remove(self, card_id: str) -> None:
        """Remove a card."""
        self.data.customer_cards.remove(self._get(card_id))
        self.async_notify()

    def _get(self, card_id: str) -> CustomerCard:
        """Return the card with this ID or raise ``CardNotFoundError``."""
        for card in self.data.customer_cards:
            if card.id == card_id:
                return card
        raise CardNotFoundError


def _checked(card_input: CardInput) -> CardInput:
    """Return the input with trimmed texts and the stored form of the number."""
    note = card_input.note.strip() if card_input.note else ""
    return replace(
        card_input,
        name=card_input.name.strip(),
        number=clean_card_number(card_input.number, card_input.format),
        note=note or None,
    )
