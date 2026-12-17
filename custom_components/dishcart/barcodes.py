"""Remembered barcodes: what the household calls a scanned product.

After a scan the card shows a name and a category, taken from this memory,
from OpenFoodFacts (asked by the card, never by the integration) or typed by
the user. When the item is added, Dishcart remembers barcode → name and
category, so the next scan of the same product needs no lookup and shows the
household's own name ("Oat drink" instead of "Oatly Barista Edition").

Barcodes are stored by their normalised number (``normalize_barcode``), so a
product scanned as UPC-A on one phone and as EAN-13 on another is the same
entry.
"""

from __future__ import annotations

from homeassistant.core import callback

from .exceptions import CategoryNotFoundError, InvalidBarcodeError
from .models import RememberedBarcode
from .store import DishcartStore

# Lengths of the barcode numbers Dishcart accepts: EAN-8, UPC-A, EAN-13.
# UPC-E codes are expanded to UPC-A by the card before they are sent.
EAN_8_LENGTH = 8
UPC_A_LENGTH = 12
EAN_13_LENGTH = 13


def gtin_check_digit(digits: str) -> int:
    """Return the check digit for the digits of a GTIN without its check digit.

    Counted from the right, digits are weighted 3, 1, 3, 1, ... (GS1 standard).

    Example: ``gtin_check_digit("400638133393")`` is ``1``, so the full
    EAN-13 is ``4006381333931``.
    """
    total = sum(
        int(digit) * (3 if position % 2 == 0 else 1)
        for position, digit in enumerate(reversed(digits))
    )
    return (10 - total % 10) % 10


def normalize_barcode(code: str) -> str:
    """Return the stored form of a barcode or raise ``InvalidBarcodeError``.

    Accepts EAN-8, UPC-A and EAN-13 numbers with a correct check digit.
    UPC-A gets a leading zero, which makes it the EAN-13 of the same product.

    Example: ``normalize_barcode(" 036000291452 ")`` is ``"0036000291452"``.
    """
    code = code.strip()
    if not code.isascii() or not code.isdigit():
        raise InvalidBarcodeError
    if len(code) not in (EAN_8_LENGTH, UPC_A_LENGTH, EAN_13_LENGTH):
        raise InvalidBarcodeError
    if gtin_check_digit(code[:-1]) != int(code[-1]):
        raise InvalidBarcodeError
    if len(code) == UPC_A_LENGTH:
        return "0" + code
    return code


class BarcodeMemory:
    """Look up and remember barcodes for all users and devices."""

    def __init__(self, store: DishcartStore) -> None:
        """Work on the loaded data of ``store``."""
        self._store = store

    def lookup(self, code: str) -> RememberedBarcode | None:
        """Return what was remembered for a barcode, if anything.

        Raises ``InvalidBarcodeError`` for a number that is no valid barcode.
        """
        return self._store.data.barcodes.get(normalize_barcode(code))

    @callback
    def async_remember(self, code: str, name: str, category_id: str) -> None:
        """Remember name and store category for a barcode (replaces older values).

        Raises ``InvalidBarcodeError`` or ``CategoryNotFoundError``.
        """
        key = normalize_barcode(code)
        data = self._store.data
        if all(category.id != category_id for category in data.store_categories):
            raise CategoryNotFoundError
        existing = data.barcodes.get(key)
        if existing is None:
            data.barcodes[key] = RememberedBarcode(name=name, category_id=category_id)
        else:
            # Keep fields written by a newer version.
            existing.name = name
            existing.category_id = category_id
        self._store.async_schedule_save()
