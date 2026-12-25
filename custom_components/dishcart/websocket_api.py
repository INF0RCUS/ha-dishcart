"""WebSocket commands used by the Dishcart card.

Every command has a schema (probatio, the voluptuous-compatible library
Home Assistant uses). Permissions:

* reading and changing the list, dishes and purchase amounts: every
  logged-in user,
* store categories, units, dish categories and tags: admins only.

Errors are sent with a stable ``code`` (see ``exceptions.py``); the card shows
a translated text for it. Command names and fields are a stable interface
: add new fields only as optional.
"""

from __future__ import annotations

from collections.abc import Callable
from decimal import Decimal, InvalidOperation
from functools import wraps
from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util
import probatio as vol

from .backup import ImportMode
from .barcodes import normalize_barcode
from .cards import CardInput
from .const import (
    DOMAIN,
    MAX_BARCODE_LENGTH,
    MAX_CARD_NUMBER_LENGTH,
    MAX_DISH_NOTE_LENGTH,
    MAX_EMOJI_LENGTH,
    MAX_IMAGE_REF_LENGTH,
    MAX_INGREDIENTS,
    MAX_ITEMS_PER_ADD,
    MAX_NAME_LENGTH,
    MAX_NOTE_LENGTH,
    MAX_PORTIONS,
    MAX_QUANTITY_LENGTH,
    MAX_RECIPE_TEXT_LENGTH,
    MAX_STEP_LENGTH,
    MAX_STEPS,
    MAX_TAGS_PER_DISH,
    MIN_PORTIONS,
)
from .dishes import DishInput, IngredientInput
from .exceptions import DishcartError
from .models import (
    CardColor,
    CardFormat,
    DishcartData,
    DishImage,
    DishImageKind,
    Quantity,
)
from .quantities import parse_quantity
from .recipe_text import read_recipe_text
from .shopping_list import ListChange, NewItem

if TYPE_CHECKING:
    from . import DishcartRuntimeData


ERR_NOT_LOADED = "not_loaded"

_NAME = vol.All(str, vol.Strip, vol.Length(min=1, max=MAX_NAME_LENGTH))
_OPTIONAL_TEXT_NOTE = vol.Any(None, vol.All(str, vol.Length(max=MAX_NOTE_LENGTH)))
_OPTIONAL_TEXT_QUANTITY = vol.Any(
    None, vol.All(str, vol.Length(max=MAX_QUANTITY_LENGTH))
)
_EMOJI = vol.All(str, vol.Length(max=MAX_EMOJI_LENGTH))
_BARCODE = vol.All(str, vol.Length(min=1, max=MAX_BARCODE_LENGTH))
_OPTIONAL_ID = vol.Any(None, str)
# Length is checked precisely by ``ingredients.clean_recipe_url``.
_OPTIONAL_URL = vol.Any(None, str)
_OPTIONAL_DISH_NOTE = vol.Any(None, vol.All(str, vol.Length(max=MAX_DISH_NOTE_LENGTH)))


def _decimal_text(value: Any) -> str:
    """Accept a number written as text ("1.5"), as Dishcart stores amounts."""
    if not isinstance(value, str):
        raise vol.Invalid("expected a number as text")
    try:
        finite = Decimal(value).is_finite()
    except InvalidOperation as err:
        raise vol.Invalid("expected a number as text") from err
    if not finite:
        raise vol.Invalid("expected a number as text")
    return value


