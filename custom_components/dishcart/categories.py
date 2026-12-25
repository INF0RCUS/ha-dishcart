"""Store categories: find the category an item belongs to.

Pure logic: no Home Assistant objects, no I/O.

Order of lookup for an item name:

1. What the household taught Dishcart (an item moved to another category).
2. The catalogue shipped with Dishcart (``data/catalogue.json``):
   a. the whole name ("Milch"),
   b. each word, starting from the last ("frische Tomaten" -> "tomaten"),
   c. the end of the last word for German compound words
      ("Vollmilch" -> "milch"), using the longest matching catalogue word.
3. The fallback category "Other".
"""

from __future__ import annotations

from collections.abc import Mapping
import unicodedata

# Catalogue words shorter than this are not used for compound matching, so
# that short words like "ei" (egg) do not match "Brei" or "Blei".
_MIN_COMPOUND_SUFFIX = 4


def normalize_name(name: str) -> str:
    """Return the form of an item name that is used to compare names.

    Unicode is normalised, surrounding and repeated whitespace is removed and
    case is ignored. This is also the identity of an item for the Bring!
    mirror.

    Example: ``"  Hafer  Milch "`` -> ``"hafer milch"``
    """
    normalised = unicodedata.normalize("NFKC", name)
    return " ".join(normalised.split()).casefold()


def name_sort_key(name: str) -> str:
    """Return a key that sorts names the way people expect.

    Accents and umlauts count like their base letter, so "Äpfel" is next to
    "Apfel" and not behind "Zucker".
    """
    decomposed = unicodedata.normalize("NFKD", normalize_name(name))
    return "".join(char for char in decomposed if not unicodedata.combining(char))


class CategoryCatalogue:
    """Look up the default category of an item name in the shipped catalogue.

    The catalogue maps category IDs to item names in all supported languages.
    """

    def __init__(self, entries: Mapping[str, list[str]]) -> None:
        """Index catalogue entries given as ``{category_id: [names ...]}``."""
        self._by_name: dict[str, str] = {}
        for category_id, names in entries.items():
            for name in names:
                # The first category that lists a name keeps it.
                self._by_name.setdefault(normalize_name(name), category_id)
        # Longest first, so the most specific word wins: for "Basmatireis"
        # the entry "basmatireis" (if listed) beats "reis".
        self._compound_suffixes = sorted(
            (name for name in self._by_name if len(name) >= _MIN_COMPOUND_SUFFIX),
            key=len,
            reverse=True,
        )

    def lookup(self, normalised_name: str) -> str | None:
        """Return the category ID for a normalised name, or ``None``."""
        if not normalised_name:
            return None
        if category_id := self._by_name.get(normalised_name):
            return category_id
        words = normalised_name.split(" ")
        for word in reversed(words):
            if category_id := self._by_name.get(word):
                return category_id
        last_word = words[-1]
        for suffix in self._compound_suffixes:
            if last_word.endswith(suffix):
                return self._by_name[suffix]
        return None


def resolve_category(
    name: str,
    *,
    learned: Mapping[str, str],
    catalogue: CategoryCatalogue,
    known_category_ids: frozenset[str],
    fallback_id: str,
) -> str:
    """Return the store category ID for an item name.

    ``learned`` maps normalised names to category IDs the household chose.
    A learned or catalogue category that no longer exists (removed by an
    admin) is skipped.

    Example: with ``learned={"hafermilch": "beverages"}``, "Hafermilch" goes
    to "beverages" even though the catalogue would say "dairy".
    """
    key = normalize_name(name)
    learned_id = learned.get(key)
    if learned_id is not None and learned_id in known_category_ids:
        return learned_id
    catalogue_id = catalogue.lookup(key)
    if catalogue_id is not None and catalogue_id in known_category_ids:
        return catalogue_id
    return fallback_id
