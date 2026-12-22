"""Sensors that show the state of the Dishcart shopping list.

The only sensor counts the items that still have to be bought. It reads the
local Dishcart list, which is the leading copy, not a mirror such as Bring!.
It does not poll: the list tells it about every change.
"""

from __future__ import annotations

from homeassistant.components.sensor import (
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import DishcartConfigEntry
from .const import DOMAIN
from .shopping_list import ListChange, ShoppingList

# The sensor only reads data in memory, so updates never need to wait.
PARALLEL_UPDATES = 0

OPEN_ITEMS = SensorEntityDescription(
    key="open_items",
    translation_key="open_items",
    state_class=SensorStateClass.MEASUREMENT,
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: DishcartConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the Dishcart sensors for a loaded config entry."""
    async_add_entities(
        [OpenItemsSensor(entry, entry.runtime_data.shopping_list, OPEN_ITEMS)]
    )


class OpenItemsSensor(SensorEntity):
    """Number of items on the Dishcart list that are not checked off yet.

    Example: a list with "Milk" (open), "Bread" (open) and "Eggs" (done)
    gives the state 2.
    """

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(
        self,
        entry: DishcartConfigEntry,
        shopping_list: ShoppingList,
        description: SensorEntityDescription,
    ) -> None:
        """Create the sensor for one config entry."""
        self.entity_description = description
        self._shopping_list = shopping_list
        self._attr_unique_id = f"{entry.entry_id}_{description.key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            entry_type=DeviceEntryType.SERVICE,
        )
        self._attr_native_value = shopping_list.count_open()

    async def async_added_to_hass(self) -> None:
        """Follow the list from now on and stop when the entity is removed."""
        self.async_on_remove(self._shopping_list.async_add_listener(self._on_change))
        # The list may have changed between creating and adding the entity.
        self._attr_native_value = self._shopping_list.count_open()

    @callback
    def _on_change(self, _change: ListChange) -> None:
        """Write the new count, but only when it actually changed."""
        count = self._shopping_list.count_open()
        if count == self._attr_native_value:
            return
        self._attr_native_value = count
        self.async_write_ha_state()