# A quantity in its stored form, as the card received it in the suggestions.
_STORED_QUANTITY = vol.Schema(
    {
        vol.Required("parts"): [
            vol.Any(
                {vol.Required("text"): str},
                {
                    vol.Required("amount"): _decimal_text,
                    vol.Required("unit_id"): vol.Any(None, str),
                },
            )
        ]
    }
)
_INGREDIENT = vol.Schema(
    {
        vol.Required("name"): _NAME,
        vol.Optional("quantity"): _OPTIONAL_TEXT_QUANTITY,
        vol.Optional("category_id"): _OPTIONAL_ID,
        vol.Optional("ingredient_id"): _OPTIONAL_ID,
        vol.Optional("optional", default=False): bool,
    }
)
_PORTIONS = vol.All(int, vol.Range(min=MIN_PORTIONS, max=MAX_PORTIONS))
# The link itself is checked by ``ingredients.clean_image_url``.
_IMAGE = vol.Any(
    None,
    vol.Schema(
        {
            vol.Required("kind"): vol.In([kind.value for kind in DishImageKind]),
            vol.Required("ref"): vol.All(
                str, vol.Length(min=1, max=MAX_IMAGE_REF_LENGTH)
            ),
        }
    ),
)
# Fields of dishes/create and dishes/update.
_DISH_FIELDS: dict[str | vol.Marker, Any] = {
    vol.Required("name"): _NAME,
    vol.Optional("category_id"): _OPTIONAL_ID,
    vol.Optional("tag_ids", default=list): vol.All(
        [str], vol.Length(max=MAX_TAGS_PER_DISH)
    ),
    vol.Optional("ingredients", default=list): vol.All(
        [_INGREDIENT], vol.Length(max=MAX_INGREDIENTS)
    ),
    vol.Optional("recipe_url"): _OPTIONAL_URL,
    vol.Optional("note"): _OPTIONAL_DISH_NOTE,
    # Optional without default: an older card that does not send it keeps
    # the stored portions.
    vol.Optional("portions"): _PORTIONS,
    # Left out: the image stays; null: the image is removed.
    vol.Optional("image"): _IMAGE,
    # The preparation, one text per step. Left out: the steps stay.
    vol.Optional("steps"): vol.All(
        [vol.All(str, vol.Length(max=MAX_STEP_LENGTH))], vol.Length(max=MAX_STEPS)
    ),
}


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register all Dishcart WebSocket commands (once per Home Assistant)."""
    for command in (
        ws_subscribe_list,
        ws_item_add,
        ws_item_add_many,
        ws_item_update,
        ws_item_set_done,
        ws_item_remove,
        ws_item_clear_done,
        ws_list_undo,
        ws_item_suggestions,
        ws_item_forget_suggestion,
        ws_barcode_get,
        ws_config_get,
        ws_category_add,
        ws_category_update,
        ws_category_remove,
        ws_category_reorder,
        ws_unit_add,
        ws_unit_update,
        ws_unit_remove,
        ws_subscribe_dishes,
        ws_dish_create,
        ws_dish_update,
        ws_dish_duplicate,
        ws_dish_set_hidden,
        ws_dish_remove,
        ws_dish_add_to_list,
        ws_dish_undo_add_to_list,
        ws_dish_scale,
        ws_dish_read_text,
        ws_backup_export,
        ws_backup_preview,
        ws_backup_import,
        ws_dish_category_add,
        ws_dish_category_update,
        ws_dish_category_remove,
        ws_tag_add,
        ws_tag_update,
        ws_tag_remove,
        ws_purchase_amount_set,
        ws_purchase_amount_remove,
        ws_subscribe_cards,
        ws_card_create,
        ws_card_update,
        ws_card_remove,
    ):
        websocket_api.async_register_command(hass, command)


type _Handler = Callable[
    [
        HomeAssistant,
        websocket_api.ActiveConnection,
        dict[str, Any],
        DishcartRuntimeData,
    ],
    None,
]


def _with_runtime(handler: _Handler) -> websocket_api.const.WebSocketCommandHandler:
    """Give a command handler the loaded runtime data and report errors.

    Answers ``not_loaded`` when Dishcart is not set up, and sends the code of
    any ``DishcartError`` raised by the handler.
    """

    @callback
    @wraps(handler)
    def wrapper(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries:
            connection.send_error(msg["id"], ERR_NOT_LOADED, "Dishcart is not loaded")
            return
        runtime: DishcartRuntimeData = entries[0].runtime_data
        try:
            handler(hass, connection, msg, runtime)
        except DishcartError as err:
            connection.send_error(msg["id"], err.code, str(err))

    return wrapper


def _list_payload(data: DishcartData) -> dict[str, Any]:
    """Return what the card needs to show the list."""
    return {
        "items": [item.to_dict() for item in data.items],
        "categories": [category.to_dict() for category in data.store_categories],
        "units": [unit.to_dict() for unit in data.units],
    }


# --- List ------------------------------------------------------------------


@websocket_api.websocket_command({vol.Required("type"): "dishcart/list/subscribe"})
@_with_runtime
def ws_subscribe_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Send the list now and again after every change.

    Each event carries the whole list; lists are small and this keeps the
    card simple and always consistent.
    """
    shopping_list = runtime.shopping_list

    @callback
    def forward(_change: ListChange) -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], _list_payload(shopping_list.data))
        )

    connection.subscriptions[msg["id"]] = shopping_list.async_add_listener(forward)
    connection.send_result(msg["id"])
    connection.send_message(
        websocket_api.event_message(msg["id"], _list_payload(shopping_list.data))
    )


