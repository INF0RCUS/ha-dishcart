"""Diagnostics for Dishcart (Settings → Devices & services → Dishcart → ⋮).

The download helps to find sync problems without showing what is on the
list: it contains counts, the state of the connected lists and the pending
Bring! changes (type and attempts only), but no item names, notes, barcodes
or recipes. The chosen entity IDs are redacted because
list names can contain family names.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from . import DishcartConfigEntry
from .const import CONF_ALEXA_ENTITY, CONF_BRING_ENTITY
from .models import DishImageKind, ItemStatus

TO_REDACT = {CONF_BRING_ENTITY, CONF_ALEXA_ENTITY}


def _entity_state(hass: HomeAssistant, entity_id: str | None) -> str | None:
    """Return the state of a connected to-do entity (number of open items).

    ``None`` when no list is chosen, "missing" when it does not exist.
    """
    if not entity_id:
        return None
    state = hass.states.get(entity_id)
    return "missing" if state is None else state.state


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: DishcartConfigEntry
) -> dict[str, Any]:
    """Return diagnostics for the Dishcart config entry."""
    runtime = entry.runtime_data
    data = runtime.store.data
    bring = data.sync.bring
    bring_entity: str | None = entry.options.get(CONF_BRING_ENTITY)
    alexa_entity: str | None = entry.options.get(CONF_ALEXA_ENTITY)
    open_items = sum(1 for item in data.items if item.status is ItemStatus.OPEN)

    return {
        "options": async_redact_data(dict(entry.options), TO_REDACT),
        "list": {
            "open_items": open_items,
            "done_items": len(data.items) - open_items,
            "store_categories": len(data.store_categories),
            "units": len(data.units),
            "learned_categories": len(data.item_categories),
            "remembered_barcodes": len(data.barcodes),
            "history_entries": len(data.item_history),
        },
        "dishes": {
            "dishes": len(data.dishes),
            "hidden_dishes": sum(1 for dish in data.dishes if dish.hidden),
            "ingredients": sum(len(dish.ingredients) for dish in data.dishes),
            "dishes_with_steps": sum(1 for dish in data.dishes if dish.steps),
            "dish_categories": len(data.dish_categories),
            "tags": len(data.tags),
            "purchase_amounts": len(data.purchase_amounts),
            "small_amount_units": sum(1 for unit in data.units if unit.small_amount),
            "uploaded_images": sum(
                1
                for dish in data.dishes
                if dish.image and dish.image.kind is DishImageKind.UPLOAD
            ),
            "linked_images": sum(
                1
                for dish in data.dishes
                if dish.image and dish.image.kind is DishImageKind.LINK
            ),
            "image_files": len(runtime.images.image_ids),
            "default_portions": runtime.default_portions,
        },
        # Only how many; names and numbers of customer cards never appear.
        "customer_cards": {"cards": len(data.customer_cards)},
        "bring": {
            "chosen": bring_entity is not None,
            "running": runtime.bring_sync is not None,
            "entity_state": _entity_state(hass, bring_entity),
            # The stored state belongs to the chosen list (format 1.2).
            "connected": bring.entity_id is not None,
            "connected_to_chosen_list": bring.entity_id is not None
            and bring.entity_id == bring_entity,
            "snapshot_items": len(bring.last_snapshot),
            "outbox": [
                {
                    "operation": pending.operation.value,
                    "attempts": pending.attempts,
                    "created_at": pending.created_at.isoformat(),
                }
                for pending in bring.outbox
            ],
        },
        "alexa": {
            "chosen": alexa_entity is not None,
            "running": runtime.alexa_inbox is not None,
            "entity_state": _entity_state(hass, alexa_entity),
            "remembered_uids": len(data.sync.alexa.processed_uids),
        },
        "product_lookup": runtime.product_lookup,
    }
