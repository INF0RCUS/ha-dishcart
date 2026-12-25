"""Persistence of Dishcart data in ``/config/.storage/dishcart``.

Uses Home Assistant's ``Store`` helper, which writes atomically and is part
of every backup. The stored format is versioned (``STORAGE_VERSION`` and
``STORAGE_MINOR_VERSION`` in ``const.py``).

How to change the format:

1. Raise ``STORAGE_MINOR_VERSION`` for a compatible change (new optional
   field) or ``STORAGE_VERSION`` for an incompatible one.
2. Add a function ``_migrate_<from>_to_<to>`` below and call it from
   ``migrate``.
3. Add ``tests/fixtures/storage_v<old>.json`` and a test that loads it.

Migrations must not lose data: unknown fields are kept (see ``models.py``).
"""

from __future__ import annotations

import copy
import logging
from pathlib import Path
import shutil
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    COUNT_UNIT_ID,
    DATA_DIR_NAME,
    DEFAULT_PORTIONS,
    SMALL_AMOUNT_UNIT_IDS,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_SAVE_DELAY,
    STORAGE_VERSION,
)
from .defaults import Defaults
from .models import DishcartData

_LOGGER = logging.getLogger(__name__)

type StoredData = dict[str, Any]


def migrate(old_major: int, old_minor: int, data: StoredData) -> StoredData:
    """Bring stored data of an older format up to the current one.

    Home Assistant calls this only when the stored version differs from the
    current one. Steps run in order, each from one version to the next.
    A data file written by a newer Dishcart with the same major version is
    returned unchanged: newer minor versions only add fields, and unknown
    fields are kept.
    """
    if old_major == 1 and old_minor < 2:
        data = _migrate_1_1_to_1_2(data)
    if old_major == 1 and old_minor < 3:
        data = _migrate_1_2_to_1_3(data)
    if old_major == 1 and old_minor < 4:
        data = _migrate_1_3_to_1_4(data)
    if old_major == 1 and old_minor < 5:
        data = _migrate_1_4_to_1_5(data)
    if old_major == 1 and old_minor < 6:
        data = _migrate_1_5_to_1_6(data)
    if old_major == 1 and old_minor < 7:
        data = _migrate_1_6_to_1_7(data)
    if old_major == 1 and old_minor < 8:
        data = _migrate_1_7_to_1_8(data)
    _LOGGER.debug(
        "Storage migrated from %s.%s to %s.%s",
        old_major,
        old_minor,
        STORAGE_VERSION,
        STORAGE_MINOR_VERSION,
    )
    return data


def _migrate_1_1_to_1_2(data: StoredData) -> StoredData:
    """Remember which to-do entity the Bring! mirror belongs to.

    Format 1.1 had no ``sync.bring.entity_id``. No list could be connected
    before 1.2, so the value is ``None`` and the first connection runs
    when a list is chosen.
    """
    data = copy.deepcopy(data)
    bring = data.setdefault("sync", {}).setdefault("bring", {})
    bring.setdefault("entity_id", None)
    return data


def _migrate_1_2_to_1_3(data: StoredData) -> StoredData:
    """Store plain counts as pieces.

    Up to 1.2 a number without a unit ("2") was stored without a unit and was
    not added to pieces ("1 pc + 2" stayed side by side). From 1.3 such a
    number means pieces, so stored amounts without a unit on items
    and in the item history get the piece unit. If the piece unit was removed
    from the unit list, they stay without a unit. Nothing else changes.
    """
    data = copy.deepcopy(data)
    if not any(unit.get("id") == COUNT_UNIT_ID for unit in data.get("units", [])):
        return data
    quantities: list[dict[str, Any]] = [
        item["quantity"] for item in data.get("items", []) if item.get("quantity")
    ]
    for entry in data.get("item_history", {}).values():
        quantities.extend(entry.get("quantities", []))
    for quantity in quantities:
        for part in quantity.get("parts", []):
            if "amount" in part and part.get("unit_id") is None:
                part["unit_id"] = COUNT_UNIT_ID
    return data


def _migrate_1_3_to_1_4(data: StoredData) -> StoredData:
    """Mark the shipped units tbsp, tsp and pinch as "small amount".

    Format 1.4 adds dishes. Units got the flag ``small_amount``;
    only the shipped small units get it, every other unit stays
    a normal unit. The new lists (dishes, dish categories, tags, purchase
    amounts) are optional fields: dishes and purchase amounts start empty,
    dish categories and tags are filled by ``DishcartStore.async_load``
    because the shipped names depend on the language.
    """
    data = copy.deepcopy(data)
    for unit in data.get("units", []):
        unit.setdefault("small_amount", unit.get("id") in SMALL_AMOUNT_UNIT_IDS)
    return data


def _migrate_1_4_to_1_5(data: StoredData) -> StoredData:
    """Give every dish base portions and an empty image.

    Format 1.5 adds portions and images. Dishes stored before have
    no portions; they get the default of 2. Nothing else changes.
    """
    data = copy.deepcopy(data)
    for dish in data.get("dishes", []):
        dish.setdefault("portions", DEFAULT_PORTIONS)
        dish.setdefault("image", None)
    return data