# --- Items -----------------------------------------------------------------


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/item/add",
        vol.Required("name"): _NAME,
        vol.Optional("quantity"): _OPTIONAL_TEXT_QUANTITY,
        vol.Optional("note"): _OPTIONAL_TEXT_NOTE,
        vol.Optional("category_id"): str,
        # Set when the item comes from a barcode scan: Dishcart then remembers
        # the barcode with the item's name and category.
        vol.Optional("barcode"): _BARCODE,
    }
)
@_with_runtime
def ws_item_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add an item; the answer says whether it was added, merged or reopened.

    With ``barcode``, the barcode is checked first, so an invalid number adds
    nothing.
    """
    barcode = normalize_barcode(msg["barcode"]) if "barcode" in msg else None
    result = runtime.shopping_list.async_add(
        msg["name"],
        quantity_text=msg.get("quantity"),
        note=msg.get("note"),
        category_id=msg.get("category_id"),
    )
    if barcode is not None:
        runtime.barcodes.async_remember(
            barcode, result.item.name, result.item.category_id
        )
    connection.send_result(
        msg["id"], {"outcome": result.outcome.value, "item": result.item.to_dict()}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/item/add_many",
        vol.Required("items"): vol.All(
            [
                {
                    vol.Required("name"): _NAME,
                    vol.Optional("quantity"): _OPTIONAL_TEXT_QUANTITY,
                }
            ],
            vol.Length(min=1, max=MAX_ITEMS_PER_ADD),
        ),
    }
)
@_with_runtime
def ws_item_add_many(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add several items at once; answers with one outcome per item, in order.

    One invalid item refuses the whole command, so the list never gets only
    a part of what was typed. All items are one change: open cards update
    once and Bring! gets one round.
    """
    shopping_list = runtime.shopping_list
    results = shopping_list.async_add_many(
        [
            NewItem(
                name=item["name"],
                quantity=parse_quantity(item.get("quantity"), shopping_list.units),
            )
            for item in msg["items"]
        ]
    )
    connection.send_result(
        msg["id"],
        {
            "results": [
                {"outcome": result.outcome.value, "item": result.item.to_dict()}
                for result in results
            ]
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/item/update",
        vol.Required("item_id"): str,
        vol.Optional("name"): _NAME,
        # null removes the quantity / note.
        vol.Optional("quantity"): _OPTIONAL_TEXT_QUANTITY,
        vol.Optional("note"): _OPTIONAL_TEXT_NOTE,
        vol.Optional("category_id"): str,
    }
)
@_with_runtime
def ws_item_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Change name, quantity, note or category of an item."""
    item = runtime.shopping_list.async_update(
        msg["item_id"],
        name=msg.get("name"),
        quantity_text=msg.get("quantity"),
        clear_quantity="quantity" in msg and msg["quantity"] is None,
        note=msg.get("note"),
        clear_note="note" in msg and msg["note"] is None,
        category_id=msg.get("category_id"),
    )
    connection.send_result(msg["id"], {"item": item.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/item/set_done",
        vol.Required("item_id"): str,
        vol.Required("done"): bool,
    }
)
@_with_runtime
def ws_item_set_done(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Check an item off or put it back on the list."""
    item = runtime.shopping_list.async_set_done(msg["item_id"], msg["done"])
    connection.send_result(msg["id"], {"item": item.to_dict()})


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/item/remove", vol.Required("item_id"): str}
)
@_with_runtime
def ws_item_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Delete an item; ``undo_id`` brings it back with ``dishcart/list/undo``."""
    undo_id = runtime.shopping_list.async_remove(msg["item_id"])
    connection.send_result(msg["id"], {"undo_id": undo_id})


@websocket_api.websocket_command({vol.Required("type"): "dishcart/item/clear_done"})
@_with_runtime
def ws_item_clear_done(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Delete all checked items; ``undo_id`` brings them back.

    ``undo_id`` is ``None`` when there was nothing to delete.
    """
    result = runtime.shopping_list.async_clear_done()
    connection.send_result(
        msg["id"], {"removed": result.removed, "undo_id": result.undo_id}
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/list/undo", vol.Required("undo_id"): str}
)
@_with_runtime
def ws_list_undo(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Bring deleted items back.

    Items whose name was added again since are left alone and counted as
    ``skipped``.
    """
    result = runtime.shopping_list.async_undo(msg["undo_id"])
    connection.send_result(
        msg["id"], {"reverted": result.reverted, "skipped": result.skipped}
    )


@websocket_api.websocket_command({vol.Required("type"): "dishcart/item/suggestions"})
@_with_runtime
def ws_item_suggestions(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Return remembered items with recent quantities and notes."""
    connection.send_result(
        msg["id"],
        {"items": [entry.to_dict() for entry in runtime.shopping_list.suggestions()]},
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/item/forget_suggestion",
        vol.Required("name"): _NAME,
        # At most one: that value is forgotten; none: the whole item.
        vol.Exclusive("quantity", "value"): _STORED_QUANTITY,
        vol.Exclusive("note", "value"): str,
    }
)
@_with_runtime
def ws_item_forget_suggestion(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Forget a remembered quantity, note or item; return the suggestions left.

    Everyone may do this, like adding items.
    """
    quantity = msg.get("quantity")
    runtime.shopping_list.async_forget_suggestion(
        msg["name"],
        quantity=Quantity.from_dict(quantity) if quantity is not None else None,
        note=msg.get("note"),
    )
    connection.send_result(
        msg["id"],
        {"items": [entry.to_dict() for entry in runtime.shopping_list.suggestions()]},
    )


# --- Barcodes and card settings ----------------------------------------------


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/barcode/get", vol.Required("code"): _BARCODE}
)
@_with_runtime
def ws_barcode_get(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Return the remembered name and category for a barcode, or ``null``.

    ``code`` in the answer is the normalised number (UPC-A becomes EAN-13).
    """
    code = normalize_barcode(msg["code"])
    remembered = runtime.barcodes.lookup(code)
    connection.send_result(
        msg["id"],
        {
            "code": code,
            "barcode": None
            if remembered is None
            else {"name": remembered.name, "category_id": remembered.category_id},
        },
    )


@websocket_api.websocket_command({vol.Required("type"): "dishcart/config/get"})
@_with_runtime
def ws_config_get(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Return the integration options the card needs."""
    connection.send_result(
        msg["id"],
        {
            "product_lookup": runtime.product_lookup,
            "default_portions": runtime.default_portions,
        },
    )


# --- Store categories (admins) ---------------------------------------------


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/categories/add",
        vol.Required("name"): _NAME,
        vol.Optional("emoji", default=""): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_category_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add a store category."""
    category = runtime.list_settings.async_add_category(msg["name"], msg["emoji"])
    connection.send_result(msg["id"], {"category": category.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/categories/update",
        vol.Required("category_id"): str,
        vol.Optional("name"): _NAME,
        vol.Optional("emoji"): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_category_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Rename a store category or change its emoji."""
    category = runtime.list_settings.async_update_category(
        msg["category_id"], name=msg.get("name"), emoji=msg.get("emoji")
    )
    connection.send_result(msg["id"], {"category": category.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/categories/remove",
        vol.Required("category_id"): str,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_category_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Remove a store category; its items move to "Other"."""
    moved = runtime.list_settings.async_remove_category(msg["category_id"])
    connection.send_result(msg["id"], {"moved_items": moved})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/categories/reorder",
        vol.Required("category_ids"): [str],
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_category_reorder(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Set the order of the store categories."""
    runtime.list_settings.async_reorder_categories(msg["category_ids"])
    connection.send_result(msg["id"])


# --- Units (admins) --------------------------------------------------------


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/units/add", vol.Required("name"): _NAME}
)
@websocket_api.require_admin
@_with_runtime
def ws_unit_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add a unit."""
    unit = runtime.list_settings.async_add_unit(msg["name"])
    connection.send_result(msg["id"], {"unit": unit.to_dict()})


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/units/remove", vol.Required("unit_id"): str}
)
@websocket_api.require_admin
@_with_runtime
def ws_unit_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Remove a unit; items that used it keep the amount as text."""
    changed = runtime.list_settings.async_remove_unit(msg["unit_id"])
    connection.send_result(msg["id"], {"changed_items": changed})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/units/update",
        vol.Required("unit_id"): str,
        vol.Required("small_amount"): bool,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_unit_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Mark a unit as "small amount" or not."""
    unit = runtime.list_settings.async_set_unit_small_amount(
        msg["unit_id"], msg["small_amount"]
    )
    connection.send_result(msg["id"], {"unit": unit.to_dict()})


# --- Dishes (all users) ----------------------------------------------------


def _dishes_payload(data: DishcartData) -> dict[str, Any]:
    """Return what the card needs to show the dishes."""
    return {
        "dishes": [dish.to_dict() for dish in data.dishes],
        "dish_categories": [label.to_dict() for label in data.dish_categories],
        "tags": [label.to_dict() for label in data.tags],
        "purchase_amounts": [
            amount.to_dict() for amount in data.purchase_amounts.values()
        ],
    }


def _dish_input(msg: dict[str, Any]) -> DishInput:
    """Read the dish fields of a create or update command."""
    return DishInput(
        name=msg["name"],
        category_id=msg.get("category_id"),
        tag_ids=msg["tag_ids"],
        ingredients=[
            IngredientInput(
                name=ingredient["name"],
                quantity=ingredient.get("quantity"),
                category_id=ingredient.get("category_id"),
                ingredient_id=ingredient.get("ingredient_id"),
                optional=ingredient["optional"],
            )
            for ingredient in msg["ingredients"]
        ],
        recipe_url=msg.get("recipe_url"),
        note=msg.get("note"),
        portions=msg.get("portions"),
        set_image="image" in msg,
        image=_dish_image(msg.get("image")),
        steps=msg.get("steps"),
    )


def _dish_image(image: dict[str, str] | None) -> DishImage | None:
    """Read the image field of a create or update command."""
    if image is None:
        return None
    return DishImage(kind=DishImageKind(image["kind"]), ref=image["ref"])


@websocket_api.websocket_command({vol.Required("type"): "dishcart/dishes/subscribe"})
@_with_runtime
def ws_subscribe_dishes(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Send dishes, dish categories, tags and purchase amounts on every change."""
    dish_book = runtime.dish_book

    @callback
    def forward() -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], _dishes_payload(dish_book.data))
        )

    connection.subscriptions[msg["id"]] = dish_book.async_add_listener(forward)
    connection.send_result(msg["id"])
    forward()


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/dishes/create", **_DISH_FIELDS}
)
@_with_runtime
def ws_dish_create(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Create a dish."""
    dish = runtime.dish_book.async_create(_dish_input(msg))
    connection.send_result(msg["id"], {"dish": dish.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/update",
        vol.Required("dish_id"): str,
        **_DISH_FIELDS,
    }
)
@_with_runtime
def ws_dish_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Replace the content of a dish (the editor always sends all fields)."""
    dish = runtime.dish_book.async_update(msg["dish_id"], _dish_input(msg))
    connection.send_result(msg["id"], {"dish": dish.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/duplicate",
        vol.Required("dish_id"): str,
        vol.Required("name"): _NAME,
    }
)
@_with_runtime
def ws_dish_duplicate(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Copy a dish under the name chosen by the card."""
    dish = runtime.dish_book.async_duplicate(msg["dish_id"], msg["name"])
    connection.send_result(msg["id"], {"dish": dish.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/set_hidden",
        vol.Required("dish_id"): str,
        vol.Required("hidden"): bool,
    }
)
@_with_runtime
def ws_dish_set_hidden(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Hide a dish or show it again."""
    runtime.dish_book.async_set_hidden(msg["dish_id"], msg["hidden"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/dishes/remove", vol.Required("dish_id"): str}
)
@_with_runtime
def ws_dish_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Delete a dish."""
    runtime.dish_book.async_remove(msg["dish_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/add_to_list",
        vol.Required("dish_id"): str,
        vol.Required("ingredient_ids"): vol.All([str], vol.Length(max=MAX_INGREDIENTS)),
        vol.Optional("portions"): _PORTIONS,
    }
)
@_with_runtime
def ws_dish_add_to_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Put the selected ingredients on the list; one result per ingredient.

    ``undo_id`` (added in 0.6.0, missing when nothing changed) takes the
    step back with ``dishcart/dishes/undo_add_to_list``.
    """
    added = runtime.dish_book.async_add_to_list(
        msg["dish_id"], msg["ingredient_ids"], portions=msg.get("portions")
    )
    response: dict[str, Any] = {
        "results": [
            {
                "ingredient_id": result.ingredient_id,
                "outcome": result.result.outcome.value,
                "item": result.result.item.to_dict(),
            }
            for result in added.ingredients
        ]
    }
    if added.undo_id is not None:
        response["undo_id"] = added.undo_id
    connection.send_result(msg["id"], response)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/undo_add_to_list",
        vol.Required("undo_id"): str,
    }
)
@_with_runtime
def ws_dish_undo_add_to_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Take back the ingredients a dish just put on the list.

    Items changed since are left alone and counted as ``skipped``.
    """
    result = runtime.shopping_list.async_undo(msg["undo_id"])
    connection.send_result(
        msg["id"], {"reverted": result.reverted, "skipped": result.skipped}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/scale",
        vol.Required("dish_id"): str,
        vol.Required("portions"): _PORTIONS,
    }
)
@_with_runtime
def ws_dish_scale(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Return the ingredient quantities of a dish for other portions."""
    scaled = runtime.dish_book.scaled_ingredients(msg["dish_id"], msg["portions"])
    connection.send_result(
        msg["id"],
        {
            "ingredients": [
                {
                    "id": ingredient.ingredient_id,
                    "quantity": ingredient.quantity.to_dict()
                    if ingredient.quantity
                    else None,
                }
                for ingredient in scaled
            ]
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dishes/read_text",
        vol.Required("text"): vol.All(str, vol.Length(max=MAX_RECIPE_TEXT_LENGTH)),
    }
)
@_with_runtime
def ws_dish_read_text(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Read a pasted list of ingredients for the dish editor.

    Nothing is saved: the editor shows the result as rows, and the user
    saves the dish.
    """
    recipe = read_recipe_text(msg["text"], runtime.dish_book.units)
    connection.send_result(
        msg["id"],
        {
            "ingredients": [
                {
                    "name": ingredient.name,
                    "quantity": ingredient.quantity.to_dict()
                    if ingredient.quantity
                    else None,
                    "optional": ingredient.optional,
                }
                for ingredient in recipe.ingredients
            ],
            "portions": recipe.portions,
            "skipped": list(recipe.skipped),
        },
    )


# --- Dish categories and tags (admins) -------------------------------------


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dish_categories/add",
        vol.Required("name"): _NAME,
        vol.Optional("emoji", default=""): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_dish_category_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add a dish category."""
    label = runtime.dish_settings.async_add_dish_category(msg["name"], msg["emoji"])
    connection.send_result(msg["id"], {"dish_category": label.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dish_categories/update",
        vol.Required("category_id"): str,
        vol.Optional("name"): _NAME,
        vol.Optional("emoji"): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_dish_category_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Rename a dish category or change its emoji."""
    label = runtime.dish_settings.async_update_dish_category(
        msg["category_id"], name=msg.get("name"), emoji=msg.get("emoji")
    )
    connection.send_result(msg["id"], {"dish_category": label.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/dish_categories/remove",
        vol.Required("category_id"): str,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_dish_category_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Remove a dish category; its dishes have no category afterwards."""
    changed = runtime.dish_settings.async_remove_dish_category(msg["category_id"])
    connection.send_result(msg["id"], {"changed_dishes": changed})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/tags/add",
        vol.Required("name"): _NAME,
        vol.Optional("emoji", default=""): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_tag_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add a tag."""
    label = runtime.dish_settings.async_add_tag(msg["name"], msg["emoji"])
    connection.send_result(msg["id"], {"tag": label.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/tags/update",
        vol.Required("tag_id"): str,
        vol.Optional("name"): _NAME,
        vol.Optional("emoji"): _EMOJI,
    }
)
@websocket_api.require_admin
@_with_runtime
def ws_tag_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Rename a tag or change its emoji."""
    label = runtime.dish_settings.async_update_tag(
        msg["tag_id"], name=msg.get("name"), emoji=msg.get("emoji")
    )
    connection.send_result(msg["id"], {"tag": label.to_dict()})


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/tags/remove", vol.Required("tag_id"): str}
)
@websocket_api.require_admin
@_with_runtime
def ws_tag_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Remove a tag from the list and from every dish."""
    changed = runtime.dish_settings.async_remove_tag(msg["tag_id"])
    connection.send_result(msg["id"], {"changed_dishes": changed})


# --- Purchase amounts (all users) ------------------------------------------


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/purchase_amounts/set",
        vol.Required("name"): _NAME,
        vol.Required("quantity"): vol.All(
            str, vol.Strip, vol.Length(min=1, max=MAX_QUANTITY_LENGTH)
        ),
    }
)
@_with_runtime
def ws_purchase_amount_set(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Store how much of an item is usually bought."""
    amount = runtime.dish_settings.async_set_purchase_amount(
        msg["name"], msg["quantity"]
    )
    connection.send_result(msg["id"], {"purchase_amount": amount.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/purchase_amounts/remove",
        vol.Required("name"): _NAME,
    }
)
@_with_runtime
def ws_purchase_amount_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Forget the purchase amount of an item."""
    runtime.dish_settings.async_remove_purchase_amount(msg["name"])
    connection.send_result(msg["id"])


# --- Backup (admins) ----------------------------------------------------------

_BACKUP_IMPORT_FIELDS: dict[str | vol.Marker, Any] = {
    # The content is checked by ``backup.read_backup``.
    vol.Required("backup"): dict,
    vol.Required("mode"): vol.In([mode.value for mode in ImportMode]),
}


@websocket_api.websocket_command({vol.Required("type"): "dishcart/backup/export"})
@websocket_api.require_admin
@_with_runtime
def ws_backup_export(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Return the backup document."""
    connection.send_result(
        msg["id"],
        {"backup": runtime.backup.export(runtime.version, dt_util.now())},
    )


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/backup/preview", **_BACKUP_IMPORT_FIELDS}
)
@websocket_api.require_admin
@_with_runtime
def ws_backup_preview(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Say what importing a backup would do; nothing changes."""
    plan = runtime.backup.preview(msg["backup"], ImportMode(msg["mode"]))
    connection.send_result(msg["id"], {"summary": plan.summary()})


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/backup/import", **_BACKUP_IMPORT_FIELDS}
)
@websocket_api.require_admin
@_with_runtime
def ws_backup_import(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Import a backup by adding or replacing."""
    plan = runtime.backup.async_import(msg["backup"], ImportMode(msg["mode"]))
    connection.send_result(msg["id"], {"summary": plan.summary()})


# --- Customer cards (everyone) ---------------------------------------------------

_CARD_FIELDS: dict[str | vol.Marker, Any] = {
    vol.Required("name"): _NAME,
    # The number is checked against the barcode type in ``cards.py``.
    vol.Required("number"): vol.All(str, vol.Length(max=MAX_CARD_NUMBER_LENGTH * 2)),
    vol.Required("format"): vol.In([card_format.value for card_format in CardFormat]),
    vol.Optional("color", default=CardColor.BLUE.value): vol.In(
        [color.value for color in CardColor]
    ),
    vol.Optional("emoji", default=""): _EMOJI,
    vol.Optional("note"): _OPTIONAL_TEXT_NOTE,
}


def _card_input(msg: dict[str, Any]) -> CardInput:
    """Turn the fields of a card command into ``CardInput``."""
    return CardInput(
        name=msg["name"],
        number=msg["number"],
        format=CardFormat(msg["format"]),
        color=CardColor(msg["color"]),
        emoji=msg["emoji"],
        note=msg.get("note"),
    )


@websocket_api.websocket_command({vol.Required("type"): "dishcart/cards/subscribe"})
@_with_runtime
def ws_subscribe_cards(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Send all customer cards, sorted by name, now and on every change."""
    cards = runtime.cards

    @callback
    def forward() -> None:
        connection.send_message(
            websocket_api.event_message(
                msg["id"], {"cards": [card.to_dict() for card in cards.sorted_cards()]}
            )
        )

    connection.subscriptions[msg["id"]] = cards.async_add_listener(forward)
    connection.send_result(msg["id"])
    forward()


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/cards/create", **_CARD_FIELDS}
)
@_with_runtime
def ws_card_create(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Add a customer card."""
    card = runtime.cards.async_create(_card_input(msg))
    connection.send_result(msg["id"], {"card": card.to_dict()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "dishcart/cards/update",
        vol.Required("card_id"): str,
        **_CARD_FIELDS,
    }
)
@_with_runtime
def ws_card_update(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Change a customer card."""
    card = runtime.cards.async_update(msg["card_id"], _card_input(msg))
    connection.send_result(msg["id"], {"card": card.to_dict()})


@websocket_api.websocket_command(
    {vol.Required("type"): "dishcart/cards/remove", vol.Required("card_id"): str}
)
@_with_runtime
def ws_card_remove(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    runtime: DishcartRuntimeData,
) -> None:
    """Remove a customer card."""
    runtime.cards.async_remove(msg["card_id"])
    connection.send_result(msg["id"])
