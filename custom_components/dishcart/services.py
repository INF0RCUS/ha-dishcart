"""Actions (services) of Dishcart for automations and scripts.

``dishcart.add_dish_to_list`` puts the ingredients of a dish on the shopping
list, like "Add to list" in the dish view:

* ``dish``: the dish ID or name (case and spaces ignored). Two dishes with
  the same name are an error, so an automation never adds the wrong one.
* ``portions``: optional; amounts are scaled like in the dish view.
* ``include_small_amounts``: small amounts (e.g. 1 tbsp) are left out unless
  this is true; then they use the usual purchase amount.
* ``include_optional``: ingredients marked "as needed" are left out unless
  this is true.

With ``response_variable`` the action returns what happened per item.

``dishcart.get_list`` returns the open items, as data and as a text that can
be sent as a message. It changes nothing.
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any, Final

from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.util.json import JsonValueType
import probatio as vol

from .const import DOMAIN, MAX_NAME_LENGTH, MAX_PORTIONS, MIN_PORTIONS
from .defaults import pick_language
from .exceptions import DishcartError, NotLoadedError
from .list_text import open_items_by_category, write_list
from .quantities import format_quantity

if TYPE_CHECKING:
    from . import DishcartRuntimeData

SERVICE_ADD_DISH_TO_LIST: Final = "add_dish_to_list"
SERVICE_GET_LIST: Final = "get_list"
ATTR_DISH: Final = "dish"
ATTR_PORTIONS: Final = "portions"
ATTR_INCLUDE_SMALL_AMOUNTS: Final = "include_small_amounts"
ATTR_INCLUDE_OPTIONAL: Final = "include_optional"

ADD_DISH_TO_LIST_SCHEMA: Final = vol.Schema(
    {
        vol.Required(ATTR_DISH): vol.All(
            cv.string, vol.Strip, vol.Length(min=1, max=MAX_NAME_LENGTH)
        ),
        vol.Optional(ATTR_PORTIONS): vol.All(
            vol.Coerce(int), vol.Range(min=MIN_PORTIONS, max=MAX_PORTIONS)
        ),
        vol.Optional(ATTR_INCLUDE_SMALL_AMOUNTS, default=False): cv.boolean,
        vol.Optional(ATTR_INCLUDE_OPTIONAL, default=False): cv.boolean,
    }
)

GET_LIST_SCHEMA: Final = vol.Schema({})


def _runtime(hass: HomeAssistant) -> DishcartRuntimeData:
    """Return the runtime data of the loaded entry or raise ``NotLoadedError``."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise NotLoadedError
    runtime: DishcartRuntimeData = entries[0].runtime_data
    return runtime


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register Dishcart's actions (once, in ``async_setup``)."""

    @callback
    def async_add_dish_to_list(call: ServiceCall) -> ServiceResponse:
        """Put the ingredients of a dish on the shopping list."""
        try:
            return _add_dish_to_list(_runtime(hass), call.data)
        except DishcartError as err:
            # All expected errors come from the input (unknown dish, ...).
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key=err.code
            ) from err

    hass.services.async_register(
        DOMAIN,
        SERVICE_ADD_DISH_TO_LIST,
        async_add_dish_to_list,
        schema=ADD_DISH_TO_LIST_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )

    @callback
    def async_get_list(_call: ServiceCall) -> ServiceResponse:
        """Return the open items of the shopping list."""
        try:
            runtime = _runtime(hass)
        except NotLoadedError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key=err.code
            ) from err
        return _get_list(runtime, pick_language(hass.config.language))

    hass.services.async_register(
        DOMAIN,
        SERVICE_GET_LIST,
        async_get_list,
        schema=GET_LIST_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )


def _add_dish_to_list(
    runtime: DishcartRuntimeData, data: dict[str, Any]
) -> ServiceResponse:
    """Add the dish's default selection and return what happened."""
    book = runtime.dish_book
    dish = book.find_dish(data[ATTR_DISH])
    portions: int = data.get(ATTR_PORTIONS, dish.portions)
    ingredient_ids = book.default_ingredient_ids(
        dish,
        include_small_amounts=data[ATTR_INCLUDE_SMALL_AMOUNTS],
        include_optional=data[ATTR_INCLUDE_OPTIONAL],
    )
    added = book.async_add_to_list(dish.id, ingredient_ids, portions)
    return {
        "dish_id": dish.id,
        "dish": dish.name,
        "portions": portions,
        "items": [
            {"name": entry.result.item.name, "outcome": entry.result.outcome.value}
            for entry in added.ingredients
        ],
    }


def _get_list(runtime: DishcartRuntimeData, language: str) -> ServiceResponse:
    """Return the open items in the order of the shop.

    The list is called ``open_items`` and not ``items``, because templates
    read ``answer.items`` as the method of the same name.
    """
    shopping_list = runtime.shopping_list
    units = shopping_list.units
    blocks = open_items_by_category(
        shopping_list.items_in_store_order(), shopping_list.data.store_categories
    )
    open_items: list[JsonValueType] = [
        {
            "name": item.name,
            "quantity": format_quantity(item.quantity, units, language) or None,
            "note": item.note,
            "category": block.category.name,
        }
        for block in blocks
        for item in block.items
    ]
    return {
        "count": len(open_items),
        "text": write_list(blocks, units, language),
        "open_items": open_items,
    }
