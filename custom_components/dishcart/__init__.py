"""The Dishcart integration.

Dishcart keeps a categorised shopping list and a collection of dishes inside
Home Assistant and mirrors the list to other to-do lists such as Bring!.
Each part has its own module; this module only wires them together.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryError, UnsupportedStorageVersionError
from homeassistant.helpers import config_validation as cv, issue_registry as ir
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from . import http_api, websocket_api
from .backup import BackupManager
from .barcodes import BarcodeMemory
from .bring_sync import ISSUE_ENTITY_MISSING, BringSync, FirstSyncMode
from .cards import CustomerCards
from .const import (
    CLEANUP_INTERVAL_HOURS,
    CONF_ALEXA_ENTITY,
    CONF_BRING_ENTITY,
    CONF_BRING_FIRST_SYNC,
    CONF_BRING_SYNC_ENABLED,
    CONF_DEFAULT_PORTIONS,
    CONF_KEEP_DONE_DAYS,
    CONF_MERGE_QUANTITIES,
    CONF_PRODUCT_LOOKUP,
    CONF_SHOW_IN_SIDEBAR,
    DEFAULT_BRING_SYNC_ENABLED,
    DEFAULT_KEEP_DONE_DAYS,
    DEFAULT_MERGE_QUANTITIES,
    DEFAULT_PORTIONS,
    DEFAULT_PRODUCT_LOOKUP,
    DEFAULT_SHOW_IN_SIDEBAR,
    DOMAIN,
)
from .defaults import Defaults, async_load_defaults, pick_language
from .dish_settings import DishSettings
from .dishes import DishBook
from .frontend import (
    async_register_card,
    async_register_panel,
    async_unregister_panel,
)
from .images import ImageStore
from .inbox import ISSUE_ENTITY_MISSING as ISSUE_ALEXA_MISSING, AlexaInbox
from .list_settings import ListSettings
from .services import async_setup_services
from .shopping_list import ListOptions, ShoppingList
from .store import DishcartStore, async_remove_all_data

# Dishcart is set up in the UI only (config flow).
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Entity platforms; the sensor counts the open items on the list.
PLATFORMS: list[Platform] = [Platform.SENSOR]


@dataclass
class DishcartRuntimeData:
    """Objects that live as long as the config entry is loaded."""

    store: DishcartStore
    defaults: Defaults
    shopping_list: ShoppingList
    list_settings: ListSettings
    dish_book: DishBook
    dish_settings: DishSettings
    images: ImageStore
    backup: BackupManager
    cards: CustomerCards
    barcodes: BarcodeMemory
    # Whether the card may ask OpenFoodFacts for product names.
    # Read once per setup; changing the option reloads the entry.
    product_lookup: bool
    # Base portions for new dishes; changing it reloads the entry.
    default_portions: int
    # Dishcart's version, written into backups.
    version: str
    # ``None`` while no Bring! list is chosen in the options.
    bring_sync: BringSync | None = None
    # ``None`` while no Alexa list is chosen in the options.
    alexa_inbox: AlexaInbox | None = None


type DishcartConfigEntry = ConfigEntry[DishcartRuntimeData]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the WebSocket commands, actions and the card once.

    They find the loaded config entry at the time they are used, so the
    actions exist even while Dishcart is not loaded (quality scale rule
    ``action-setup``).
    """
    websocket_api.async_register(hass)
    async_setup_services(hass)
    http_api.async_register(hass)
    await async_register_card(hass)
    return True


def list_options(entry: DishcartConfigEntry) -> ListOptions:
    """Read the list options of an entry, with defaults for missing values."""
    return ListOptions(
        merge_quantities=entry.options.get(
            CONF_MERGE_QUANTITIES, DEFAULT_MERGE_QUANTITIES
        ),
        keep_done_days=int(
            entry.options.get(CONF_KEEP_DONE_DAYS, DEFAULT_KEEP_DONE_DAYS)
        ),
    )


