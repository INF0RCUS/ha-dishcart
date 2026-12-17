"""Config flow and options flow for Dishcart.

Setup has a single confirmation step. Settings live in the options flow.
When a Bring! list is chosen or changed, a second step asks how
to join both lists. The Alexa list (inbox) is chosen in
the same form. Saving the options reloads the integration, so changed lists
are connected right away.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components.todo import DOMAIN as TODO_DOMAIN
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.const import ATTR_SUPPORTED_FEATURES
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)
import probatio as vol

from .bring_sync import REQUIRED_FEATURES, FirstSyncMode
from .const import (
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
    MAX_KEEP_DONE_DAYS,
    MAX_PORTIONS,
    MIN_KEEP_DONE_DAYS,
    MIN_PORTIONS,
    NAME,
)

OPTIONS_SCHEMA = vol.Schema(
    {
        vol.Required(
            CONF_MERGE_QUANTITIES, default=DEFAULT_MERGE_QUANTITIES
        ): BooleanSelector(),
        vol.Required(
            CONF_KEEP_DONE_DAYS, default=DEFAULT_KEEP_DONE_DAYS
        ): NumberSelector(
            NumberSelectorConfig(
                min=MIN_KEEP_DONE_DAYS,
                max=MAX_KEEP_DONE_DAYS,
                step=1,
                mode=NumberSelectorMode.BOX,
                unit_of_measurement="d",
            )
        ),
        # Optional: without a list, Dishcart works on its own.
        vol.Optional(CONF_BRING_ENTITY): EntitySelector(
            EntitySelectorConfig(domain=TODO_DOMAIN)
        ),
        vol.Required(
            CONF_BRING_SYNC_ENABLED, default=DEFAULT_BRING_SYNC_ENABLED
        ): BooleanSelector(),
        # Optional: the Alexa shopping list as inbox.
        vol.Optional(CONF_ALEXA_ENTITY): EntitySelector(
            EntitySelectorConfig(domain=TODO_DOMAIN)
        ),
        # Product names from OpenFoodFacts after a barcode scan.
        vol.Required(
            CONF_PRODUCT_LOOKUP, default=DEFAULT_PRODUCT_LOOKUP
        ): BooleanSelector(),
        # Dishcart as its own page in the sidebar.
        vol.Required(
            CONF_SHOW_IN_SIDEBAR, default=DEFAULT_SHOW_IN_SIDEBAR
        ): BooleanSelector(),
        # Base portions for new dishes.
        vol.Required(CONF_DEFAULT_PORTIONS, default=DEFAULT_PORTIONS): NumberSelector(
            NumberSelectorConfig(
                min=MIN_PORTIONS, max=MAX_PORTIONS, step=1, mode=NumberSelectorMode.BOX
            )
        ),
    }
)

FIRST_SYNC_SCHEMA = vol.Schema(
    {
        vol.Required(
            CONF_BRING_FIRST_SYNC, default=FirstSyncMode.MERGE
        ): SelectSelector(
            SelectSelectorConfig(
                options=[mode.value for mode in FirstSyncMode],
                mode=SelectSelectorMode.LIST,
                translation_key=CONF_BRING_FIRST_SYNC,
            )
        ),
    }
)


class DishcartConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle the setup of Dishcart."""

    VERSION = 1
    MINOR_VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask the user to confirm the setup."""
        if user_input is not None:
            return self.async_create_entry(title=NAME, data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> DishcartOptionsFlow:
        """Return the options flow."""
        return DishcartOptionsFlow()


class DishcartOptionsFlow(OptionsFlowWithReload):
    """Change Dishcart's settings. Saving reloads the integration."""

    def __init__(self) -> None:
        """Start with nothing entered."""
        self._options: dict[str, Any] = {}

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show and save the list options and the Bring! list."""
        errors: dict[str, str] = {}
        if user_input is not None:
            user_input[CONF_KEEP_DONE_DAYS] = int(user_input[CONF_KEEP_DONE_DAYS])
            user_input[CONF_DEFAULT_PORTIONS] = int(user_input[CONF_DEFAULT_PORTIONS])
            entity_id: str | None = user_input.get(CONF_BRING_ENTITY)
            alexa_id: str | None = user_input.get(CONF_ALEXA_ENTITY)
            if entity_id and not self._can_mirror(entity_id):
                errors[CONF_BRING_ENTITY] = "list_not_supported"
            elif alexa_id and alexa_id == entity_id:
                # The inbox empties its list; that must never be the mirror.
                errors[CONF_ALEXA_ENTITY] = "same_list"
            else:
                self._options = user_input
                if entity_id and entity_id != self.config_entry.options.get(
                    CONF_BRING_ENTITY
                ):
                    return await self.async_step_first_sync()
                return self._save()
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(
                OPTIONS_SCHEMA, user_input or self.config_entry.options
            ),
            errors=errors,
        )

    async def async_step_first_sync(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask how to join the local list and the newly chosen list."""
        if user_input is not None:
            self._options[CONF_BRING_FIRST_SYNC] = user_input[CONF_BRING_FIRST_SYNC]
            return self._save()
        return self.async_show_form(
            step_id="first_sync",
            data_schema=FIRST_SYNC_SCHEMA,
            description_placeholders={"entity_id": self._options[CONF_BRING_ENTITY]},
        )

    def _save(self) -> ConfigFlowResult:
        """Store the options; an unchanged list keeps its first-sync choice."""
        options = dict(self._options)
        if (
            CONF_BRING_FIRST_SYNC not in options
            and options.get(CONF_BRING_ENTITY)
            and CONF_BRING_FIRST_SYNC in self.config_entry.options
        ):
            options[CONF_BRING_FIRST_SYNC] = self.config_entry.options[
                CONF_BRING_FIRST_SYNC
            ]
        return self.async_create_entry(data=options)

    def _can_mirror(self, entity_id: str) -> bool:
        """Return whether the list can add, change and remove items.

        A list that is not loaded right now cannot be checked and is
        accepted; the mirror waits for it.
        """
        state = self.hass.states.get(entity_id)
        if state is None:
            return True
        features = int(state.attributes.get(ATTR_SUPPORTED_FEATURES, 0))
        return features & REQUIRED_FEATURES == REQUIRED_FEATURES
