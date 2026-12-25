"""Dishes: create, change, hide and remove them, and put ingredients on the list.

Every change goes through ``DishBook``, which changes the data model, schedules
a save and tells all listeners (the WebSocket API pushes the dishes to open
cards). All users may change dishes.

Rules:

* A dish refers to its dish category and tags by ID; unknown IDs are refused.
* An ingredient's store category is optional; without it the shopping list
  picks one like for a typed item.
* Updating a dish replaces its content. Ingredients sent with the ID of an
  existing ingredient of the same dish keep that ID, others get a new one.
* Putting ingredients on the list uses ``ingredients.quantity_to_buy`` and
  adds them in one change.
* Portions: amounts are stored for the dish's base portions. For
  other portions they are scaled with ``quantities.scale_quantity`` before
  the purchase amount rule; purchase amounts themselves do not scale.
* Images: an upload must exist in the ``ImageStore``; a link must
  be http(s). An uploaded file is deleted as soon as no dish refers to it any
  more (a duplicated dish shares the file with the original).
* Automations: ``find_dish`` finds a dish by ID or name and
  ``default_ingredient_ids`` selects ingredients like the dish view does.
"""

from __future__ import annotations

from collections.abc import Callable, Sequence
import copy
from dataclasses import dataclass, replace
from decimal import Decimal
import uuid

from homeassistant.core import CALLBACK_TYPE, callback
from homeassistant.util import dt as dt_util

from .categories import normalize_name
from .exceptions import (
    CategoryNotFoundError,
    DishCategoryNotFoundError,
    DishNameAmbiguousError,
    DishNotFoundError,
    ImageNotFoundError,
    IngredientNotFoundError,
    InvalidImageUrlError,
    InvalidRecipeUrlError,
    TagNotFoundError,
    UnknownDishError,
)
from .images import ImageStore
from .ingredients import (
    clean_image_url,
    clean_recipe_url,
    clean_steps,
    is_small_amount,
    quantity_to_buy,
    read_ingredient,
    reread_ingredient_quantity,
)
from .models import Dish, DishcartData, DishImage, DishImageKind, Ingredient, Quantity
from .quantities import UnitCatalog, scale_quantity
from .shopping_list import AddResult, ChangeOrigin, NewItem, ShoppingList
from .store import DishcartStore


@dataclass(frozen=True, slots=True)
class IngredientInput:
    """An ingredient as entered in the dish editor.

    ``quantity`` is text such as "500 g"; it is read like list input and kept
    as text where Dishcart cannot read it. ``ingredient_id`` is set for an
    ingredient that already exists in the dish. ``optional`` marks an
    ingredient that is only bought when wanted.
    """

    name: str
    quantity: str | None = None
    category_id: str | None = None
    ingredient_id: str | None = None
    optional: bool = False


@dataclass(frozen=True, slots=True)
class DishInput:
    """The content of a dish as entered in the dish editor.

    ``portions`` is ``None`` when the editor did not send it (an older card):
    an update then keeps the stored portions and a new dish gets the default.
    ``steps`` (the preparation) works the same way: ``None`` keeps them.
    ``image`` is only used when ``set_image`` is true, so that an older card
    that knows nothing about images does not remove them; ``None`` with
    ``set_image`` removes the image.
    """

    name: str
    category_id: str | None = None
    tag_ids: Sequence[str] = ()
    ingredients: Sequence[IngredientInput] = ()
    recipe_url: str | None = None
    note: str | None = None
    portions: int | None = None
    set_image: bool = False
    image: DishImage | None = None
    steps: Sequence[str] | None = None


@dataclass(frozen=True, slots=True)
class ScaledIngredient:
    """The quantity of one ingredient for other portions."""

    ingredient_id: str
    quantity: Quantity | None


@dataclass(frozen=True, slots=True)
class IngredientResult:
    """What putting one ingredient on the list did."""

    ingredient_id: str
    result: AddResult


@dataclass(frozen=True, slots=True)
class DishAddResult:
    """What putting a dish on the list did.

    ``undo_id`` takes the whole step back with ``ShoppingList.async_undo``;
    it is ``None`` when nothing changed on the list.
    """

    ingredients: list[IngredientResult]
    undo_id: str | None