async def async_setup_entry(hass: HomeAssistant, entry: DishcartConfigEntry) -> bool:
    """Set up Dishcart from a config entry."""
    defaults = await async_load_defaults(hass)
    store = DishcartStore(hass)
    try:
        await store.async_load(defaults)
    except UnsupportedStorageVersionError as err:
        # Written by a newer Dishcart. Retrying would not help, and the file
        # must not be touched, so setup stops with a clear message.
        raise ConfigEntryError(
            translation_domain=DOMAIN, translation_key="storage_too_new"
        ) from err

    shopping_list = ShoppingList(
        store,
        defaults.catalogue,
        defaults.word_forms,
        options=lambda: list_options(entry),
    )
    default_portions = int(entry.options.get(CONF_DEFAULT_PORTIONS, DEFAULT_PORTIONS))
    images = ImageStore(hass)
    await images.async_load()
    dish_book = DishBook(
        store, shopping_list, images, default_portions=default_portions
    )
    # Amounts saved as text that Dishcart reads now ("eine Prise" -> 1 pinch).
    dish_book.async_reread_free_text_quantities()
    # Uploads of dishes that were never saved, or left over after a restore.
    await images.async_remove_unused(dish_book.used_image_ids())
    list_settings = ListSettings(
        shopping_list, dish_book, language=pick_language(hass.config.language)
    )
    cards = CustomerCards(store)
    integration = await async_get_integration(hass, DOMAIN)
    entry.runtime_data = DishcartRuntimeData(
        store=store,
        defaults=defaults,
        shopping_list=shopping_list,
        list_settings=list_settings,
        dish_book=dish_book,
        dish_settings=DishSettings(dish_book),
        images=images,
        backup=BackupManager(shopping_list, list_settings, dish_book, images, cards),
        cards=cards,
        barcodes=BarcodeMemory(store),
        product_lookup=entry.options.get(CONF_PRODUCT_LOOKUP, DEFAULT_PRODUCT_LOOKUP),
        default_portions=default_portions,
        version=str(integration.version),
    )

    if entry.options.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR):
        await async_register_panel(hass)
        entry.async_on_unload(lambda: async_unregister_panel(hass))

    entry.runtime_data.bring_sync = _setup_bring_sync(hass, entry)
    entry.runtime_data.alexa_inbox = _setup_alexa_inbox(hass, entry)

    @callback
    def remove_old_done_items(_now: datetime | None = None) -> None:
        shopping_list.async_remove_old_done()

    remove_old_done_items()
    entry.async_on_unload(
        async_track_time_interval(
            hass, remove_old_done_items, timedelta(hours=CLEANUP_INTERVAL_HOURS)
        )
    )
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


def _setup_bring_sync(
    hass: HomeAssistant, entry: DishcartConfigEntry
) -> BringSync | None:
    """Start the Bring! mirror for the list chosen in the options, if any.

    Without a chosen list, a previous connection is forgotten, so choosing a
    list again starts with the first connection.
    """
    runtime = entry.runtime_data
    entity_id: str | None = entry.options.get(CONF_BRING_ENTITY)
    if not entity_id:
        ir.async_delete_issue(hass, DOMAIN, ISSUE_ENTITY_MISSING)
        bring_state = runtime.store.data.sync.bring
        if bring_state.entity_id is not None:
            bring_state.entity_id = None
            bring_state.last_snapshot.clear()
            bring_state.outbox.clear()
            runtime.store.async_schedule_save()
        return None

    bring_sync = BringSync(
        hass,
        entry,
        runtime.store,
        runtime.shopping_list,
        entity_id=entity_id,
        first_sync_mode=FirstSyncMode(
            entry.options.get(CONF_BRING_FIRST_SYNC, FirstSyncMode.MERGE)
        ),
        language=pick_language(hass.config.language),
        paused=not entry.options.get(
            CONF_BRING_SYNC_ENABLED, DEFAULT_BRING_SYNC_ENABLED
        ),
    )
    bring_sync.async_start()
    entry.async_on_unload(bring_sync.async_stop)
    return bring_sync


def _setup_alexa_inbox(
    hass: HomeAssistant, entry: DishcartConfigEntry
) -> AlexaInbox | None:
    """Start taking over items from the Alexa list chosen in the options, if any."""
    runtime = entry.runtime_data
    entity_id: str | None = entry.options.get(CONF_ALEXA_ENTITY)
    if not entity_id:
        ir.async_delete_issue(hass, DOMAIN, ISSUE_ALEXA_MISSING)
        return None
    inbox = AlexaInbox(
        hass, entry, runtime.store, runtime.shopping_list, entity_id=entity_id
    )
    inbox.async_start()
    entry.async_on_unload(inbox.async_stop)
    return inbox


async def async_unload_entry(hass: HomeAssistant, entry: DishcartConfigEntry) -> bool:
    """Unload a config entry and release everything it set up."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    await entry.runtime_data.store.async_save_now()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: DishcartConfigEntry) -> None:
    """Delete all stored data when the user deletes the integration."""
    await async_remove_all_data(hass)