def _migrate_1_5_to_1_6(data: StoredData) -> StoredData:
    """Add the list of customer cards.

    Format 1.6 adds ``customer_cards``; there were none before, so the list
    starts empty. Nothing else changes.
    """
    data = copy.deepcopy(data)
    data.setdefault("customer_cards", [])
    return data


def _migrate_1_6_to_1_7(data: StoredData) -> StoredData:
    """Mark every stored ingredient as not optional.

    Format 1.7 adds the ingredient flag ``optional`` (bought only when
    wanted). Ingredients stored before were always selected, so they get
    ``False`` and behave as before. Nothing else changes.
    """
    data = copy.deepcopy(data)
    for dish in data.get("dishes", []):
        for ingredient in dish.get("ingredients", []):
            ingredient.setdefault("optional", False)
    return data


def _migrate_1_7_to_1_8(data: StoredData) -> StoredData:
    """Give every dish an empty list of preparation steps.

    Format 1.8 adds ``steps`` to dishes. Stored dishes have none; notes and
    recipe links stay as they are. Steps that a newer Dishcart wrote before
    going back to an older one are kept.
    """
    data = copy.deepcopy(data)
    for dish in data.get("dishes", []):
        dish.setdefault("steps", [])
    return data


class _DishcartStorage(Store[StoredData]):
    """``Store`` with Dishcart's migrations."""

    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: StoredData
    ) -> StoredData:
        """Run Dishcart's migrations (called by ``Store.async_load``)."""
        return migrate(old_major_version, old_minor_version, old_data)


def _create_storage(hass: HomeAssistant) -> _DishcartStorage:
    """Create the storage helper for Dishcart's data file."""
    return _DishcartStorage(
        hass,
        STORAGE_VERSION,
        STORAGE_KEY,
        minor_version=STORAGE_MINOR_VERSION,
    )


def _ensure_fallback_category(data: DishcartData, defaults: Defaults) -> None:
    """Make sure the "Other" category exists; every item needs a home.

    It cannot be removed in the UI, but a hand-edited file could lack it.
    """
    if any(category.is_fallback for category in data.store_categories):
        return
    fallback = next(cat for cat in defaults.categories if cat.is_fallback)
    _LOGGER.warning("Fallback store category was missing and has been restored")
    data.store_categories.append(copy.deepcopy(fallback))


def _seed_dish_labels(
    stored: StoredData, data: DishcartData, defaults: Defaults
) -> None:
    """Add the default dish categories and tags once, after updating from 0.1.

    Data written before format 1.4 has no ``dish_categories`` and ``tags`` keys.
    An empty list that is stored means the household removed everything and
    is kept as it is.
    """
    if "dish_categories" not in stored:
        data.dish_categories = copy.deepcopy(defaults.dish_categories)
    if "tags" not in stored:
        data.tags = copy.deepcopy(defaults.tags)


class DishcartStore:
    """Load and save all Dishcart data.

    ``data`` is the live data model. Code that changes it calls
    ``async_schedule_save`` afterwards; writes are bundled so that many quick
    changes cause one write (protects SD cards and SSDs).
    """

    def __init__(self, hass: HomeAssistant) -> None:
        """Prepare the store. Nothing is read before ``async_load``."""
        self._storage = _create_storage(hass)
        self._data: DishcartData | None = None

    @property
    def data(self) -> DishcartData:
        """Return the loaded data."""
        if self._data is None:
            raise RuntimeError("DishcartStore.data used before async_load")
        return self._data

    async def async_load(self, defaults: Defaults) -> DishcartData:
        """Load the stored data, or create it from the defaults on first setup.

        Raises ``homeassistant.exceptions.UnsupportedStorageVersionError``
        when the file was written by a newer, incompatible Dishcart.
        """
        stored = await self._storage.async_load()
        if stored is None:
            data = DishcartData(
                store_categories=copy.deepcopy(defaults.categories),
                units=copy.deepcopy(defaults.units),
                dish_categories=copy.deepcopy(defaults.dish_categories),
                tags=copy.deepcopy(defaults.tags),
            )
            self._data = data
            await self._storage.async_save(data.to_dict())
            return data
        data = DishcartData.from_dict(stored)
        _ensure_fallback_category(data, defaults)
        _seed_dish_labels(stored, data, defaults)
        self._data = data
        return data

    def async_schedule_save(self) -> None:
        """Save the data a moment later, together with other changes."""
        self._storage.async_delay_save(self._serialize, STORAGE_SAVE_DELAY)

    async def async_save_now(self) -> None:
        """Save the data immediately, for example before unloading."""
        await self._storage.async_save(self._serialize())

    def _serialize(self) -> StoredData:
        """Return the data in its stored form."""
        return self.data.to_dict()


def _remove_data_dir(path: Path) -> None:
    """Delete Dishcart's folder in the configuration directory. Blocking."""
    if path.exists():
        shutil.rmtree(path)


async def async_remove_all_data(hass: HomeAssistant) -> None:
    """Delete everything Dishcart stored: the data file and the image folder.

    Called when the user deletes the integration. Uninstalling the code via
    HACS or the Marketplace does not call this.
    """
    await _create_storage(hass).async_remove()
    data_dir = Path(hass.config.path(DATA_DIR_NAME))
    await hass.async_add_executor_job(_remove_data_dir, data_dir)
    _LOGGER.info("Removed all Dishcart data")
