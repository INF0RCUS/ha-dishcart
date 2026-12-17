"""Serve the bundled Dishcart card, load it everywhere and add the sidebar page.

The card is built from ``frontend/`` (TypeScript) into
``custom_components/dishcart/frontend/dishcart-card.js`` and shipped with the
integration, so users never add a dashboard resource by
hand. The version is appended to the URL so that browsers load the new card
after an update instead of a cached old one.

The same file also defines ``dishcart-panel``: Dishcart as its own page in
the sidebar, filling the screen without a dashboard around it (option
"Show in sidebar").
"""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import panel_custom
from homeassistant.components.frontend import add_extra_js_url, async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.loader import async_get_integration

from .const import (
    CARD_DIR_NAME,
    CARD_FILE_NAME,
    CARD_URL_PATH,
    DOMAIN,
    PANEL_COMPONENT_NAME,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
)

CARD_DIR = Path(__file__).parent / CARD_DIR_NAME


async def async_card_url(hass: HomeAssistant) -> str:
    """Return the URL of the card module, with the version against caching.

    Card and sidebar page use exactly this URL, so the browser loads the
    module once and defines its elements once.
    """
    integration = await async_get_integration(hass, DOMAIN)
    return f"{CARD_URL_PATH}/{CARD_FILE_NAME}?v={integration.version}"


async def async_register_card(hass: HomeAssistant) -> None:
    """Serve the card files and add the card module to the frontend.

    Called once from ``async_setup``; static paths cannot be removed again,
    so this must not run per config entry.
    """
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL_PATH, str(CARD_DIR), cache_headers=True)]
    )
    add_extra_js_url(hass, await async_card_url(hass))


async def async_register_panel(hass: HomeAssistant) -> None:
    """Add Dishcart to the sidebar for all users.

    Not admin-only: the whole household uses the list.
    """
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_COMPONENT_NAME,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=await async_card_url(hass),
        require_admin=False,
        # The page draws its own header bar under the phone's status bar, like
        # Home Assistant's dashboards, instead of a plain padded strip.
        handle_safe_area=True,
    )


@callback
def async_unregister_panel(hass: HomeAssistant) -> None:
    """Remove Dishcart from the sidebar, if it is there."""
    async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
