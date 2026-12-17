"""Errors raised by Dishcart's workflows.

Each error has a ``code`` that the WebSocket API sends to the card, which
shows a translated text for it, and a ``translation_key`` for messages shown
by Home Assistant itself.
"""

from __future__ import annotations

from typing import ClassVar

from homeassistant.exceptions import HomeAssistantError

from .const import DOMAIN


class DishcartError(HomeAssistantError):
    """Base class of all expected Dishcart errors."""

    code: ClassVar[str] = "unknown_error"

    def __init__(self) -> None:
        """Create the error; its message comes from the translations."""
        super().__init__(translation_domain=DOMAIN, translation_key=self.code)


class ItemNotFoundError(DishcartError):
    """The item does not exist (any more), for example deleted on another phone."""

    code = "item_not_found"


class ItemNameExistsError(DishcartError):
    """Renaming would create a second item with the same name."""

    code = "item_name_exists"


class CategoryNotFoundError(DishcartError):
    """The store category does not exist."""

    code = "category_not_found"


class FallbackCategoryError(DishcartError):
    """The "Other" category cannot be removed."""

    code = "fallback_category"


class InvalidCategoryOrderError(DishcartError):
    """A new category order must list every category exactly once."""

    code = "invalid_category_order"


class UnitNotFoundError(DishcartError):
    """The unit does not exist."""

    code = "unit_not_found"


class UnitNameExistsError(DishcartError):
    """A unit with this name already exists."""

    code = "unit_name_exists"


class InvalidBarcodeError(DishcartError):
    """The barcode is not a valid EAN-8, EAN-13 or UPC-A number."""

    code = "invalid_barcode"


class DishNotFoundError(DishcartError):
    """The dish does not exist (any more), for example deleted on another phone."""

    code = "dish_not_found"


class UnknownDishError(DishcartError):
    """No dish has the ID or name given in an automation."""

    code = "unknown_dish"


class DishNameAmbiguousError(DishcartError):
    """Several dishes have the name given in an automation; use the dish ID."""

    code = "dish_name_ambiguous"


class IngredientNotFoundError(DishcartError):
    """The ingredient is not part of the dish (any more)."""

    code = "ingredient_not_found"


class DishCategoryNotFoundError(DishcartError):
    """The dish category does not exist."""

    code = "dish_category_not_found"


class TagNotFoundError(DishcartError):
    """The tag does not exist."""

    code = "tag_not_found"


class InvalidRecipeUrlError(DishcartError):
    """A recipe link must start with http:// or https://."""

    code = "invalid_recipe_url"


class InvalidPurchaseAmountError(DishcartError):
    """A purchase amount must be a number, optionally with a known unit."""

    code = "invalid_purchase_amount"


class PurchaseAmountNotFoundError(DishcartError):
    """There is no purchase amount for this item."""

    code = "purchase_amount_not_found"


class SuggestionNotFoundError(DishcartError):
    """The remembered item, quantity or note is not (or no longer) there."""

    code = "suggestion_not_found"


class UndoNotAvailableError(DishcartError):
    """The added items can no longer be taken back.

    Undo records are kept in memory for the last few batches only; they are
    gone after a restart and after being used once.
    """

    code = "undo_not_available"


class InvalidImageUrlError(DishcartError):
    """An image link must start with http:// or https://."""

    code = "invalid_image_url"


class ImageNotFoundError(DishcartError):
    """The uploaded image does not exist (any more)."""

    code = "image_not_found"


class InvalidImageError(DishcartError):
    """The uploaded file is not a JPEG, PNG or WebP image."""

    code = "invalid_image"


class ImageTooLargeError(DishcartError):
    """The uploaded image is larger than allowed."""

    code = "image_too_large"


class InvalidBackupError(DishcartError):
    """The file is not a complete, valid Dishcart backup."""

    code = "invalid_backup"


class BackupTooNewError(DishcartError):
    """The backup was written by a newer Dishcart that this one cannot read."""

    code = "backup_too_new"


class NotLoadedError(DishcartError):
    """Dishcart is not set up or not loaded (for actions)."""

    code = "not_loaded"


class CardNotFoundError(DishcartError):
    """The customer card does not exist (any more)."""

    code = "card_not_found"


class InvalidCardNumberError(DishcartError):
    """The number does not fit the barcode type of the card."""

    code = "invalid_card_number"
