"""Singular and plural: "Zwiebel" and "Zwiebeln" are the same thing to buy.

Pure logic: no Home Assistant objects, no I/O.

Only words from the shipped list (``data/word_forms.json``) are matched.
Guessing the plural from the ending would be shorter, but wrong now and then
("Kohl" is a cabbage, "Kohle" is charcoal), and two items that were joined by
mistake are hard to notice on a shopping list.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping

from .categories import normalize_name

# Shorter words are only matched as a whole word, not as the end of a compound.
_MIN_COMPOUND_SUFFIX = 4


class WordForms:
    """Compare item names without regard to singular and plural."""

    def __init__(self, plurals: Mapping[str, Iterable[str]]) -> None:
        """Index the word list given as ``{singular: [plurals ...]}``."""
        self._singular_of: dict[str, str] = {}
        self._plurals_of: dict[str, list[str]] = {}
        for singular, forms in plurals.items():
            base = normalize_name(singular)
            normalised = [normalize_name(form) for form in forms]
            self._plurals_of[base] = normalised
            self._singular_of.update(dict.fromkeys(normalised, base))

    def singular(self, name: str) -> str:
        """Return the normalised name with its last word in the singular.

        Two names with the same result are the same item. The end of the last
        word counts, so compound words match as well; names the list does not
        know are only normalised.

        Examples: ``"Zwiebeln"`` -> ``"zwiebel"``, ``"rote Zwiebeln"`` ->
        ``"rote zwiebel"``, ``"Cherrytomaten"`` -> ``"cherrytomate"``,
        ``"Milch"`` -> ``"milch"``
        """
        key = normalize_name(name)
        if ending := _known_ending(key, self._singular_of):
            return key.removesuffix(ending) + self._singular_of[ending]
        return key

    def all_forms(self, name: str) -> set[str]:
        """Return the normalised name in the singular and every known plural.

        Example: ``"Pizza"`` -> ``{"pizza", "pizzas", "pizzen"}``
        """
        singular = self.singular(name)
        ending = _known_ending(singular, self._plurals_of)
        if not ending:
            return {singular}
        stem = singular.removesuffix(ending)
        return {singular, *(stem + plural for plural in self._plurals_of[ending])}


def _known_ending(name: str, words: Mapping[str, object]) -> str:
    """Return the longest known word the last word of a name ends with.

    Returns ``""`` when there is none.
    """
    last_word = name.rpartition(" ")[2]
    if last_word in words:
        return last_word
    for start in range(1, len(last_word) - _MIN_COMPOUND_SUFFIX + 1):
        if last_word[start:] in words:
            return last_word[start:]
    return ""
