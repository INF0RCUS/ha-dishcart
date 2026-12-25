"""Constants for the Dishcart integration.

This module only holds constants. It must not contain logic.
"""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "dishcart"
NAME: Final = "Dishcart"

# --- Storage -----------------------------------------------------------------
# Changing the format means: raise a version, add a migration in store.py and a
# fixture test.
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 8

# ID of the unit for a plain count. A number without a unit ("2", "2x") is
# read as this unit, as long as it exists in the unit list.
COUNT_UNIT_ID: Final = "piece"

# Shipped units that are "small amounts"; used by the 1.3 -> 1.4
# migration. New installations read the flag from data/units.json.
SMALL_AMOUNT_UNIT_IDS: Final = frozenset({"tbsp", "tsp", "pinch"})
# Base portions of a dish. Dishes stored before format 1.5 get the
# default; the option "default portions" sets it for new dishes.
DEFAULT_PORTIONS: Final = 2
MIN_PORTIONS: Final = 1
MAX_PORTIONS: Final = 99
# Seconds to wait before writing, so that bursts of changes cause one write.
STORAGE_SAVE_DELAY: Final = 1.0

# Folder below the configuration directory for dish images.
DATA_DIR_NAME: Final = DOMAIN

# --- Input limits ------------------------------------------------------------------
# Longest accepted texts. Generous, but keeps the stored file small. Used by
# the WebSocket API and by the import of backups.
MAX_NAME_LENGTH: Final = 200
MAX_NOTE_LENGTH: Final = 200
MAX_QUANTITY_LENGTH: Final = 100
MAX_EMOJI_LENGTH: Final = 16
# Longer than any EAN/UPC; the exact check is ``normalize_barcode``.
MAX_BARCODE_LENGTH: Final = 20
# Items typed or pasted into the add field at once.
MAX_ITEMS_PER_ADD: Final = 50
MAX_DISH_NOTE_LENGTH: Final = 2000
MAX_INGREDIENTS: Final = 100
# A pasted list of ingredients; room for ``MAX_INGREDIENTS`` long lines.
MAX_RECIPE_TEXT_LENGTH: Final = 10_000
MAX_STEPS: Final = 50
MAX_STEP_LENGTH: Final = 2000
MAX_TAGS_PER_DISH: Final = 50
# Long enough for the image link limit in ``ingredients.py``.
MAX_IMAGE_REF_LENGTH: Final = 2000

# --- Shipped default data ------------------------------------------------------
DEFAULTS_DIR_NAME: Final = "data"
DEFAULT_CATEGORIES_FILE: Final = "categories.json"
DEFAULT_UNITS_FILE: Final = "units.json"
CATALOGUE_FILE: Final = "catalogue.json"
WORD_FORMS_FILE: Final = "word_forms.json"
DEFAULT_DISH_LABELS_FILE: Final = "dish_labels.json"

# The store category that catches every item Dishcart cannot place. It always
# exists and cannot be removed.
FALLBACK_CATEGORY_ID: Final = "other"

# Languages that shipped data is translated into. Anything else falls back to
# the first entry.
SUPPORTED_LANGUAGES: Final = ("en", "de")

# --- Options ------------------------------------------------------------
CONF_MERGE_QUANTITIES: Final = "merge_quantities"
CONF_BRING_ENTITY: Final = "bring_entity_id"
CONF_BRING_FIRST_SYNC: Final = "bring_first_sync"
CONF_BRING_SYNC_ENABLED: Final = "bring_sync_enabled"
DEFAULT_BRING_SYNC_ENABLED: Final = True
CONF_ALEXA_ENTITY: Final = "alexa_entity_id"
CONF_KEEP_DONE_DAYS: Final = "keep_done_days"
# OpenFoodFacts lookup after a barcode scan. The card
# asks the service directly; the integration itself never connects to it.
CONF_PRODUCT_LOOKUP: Final = "product_lookup"
DEFAULT_PRODUCT_LOOKUP: Final = True
CONF_DEFAULT_PORTIONS: Final = "default_portions"
DEFAULT_MERGE_QUANTITIES: Final = True
DEFAULT_KEEP_DONE_DAYS: Final = 30
# Dishcart as its own page in the sidebar (frontend.py), like an app.
CONF_SHOW_IN_SIDEBAR: Final = "show_in_sidebar"
DEFAULT_SHOW_IN_SIDEBAR: Final = True
MIN_KEEP_DONE_DAYS: Final = 1
MAX_KEEP_DONE_DAYS: Final = 365

# How often old checked items are cleaned up. Not polling: this only works on
# Dishcart's own data.
CLEANUP_INTERVAL_HOURS: Final = 6

# --- Card (frontend.py) -----------------------------------------------------------
# URL under which the built card is served. Part of the stable interface: old
# dashboards may cache it.
CARD_URL_PATH: Final = "/dishcart_static"
CARD_FILE_NAME: Final = "dishcart-card.js"
CARD_DIR_NAME: Final = "frontend"
# The sidebar page: its URL (/dishcart), web component and sidebar entry.
# The URL is part of the stable interface (bookmarks, links in dashboards).
PANEL_URL_PATH: Final = "dishcart"
PANEL_COMPONENT_NAME: Final = "dishcart-panel"
PANEL_TITLE: Final = "Dishcart"
PANEL_ICON: Final = "mdi:cart-variant"

# Customer cards.
MAX_CARD_NUMBER_LENGTH: Final = 100
