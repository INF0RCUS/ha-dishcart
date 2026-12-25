"""Default data shipped with Dishcart in ``data/*.json``.

The files are read once per setup, in the executor because reading files
blocks. Default categories and units are copied into storage only on first
setup (``store.py``); afterwards the household's own lists are used and never
overwritten. The catalogue and the word list are not copied: they are read on
every start so that improvements arrive with updates.
"""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
import json
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant

from .categories import CategoryCatalogue
from .const import (
    CATALOGUE_FILE,
    DEFAULT_CATEGORIES_FILE,
    DEFAULT_DISH_LABELS_FILE,
    DEFAULT_UNITS_FILE,
    DEFAULTS_DIR_NAME,
    SUPPORTED_LANGUAGES,
    WORD_FORMS_FILE,
)
from .models import Category, Label, Unit, UnitDimension
from .word_forms import WordForms

_DEFAULTS_DIR = Path(__file__).parent / DEFAULTS_DIR_NAME


@dataclass(frozen=True, slots=True)
class Defaults:
    """Default data in one language."""

    categories: list[Category]
    units: list[Unit]
    catalogue: CategoryCatalogue
    word_forms: WordForms
    dish_categories: list[Label]
    tags: list[Label]


def pick_language(language: str | None) -> str:
    """Return the supported language for a Home Assistant language code.

    Example: ``"de-CH"`` -> ``"de"``, ``"fr"`` -> ``"en"``.
    """
    if language:
        base = language.split("-")[0].lower()
        if base in SUPPORTED_LANGUAGES:
            return base
    return SUPPORTED_LANGUAGES[0]


def build_defaults(raw: dict[str, Any], language: str) -> Defaults:
    """Create the default data from the parsed files.

    ``raw`` holds the parsed content of the files under the keys
    ``categories``, ``units``, ``catalogue``, ``word_forms`` and
    ``dish_labels``.
    """
    categories = [
        Category(
            id=entry["id"],
            name=entry["names"][language],
            emoji=entry.get("emoji", ""),
            is_fallback=entry.get("is_fallback", False),
        )
        for entry in raw["categories"]["categories"]
    ]
    units = [
        Unit(
            id=entry["id"],
            name=entry["names"][language],
            dimension=UnitDimension(entry["dimension"]),
            factor=Decimal(entry["factor"]),
            # All names in all languages are spellings Dishcart should read.
            aliases=[*entry["names"].values(), *entry.get("aliases", [])],
            small_amount=entry.get("small_amount", False),
        )
        for entry in raw["units"]["units"]
    ]
    word_forms = WordForms(raw["word_forms"]["plurals"])
    # The catalogue names most items in one form only; "Ei" belongs to the
    # same category as "Eier".
    catalogue = CategoryCatalogue(
        {
            category_id: [
                *names,
                *(
                    form
                    for name in names
                    for form in sorted(word_forms.all_forms(name))
                ),
            ]
            for category_id, names in raw["catalogue"]["catalogue"].items()
        }
    )
    return Defaults(
        categories=categories,
        units=units,
        catalogue=catalogue,
        word_forms=word_forms,
        dish_categories=_labels(raw["dish_labels"]["dish_categories"], language),
        tags=_labels(raw["dish_labels"]["tags"], language),
    )


def _labels(entries: list[dict[str, Any]], language: str) -> list[Label]:
    """Create dish categories or tags from their entries in the defaults file."""
    return [
        Label(id=entry["id"], name=entry["names"][language], emoji=entry["emoji"])
        for entry in entries
    ]


def _read_files() -> dict[str, Any]:
    """Read the shipped files. Blocking: run in the executor."""
    files = {
        "categories": DEFAULT_CATEGORIES_FILE,
        "units": DEFAULT_UNITS_FILE,
        "catalogue": CATALOGUE_FILE,
        "word_forms": WORD_FORMS_FILE,
        "dish_labels": DEFAULT_DISH_LABELS_FILE,
    }
    return {
        key: json.loads((_DEFAULTS_DIR / name).read_text(encoding="utf-8"))
        for key, name in files.items()
    }


async def async_load_defaults(hass: HomeAssistant) -> Defaults:
    """Read the shipped default data in the language of Home Assistant."""
    raw = await hass.async_add_executor_job(_read_files)
    return build_defaults(raw, pick_language(hass.config.language))