type DishListener = Callable[[], None]


class DishBook:
    """All operations on the dishes."""

    def __init__(
        self,
        store: DishcartStore,
        shopping_list: ShoppingList,
        images: ImageStore,
        default_portions: int,
    ) -> None:
        """Work on the loaded data; ingredients go to ``shopping_list``.

        ``default_portions`` (integration option) is used for new dishes that
        come without portions.
        """
        self._store = store
        self._list = shopping_list
        self._images = images
        self._default_portions = default_portions
        self._listeners: list[DishListener] = []

    # --- Reading -------------------------------------------------------------------

    @property
    def data(self) -> DishcartData:
        """Return the data model (read only for callers)."""
        return self._store.data

    @property
    def units(self) -> UnitCatalog:
        """Return the current units for reading quantities."""
        return self._list.units

    def get_dish(self, dish_id: str) -> Dish:
        """Return the dish with this ID or raise ``DishNotFoundError``."""
        for dish in self.data.dishes:
            if dish.id == dish_id:
                return dish
        raise DishNotFoundError

    def find_dish(self, reference: str) -> Dish:
        """Return the dish with this ID or name (case and spaces ignored).

        Raises ``UnknownDishError`` if there is none and
        ``DishNameAmbiguousError`` if several dishes have this name.

        Example: " example SOUP " finds the dish "Example soup".
        """
        for dish in self.data.dishes:
            if dish.id == reference:
                return dish
        name = normalize_name(reference)
        matches = [
            dish for dish in self.data.dishes if normalize_name(dish.name) == name
        ]
        if not matches:
            raise UnknownDishError
        if len(matches) > 1:
            raise DishNameAmbiguousError
        return matches[0]

    def default_ingredient_ids(
        self,
        dish: Dish,
        *,
        include_small_amounts: bool = False,
        include_optional: bool = False,
    ) -> list[str]:
        """Return the ingredients the dish view selects at first.

        That is every ingredient except small amounts, which are usually at
        home, and optional ingredients, which are only bought when wanted.
        ``include_small_amounts`` and ``include_optional`` select those too.

        Example: pasta (250 g), salt (1 pinch) and two optional sauces give
        only the pasta; with both flags, all four.
        """
        units = self.units
        return [
            ingredient.id
            for ingredient in dish.ingredients
            if (include_optional or not ingredient.optional)
            and (
                include_small_amounts or not is_small_amount(ingredient.quantity, units)
            )
        ]

    # --- Listeners -----------------------------------------------------------------

    @callback
    def async_add_listener(self, listener: DishListener) -> CALLBACK_TYPE:
        """Call ``listener`` after every change. Returns a function to stop."""
        self._listeners.append(listener)

        @callback
        def remove_listener() -> None:
            self._listeners.remove(listener)

        return remove_listener

    @callback
    def async_notify(self) -> None:
        """Save and tell all listeners that dishes or their lists changed.

        Also used by ``dish_settings.py`` and ``list_settings.py``.
        """
        self._store.async_schedule_save()
        for listener in list(self._listeners):
            listener()

    # --- Changing ------------------------------------------------------------------

    @callback
    def async_reread_free_text_quantities(self) -> int:
        """Read ingredient amounts that were kept as text again.

        Called at start and when a unit is added: "eine Prise" saved before
        Dishcart understood it becomes 1 pinch, so small amounts are known as
        such. Returns how many ingredients changed; saves only then.
        """
        changed = 0
        units = self.units
        for dish in self.data.dishes:
            for ingredient in dish.ingredients:
                quantity = ingredient.quantity
                if quantity is None:
                    continue
                reread = reread_ingredient_quantity(ingredient.name, quantity, units)
                if reread != quantity:
                    ingredient.quantity = reread
                    changed += 1
        if changed:
            self.async_notify()
        return changed

    @callback
    def async_create(self, dish_input: DishInput) -> Dish:
        """Create a dish and return a copy of it."""
        now = dt_util.utcnow()
        dish = Dish(
            id=uuid.uuid4().hex,
            name="",
            created_at=now,
            updated_at=now,
            portions=self._default_portions,
        )
        self._apply(dish, dish_input)
        self.data.dishes.append(dish)
        self.async_notify()
        return copy.deepcopy(dish)

    @callback
    def async_update(self, dish_id: str, dish_input: DishInput) -> Dish:
        """Replace the content of a dish and return a copy of it."""
        dish = self.get_dish(dish_id)
        updated = copy.deepcopy(dish)
        # Validate on a copy, so a refused change leaves the dish untouched.
        self._apply(updated, dish_input)
        updated.updated_at = dt_util.utcnow()
        self.data.dishes[self.data.dishes.index(dish)] = updated
        self.async_notify()
        self._delete_unused_upload(dish)
        return copy.deepcopy(updated)

    @callback
    def async_duplicate(self, dish_id: str, name: str) -> Dish:
        """Copy a dish under a new name; the copy is visible.

        The card chooses the name, e.g. "Lasagne (Kopie)", in the user's
        language.
        """
        original = self.get_dish(dish_id)
        now = dt_util.utcnow()
        dish = copy.deepcopy(original)
        dish.id = uuid.uuid4().hex
        dish.name = name.strip()
        dish.created_at = now
        dish.updated_at = now
        dish.hidden = False
        for ingredient in dish.ingredients:
            ingredient.id = uuid.uuid4().hex
        self.data.dishes.append(dish)
        self.async_notify()
        return copy.deepcopy(dish)

    @callback
    def async_set_hidden(self, dish_id: str, hidden: bool) -> None:
        """Hide a dish from the overview or show it again."""
        dish = self.get_dish(dish_id)
        dish.hidden = hidden
        dish.updated_at = dt_util.utcnow()
        self.async_notify()

    @callback
    def async_remove(self, dish_id: str) -> None:
        """Delete a dish for good (the card asks first)."""
        dish = self.get_dish(dish_id)
        self.data.dishes.remove(dish)
        self.async_notify()
        self._delete_unused_upload(dish)

    def scaled_ingredients(self, dish_id: str, portions: int) -> list[ScaledIngredient]:
        """Return the ingredient quantities of a dish for ``portions`` portions.

        Example: "Flour, 500 g" in a dish for 2 -> 1 kg for 4 portions.
        """
        dish = self.get_dish(dish_id)
        factor = self._factor(dish, portions)
        units = self.units
        return [
            ScaledIngredient(
                ingredient_id=ingredient.id,
                quantity=scale_quantity(ingredient.quantity, factor, units),
            )
            for ingredient in dish.ingredients
        ]

    @callback
    def async_add_to_list(
        self,
        dish_id: str,
        ingredient_ids: Sequence[str],
        portions: int | None = None,
    ) -> DishAddResult:
        """Put the selected ingredients of a dish on the shopping list.

        Amounts are scaled to ``portions`` (``None``: the base portions).
        Small amounts use the household's purchase amount. Unknown
        ingredient IDs are refused before anything is added. The step can be
        undone with the returned ``undo_id``.
        """
        dish = self.get_dish(dish_id)
        factor = self._factor(dish, portions or dish.portions)
        by_id = {ingredient.id: ingredient for ingredient in dish.ingredients}
        if any(ingredient_id not in by_id for ingredient_id in ingredient_ids):
            raise IngredientNotFoundError
        units = self.units
        selected = [
            replace(
                by_id[ingredient_id],
                quantity=scale_quantity(by_id[ingredient_id].quantity, factor, units),
            )
            for ingredient_id in dict.fromkeys(ingredient_ids)
        ]
        known_categories = {category.id for category in self.data.store_categories}
        new_items = [
            NewItem(
                name=ingredient.name,
                quantity=quantity_to_buy(ingredient, units, self.data.purchase_amounts),
                # A store category removed meanwhile falls back to automatic.
                category_id=ingredient.category_id
                if ingredient.category_id in known_categories
                else None,
            )
            for ingredient in selected
        ]
        batch = self._list.async_add_batch(new_items, origin=ChangeOrigin.LOCAL)
        return DishAddResult(
            ingredients=[
                IngredientResult(ingredient_id=ingredient.id, result=result)
                for ingredient, result in zip(selected, batch.results, strict=True)
            ],
            undo_id=batch.undo_id,
        )

    # --- Helpers -------------------------------------------------------------------

    def used_image_ids(self) -> set[str]:
        """Return the IDs of all uploaded images that dishes refer to."""
        return {
            dish.image.ref
            for dish in self.data.dishes
            if dish.image is not None and dish.image.kind is DishImageKind.UPLOAD
        }

    def _delete_unused_upload(self, old_dish: Dish) -> None:
        """Delete the uploaded image of ``old_dish`` if no dish uses it now."""
        image = old_dish.image
        if image is None or image.kind is not DishImageKind.UPLOAD:
            return
        if image.ref not in self.used_image_ids():
            self._images.async_schedule_delete({image.ref})

    def _check_image(self, image: DishImage | None) -> DishImage | None:
        """Check an image reference from the editor; return it cleaned."""
        if image is None:
            return None
        if image.kind is DishImageKind.UPLOAD:
            if not self._images.has(image.ref):
                raise ImageNotFoundError
            return image
        try:
            return DishImage(kind=DishImageKind.LINK, ref=clean_image_url(image.ref))
        except ValueError as err:
            raise InvalidImageUrlError from err

    @staticmethod
    def _factor(dish: Dish, portions: int) -> Decimal:
        """Return how much the amounts of ``dish`` grow for ``portions``."""
        return Decimal(portions) / Decimal(dish.portions)

    def _apply(self, dish: Dish, dish_input: DishInput) -> None:
        """Check ``dish_input`` and write it into ``dish``.

        Raises a ``DishcartError`` for unknown categories or tags and for a
        recipe link that is not http(s).
        """
        data = self.data
        if dish_input.category_id is not None and all(
            label.id != dish_input.category_id for label in data.dish_categories
        ):
            raise DishCategoryNotFoundError
        known_tags = {label.id for label in data.tags}
        tag_ids = list(dict.fromkeys(dish_input.tag_ids))
        if any(tag_id not in known_tags for tag_id in tag_ids):
            raise TagNotFoundError
        known_store_categories = {category.id for category in data.store_categories}
        for ingredient_input in dish_input.ingredients:
            if (
                ingredient_input.category_id is not None
                and ingredient_input.category_id not in known_store_categories
            ):
                raise CategoryNotFoundError
        try:
            recipe_url = clean_recipe_url(dish_input.recipe_url)
        except ValueError as err:
            raise InvalidRecipeUrlError from err
        image = (
            self._check_image(dish_input.image) if dish_input.set_image else dish.image
        )

        dish.name = dish_input.name.strip()
        dish.category_id = dish_input.category_id
        dish.tag_ids = tag_ids
        dish.ingredients = self._ingredients(dish, dish_input.ingredients)
        dish.recipe_url = recipe_url
        dish.note = (dish_input.note or "").strip() or None
        if dish_input.portions is not None:
            dish.portions = dish_input.portions
        dish.image = image
        if dish_input.steps is not None:
            dish.steps = clean_steps(dish_input.steps)

    def _ingredients(
        self, dish: Dish, inputs: Sequence[IngredientInput]
    ) -> list[Ingredient]:
        """Build the ingredient list, keeping IDs of existing ingredients."""
        existing_ids = {ingredient.id for ingredient in dish.ingredients}
        units = self.units
        ingredients: list[Ingredient] = []
        used_ids: set[str] = set()
        for ingredient_input in inputs:
            ingredient_id = ingredient_input.ingredient_id
            if (
                ingredient_id is None
                or ingredient_id not in existing_ids
                or ingredient_id in used_ids
            ):
                ingredient_id = uuid.uuid4().hex
            used_ids.add(ingredient_id)
            name, quantity = read_ingredient(
                ingredient_input.name, ingredient_input.quantity, units
            )
            ingredients.append(
                Ingredient(
                    id=ingredient_id,
                    name=name,
                    quantity=quantity,
                    category_id=ingredient_input.category_id,
                    optional=ingredient_input.optional,
                )
            )
        return ingredients
