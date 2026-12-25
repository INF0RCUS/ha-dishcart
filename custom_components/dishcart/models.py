"""Data model of Dishcart and its conversion to and from stored JSON.

Every class here is a plain dataclass without behaviour beyond serialisation.
Logic lives in ``quantities.py``, ``categories.py`` and the workflow modules.

Conventions for the stored format:

* IDs are strings. Items get UUID4s; shipped defaults (categories, units) use
  fixed readable IDs such as ``"dairy"`` or ``"kg"`` so they are the same in
  every installation.
* Amounts are stored as decimal strings (``"1.5"``), never as floats.
* Times are ISO 8601 strings in UTC.
* Fields this version does not know are kept in ``extra`` and written back
  unchanged, so a newer format is never damaged by an older Dishcart.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from decimal import Decimal
from enum import StrEnum
from typing import Any, ClassVar, Self

from .const import DEFAULT_PORTIONS


def _split_known(
    data: dict[str, Any], known: frozenset[str]
) -> tuple[dict[str, Any], dict[str, Any]]:
    """Split stored data into known fields and unknown extra fields."""
    known_part = {key: value for key, value in data.items() if key in known}
    extra_part = {key: value for key, value in data.items() if key not in known}
    return known_part, extra_part


def _datetime_to_str(value: datetime | None) -> str | None:
    """Convert a datetime to its stored form."""
    return value.isoformat() if value is not None else None


def _datetime_from_str(value: str | None) -> datetime | None:
    """Convert a stored time back to a datetime."""
    return datetime.fromisoformat(value) if value is not None else None


# --- Quantities -----------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Measure:
    """An amount with an optional unit, for example 500 g or 3 (pieces).

    A plain number such as "3 eggs" is stored with the piece unit
    (``const.COUNT_UNIT_ID``). ``unit_id`` is ``None`` only if that unit
    was removed from the unit list.
    """

    amount: Decimal
    unit_id: str | None = None

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {"amount": str(self.amount), "unit_id": self.unit_id}


@dataclass(frozen=True, slots=True)
class FreeText:
    """A quantity Dishcart cannot read, kept as entered (for example from Bring!)."""

    text: str

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {"text": self.text}


type QuantityPart = Measure | FreeText


@dataclass(frozen=True, slots=True)
class Quantity:
    """The quantity of an item: one or more parts.

    Several parts appear when amounts cannot be combined, for example
    tomatoes "500 g + 1 can".
    """

    parts: tuple[QuantityPart, ...]

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {"parts": [part.to_dict() for part in self.parts]}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a quantity from its stored form."""
        parts: list[QuantityPart] = []
        for part in data["parts"]:
            if "text" in part:
                parts.append(FreeText(text=part["text"]))
            else:
                parts.append(
                    Measure(amount=Decimal(part["amount"]), unit_id=part["unit_id"])
                )
        return cls(parts=tuple(parts))


# --- Shopping list --------------------------------------------------------------


class ItemStatus(StrEnum):
    """Whether an item still has to be bought."""

    OPEN = "open"
    DONE = "done"


@dataclass(slots=True)
class ShoppingItem:
    """One entry of the shopping list."""

    id: str
    name: str
    category_id: str
    created_at: datetime
    updated_at: datetime
    quantity: Quantity | None = None
    # Free note such as "lactose-free". Written to Bring! together with the
    # quantity in the item description.
    note: str | None = None
    status: ItemStatus = ItemStatus.OPEN
    done_at: datetime | None = None
    # Last known UID of the matching Bring! item. Only a hint: Bring! creates
    # a new UID when an item is renamed.
    bring_uid: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {
            "id",
            "name",
            "category_id",
            "created_at",
            "updated_at",
            "quantity",
            "note",
            "status",
            "done_at",
            "bring_uid",
        }
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "category_id": self.category_id,
            "created_at": _datetime_to_str(self.created_at),
            "updated_at": _datetime_to_str(self.updated_at),
            "quantity": self.quantity.to_dict() if self.quantity else None,
            "note": self.note,
            "status": self.status.value,
            "done_at": _datetime_to_str(self.done_at),
            "bring_uid": self.bring_uid,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an item from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        quantity = known.get("quantity")
        return cls(
            id=known["id"],
            name=known["name"],
            category_id=known["category_id"],
            created_at=datetime.fromisoformat(known["created_at"]),
            updated_at=datetime.fromisoformat(known["updated_at"]),
            quantity=Quantity.from_dict(quantity) if quantity else None,
            note=known.get("note"),
            status=ItemStatus(known.get("status", ItemStatus.OPEN)),
            done_at=_datetime_from_str(known.get("done_at")),
            bring_uid=known.get("bring_uid"),
            extra=extra,
        )


@dataclass(slots=True)
class Category:
    """A store category such as "Dairy & cheese".

    The order of categories in ``DishcartData.store_categories`` is the order
    in which the list is shown (the path through the shop).
    """

    id: str
    name: str
    emoji: str = ""
    # The fallback category ("Other") cannot be removed.
    is_fallback: bool = False
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"id", "name", "emoji", "is_fallback"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "emoji": self.emoji,
            "is_fallback": self.is_fallback,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a category from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            name=known["name"],
            emoji=known.get("emoji", ""),
            is_fallback=known.get("is_fallback", False),
            extra=extra,
        )


class UnitDimension(StrEnum):
    """What a unit measures. Only units of the same dimension can be converted."""

    MASS = "mass"
    VOLUME = "volume"
    # Units that cannot be converted into anything else: piece, can, pinch ...
    # Each of them only combines with itself.
    OTHER = "other"


@dataclass(slots=True)
class Unit:
    """A unit such as "kg" or "can".

    ``factor`` converts an amount of this unit into the base unit of its
    dimension (gram for mass, millilitre for volume). It is ``1`` for units
    of dimension ``OTHER``.

    ``aliases`` are additional spellings recognised when reading free text,
    for example ``["kilo", "kilogramm"]`` for kg.

    ``small_amount`` marks units such as tbsp or pinch: ingredients measured
    in them are usually at home and are not preselected.
    """

    id: str
    name: str
    dimension: UnitDimension = UnitDimension.OTHER
    factor: Decimal = Decimal(1)
    aliases: list[str] = field(default_factory=list)
    small_amount: bool = False
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"id", "name", "dimension", "factor", "aliases", "small_amount"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "dimension": self.dimension.value,
            "factor": str(self.factor),
            "aliases": list(self.aliases),
            "small_amount": self.small_amount,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a unit from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            name=known["name"],
            dimension=UnitDimension(known.get("dimension", UnitDimension.OTHER)),
            factor=Decimal(known.get("factor", "1")),
            aliases=list(known.get("aliases", [])),
            small_amount=known.get("small_amount", False),
            extra=extra,
        )


@dataclass(slots=True)
class RememberedBarcode:
    """What the household chose for a scanned barcode."""

    name: str
    category_id: str
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"name", "category_id"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {**self.extra, "name": self.name, "category_id": self.category_id}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an entry from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(name=known["name"], category_id=known["category_id"], extra=extra)


@dataclass(slots=True)
class ItemHistoryEntry:
    """What the household used for an item before, for suggestions.

    Kept per normalised item name, also after the item left the list.
    ``quantities`` and ``notes`` hold the most recent values first.
    """

    name: str
    category_id: str
    last_added: datetime
    times_added: int = 1
    quantities: list[Quantity] = field(default_factory=list)
    notes: list[str] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"name", "category_id", "last_added", "times_added", "quantities", "notes"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "name": self.name,
            "category_id": self.category_id,
            "last_added": _datetime_to_str(self.last_added),
            "times_added": self.times_added,
            "quantities": [quantity.to_dict() for quantity in self.quantities],
            "notes": list(self.notes),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a history entry from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            name=known["name"],
            category_id=known["category_id"],
            last_added=datetime.fromisoformat(known["last_added"]),
            times_added=known.get("times_added", 1),
            quantities=[Quantity.from_dict(q) for q in known.get("quantities", [])],
            notes=list(known.get("notes", [])),
            extra=extra,
        )


# --- Dishes ----------------------------------------------------------------


@dataclass(slots=True)
class Label:
    """A dish category ("Pasta") or a tag ("Oven"), maintained by admins.

    Both lists use the same shape; which list an entry is in says what it is.
    """

    id: str
    name: str
    emoji: str = ""
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"id", "name", "emoji"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {**self.extra, "id": self.id, "name": self.name, "emoji": self.emoji}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a label from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            name=known["name"],
            emoji=known.get("emoji", ""),
            extra=extra,
        )


@dataclass(slots=True)
class Ingredient:
    """One ingredient of a dish, for example "Flour, 500 g".

    ``category_id`` is the store category used when the ingredient goes on
    the list. ``None`` means: pick it like for a typed item (learned,
    catalogue, "Other").

    ``optional`` marks an ingredient that is only bought when wanted, for
    example one of several sauces to choose from. Like small amounts, it is
    not selected at first in the dish view.
    """

    id: str
    name: str
    quantity: Quantity | None = None
    category_id: str | None = None
    optional: bool = False
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"id", "name", "quantity", "category_id", "optional"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "quantity": self.quantity.to_dict() if self.quantity else None,
            "category_id": self.category_id,
            "optional": self.optional,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an ingredient from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        quantity = known.get("quantity")
        return cls(
            id=known["id"],
            name=known["name"],
            quantity=Quantity.from_dict(quantity) if quantity else None,
            category_id=known.get("category_id"),
            optional=bool(known.get("optional", False)),
            extra=extra,
        )


class DishImageKind(StrEnum):
    """Where the image of a dish comes from."""

    # A file uploaded through the card, stored in /config/dishcart/images.
    UPLOAD = "upload"
    # A link to an image on another site; the browser loads it.
    LINK = "link"


@dataclass(frozen=True, slots=True)
class DishImage:
    """The image of a dish.

    ``ref`` is the image ID (file name without extension) for an upload and
    the http(s) URL for a link.
    """

    kind: DishImageKind
    ref: str

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {"kind": self.kind.value, "ref": self.ref}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an image reference from its stored form."""
        return cls(kind=DishImageKind(data["kind"]), ref=data["ref"])


@dataclass(slots=True)
class Dish:
    """A dish with its ingredients.

    ``category_id`` refers to ``DishcartData.dish_categories`` and
    ``tag_ids`` to ``DishcartData.tags``. Hidden dishes are only shown with
    the "show hidden" filter. The ingredient amounts are for ``portions``
    portions (the base portions); the dish view scales them. ``steps`` is the
    preparation, one text without line breaks per step.
    """

    id: str
    name: str
    created_at: datetime
    updated_at: datetime
    category_id: str | None = None
    tag_ids: list[str] = field(default_factory=list)
    ingredients: list[Ingredient] = field(default_factory=list)
    recipe_url: str | None = None
    note: str | None = None
    hidden: bool = False
    portions: int = DEFAULT_PORTIONS
    image: DishImage | None = None
    steps: list[str] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {
            "id",
            "name",
            "created_at",
            "updated_at",
            "category_id",
            "tag_ids",
            "ingredients",
            "recipe_url",
            "note",
            "hidden",
            "portions",
            "image",
            "steps",
        }
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "created_at": _datetime_to_str(self.created_at),
            "updated_at": _datetime_to_str(self.updated_at),
            "category_id": self.category_id,
            "tag_ids": list(self.tag_ids),
            "ingredients": [ingredient.to_dict() for ingredient in self.ingredients],
            "recipe_url": self.recipe_url,
            "note": self.note,
            "hidden": self.hidden,
            "portions": self.portions,
            "image": self.image.to_dict() if self.image else None,
            "steps": list(self.steps),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a dish from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            name=known["name"],
            created_at=datetime.fromisoformat(known["created_at"]),
            updated_at=datetime.fromisoformat(known["updated_at"]),
            category_id=known.get("category_id"),
            tag_ids=list(known.get("tag_ids", [])),
            ingredients=[
                Ingredient.from_dict(ingredient)
                for ingredient in known.get("ingredients", [])
            ],
            recipe_url=known.get("recipe_url"),
            note=known.get("note"),
            hidden=known.get("hidden", False),
            portions=known.get("portions", DEFAULT_PORTIONS),
            image=DishImage.from_dict(image) if (image := known.get("image")) else None,
            steps=list(known.get("steps", [])),
            extra=extra,
        )


@dataclass(slots=True)
class PurchaseAmount:
    """How much of an item the household usually buys, e.g. milk 1 l.

    Kept per normalised item name; ``name`` is the spelling shown.
    """

    name: str
    quantity: Quantity
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"name", "quantity"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {**self.extra, "name": self.name, "quantity": self.quantity.to_dict()}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an entry from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            name=known["name"],
            quantity=Quantity.from_dict(known["quantity"]),
            extra=extra,
        )


# --- Sync state -----------------------------------------------------------------
# The fields below are filled by bring_sync.py and inbox.py.
# They are part of the format from the start so that version 1.1 already
# describes everything format 1.1 stores.


@dataclass(slots=True)
class BringSnapshotItem:
    """One item of the Bring! list as seen at the last pull."""

    name: str
    completed: bool
    description: str | None = None
    uid: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"name", "completed", "description", "uid"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "name": self.name,
            "completed": self.completed,
            "description": self.description,
            "uid": self.uid,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a snapshot item from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            name=known["name"],
            completed=known["completed"],
            description=known.get("description"),
            uid=known.get("uid"),
            extra=extra,
        )


class OutboxOperation(StrEnum):
    """A change that still has to be sent to Bring!."""

    ADD = "add"
    COMPLETE = "complete"
    REOPEN = "reopen"
    SET_QUANTITY = "set_quantity"
    RENAME = "rename"
    REMOVE = "remove"


@dataclass(slots=True)
class OutboxEntry:
    """One pending change for Bring!, kept until Bring! has accepted it."""

    id: str
    operation: OutboxOperation
    # Item name in Bring! before the change. The name is the identity,
    # because Bring! gives renamed items a new UID.
    name: str
    created_at: datetime
    # New name for RENAME, quantity text for ADD/SET_QUANTITY.
    value: str | None = None
    attempts: int = 0
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"id", "operation", "name", "created_at", "value", "attempts"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "operation": self.operation.value,
            "name": self.name,
            "created_at": _datetime_to_str(self.created_at),
            "value": self.value,
            "attempts": self.attempts,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create an outbox entry from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            operation=OutboxOperation(known["operation"]),
            name=known["name"],
            created_at=datetime.fromisoformat(known["created_at"]),
            value=known.get("value"),
            attempts=known.get("attempts", 0),
            extra=extra,
        )


@dataclass(slots=True)
class BringSyncState:
    """Everything the Bring! mirror needs to remember between restarts."""

    # The to-do entity that snapshot and outbox belong to (since format 1.2).
    # ``None`` until a list is connected for the first time.
    entity_id: str | None = None
    last_snapshot: list[BringSnapshotItem] = field(default_factory=list)
    outbox: list[OutboxEntry] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {"entity_id", "last_snapshot", "outbox"}
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "entity_id": self.entity_id,
            "last_snapshot": [item.to_dict() for item in self.last_snapshot],
            "outbox": [entry.to_dict() for entry in self.outbox],
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create the sync state from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            entity_id=known.get("entity_id"),
            last_snapshot=[
                BringSnapshotItem.from_dict(item)
                for item in known.get("last_snapshot", [])
            ],
            outbox=[OutboxEntry.from_dict(entry) for entry in known.get("outbox", [])],
            extra=extra,
        )


@dataclass(slots=True)
class AlexaInboxState:
    """What the Alexa inbox has already taken over."""

    processed_uids: list[str] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"processed_uids"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {**self.extra, "processed_uids": list(self.processed_uids)}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create the inbox state from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(processed_uids=list(known.get("processed_uids", [])), extra=extra)


@dataclass(slots=True)
class SyncState:
    """Sync state of all connected lists."""

    bring: BringSyncState = field(default_factory=BringSyncState)
    alexa: AlexaInboxState = field(default_factory=AlexaInboxState)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset({"bring", "alexa"})

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "bring": self.bring.to_dict(),
            "alexa": self.alexa.to_dict(),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create the sync state from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            bring=BringSyncState.from_dict(known.get("bring", {})),
            alexa=AlexaInboxState.from_dict(known.get("alexa", {})),
            extra=extra,
        )


# --- Everything together ------------------------------------------------------------


# --- Customer cards ---------------------------------------------------


class CardFormat(StrEnum):
    """Barcode type of a customer card."""

    EAN13 = "ean13"
    EAN8 = "ean8"
    UPCA = "upca"
    CODE128 = "code128"
    CODE39 = "code39"
    ITF = "itf"
    QR = "qr"
    DATAMATRIX = "datamatrix"
    PDF417 = "pdf417"
    AZTEC = "aztec"


class CardColor(StrEnum):
    """Colour of a card tile: names of Home Assistant theme colours.

    The card maps each name to HA's CSS variable (``red`` -> ``--red-color``),
    so Dishcart brings no colours of its own.
    """

    RED = "red"
    PINK = "pink"
    PURPLE = "purple"
    INDIGO = "indigo"
    BLUE = "blue"
    CYAN = "cyan"
    TEAL = "teal"
    GREEN = "green"
    LIME = "lime"
    AMBER = "amber"
    ORANGE = "orange"
    BROWN = "brown"
    GREY = "grey"


@dataclass(slots=True)
class CustomerCard:
    """A customer or loyalty card of the household.

    ``number`` is what the barcode holds, checked against ``format`` in
    ``cards.py``.
    """

    id: str
    name: str
    number: str
    format: CardFormat
    created_at: datetime
    updated_at: datetime
    color: CardColor = CardColor.BLUE
    emoji: str = ""
    note: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {
            "id",
            "name",
            "number",
            "format",
            "color",
            "emoji",
            "note",
            "created_at",
            "updated_at",
        }
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "id": self.id,
            "name": self.name,
            "number": self.number,
            "format": self.format.value,
            "color": self.color.value,
            "emoji": self.emoji,
            "note": self.note,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat(),
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create a card from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            id=known["id"],
            name=known["name"],
            number=known["number"],
            format=CardFormat(known["format"]),
            color=CardColor(known.get("color", CardColor.BLUE)),
            emoji=known.get("emoji", ""),
            note=known.get("note"),
            created_at=datetime.fromisoformat(known["created_at"]),
            updated_at=datetime.fromisoformat(known["updated_at"]),
            extra=extra,
        )


@dataclass(slots=True)
class DishcartData:
    """All data Dishcart stores in ``/config/.storage/dishcart``."""

    items: list[ShoppingItem] = field(default_factory=list)
    store_categories: list[Category] = field(default_factory=list)
    units: list[Unit] = field(default_factory=list)
    # Learned item -> category assignments, keyed by normalised item name
    # (see categories.normalize_name).
    item_categories: dict[str, str] = field(default_factory=dict)
    # Remembered barcodes, keyed by the barcode number (EAN/UPC digits).
    barcodes: dict[str, RememberedBarcode] = field(default_factory=dict)
    # What was added before, keyed by normalised item name.
    item_history: dict[str, ItemHistoryEntry] = field(default_factory=dict)
    sync: SyncState = field(default_factory=SyncState)
    # Dishes and the lists around them (format 1.4).
    dishes: list[Dish] = field(default_factory=list)
    dish_categories: list[Label] = field(default_factory=list)
    tags: list[Label] = field(default_factory=list)
    # Usual purchase amounts, keyed by normalised item name.
    purchase_amounts: dict[str, PurchaseAmount] = field(default_factory=dict)
    # The household's customer cards (format 1.6).
    customer_cards: list[CustomerCard] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    _KNOWN: ClassVar[frozenset[str]] = frozenset(
        {
            "dishes",
            "dish_categories",
            "tags",
            "purchase_amounts",
            "customer_cards",
            "items",
            "store_categories",
            "units",
            "item_categories",
            "barcodes",
            "item_history",
            "sync",
        }
    )

    def to_dict(self) -> dict[str, Any]:
        """Return the stored form."""
        return {
            **self.extra,
            "items": [item.to_dict() for item in self.items],
            "store_categories": [cat.to_dict() for cat in self.store_categories],
            "units": [unit.to_dict() for unit in self.units],
            "item_categories": dict(self.item_categories),
            "barcodes": {
                code: barcode.to_dict() for code, barcode in self.barcodes.items()
            },
            "item_history": {
                key: entry.to_dict() for key, entry in self.item_history.items()
            },
            "sync": self.sync.to_dict(),
            "dishes": [dish.to_dict() for dish in self.dishes],
            "dish_categories": [label.to_dict() for label in self.dish_categories],
            "tags": [label.to_dict() for label in self.tags],
            "purchase_amounts": {
                key: amount.to_dict() for key, amount in self.purchase_amounts.items()
            },
            "customer_cards": [card.to_dict() for card in self.customer_cards],
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Self:
        """Create the data model from its stored form."""
        known, extra = _split_known(data, cls._KNOWN)
        return cls(
            items=[ShoppingItem.from_dict(item) for item in known.get("items", [])],
            store_categories=[
                Category.from_dict(cat) for cat in known.get("store_categories", [])
            ],
            units=[Unit.from_dict(unit) for unit in known.get("units", [])],
            item_categories=dict(known.get("item_categories", {})),
            barcodes={
                code: RememberedBarcode.from_dict(barcode)
                for code, barcode in known.get("barcodes", {}).items()
            },
            item_history={
                key: ItemHistoryEntry.from_dict(entry)
                for key, entry in known.get("item_history", {}).items()
            },
            sync=SyncState.from_dict(known.get("sync", {})),
            dishes=[Dish.from_dict(dish) for dish in known.get("dishes", [])],
            dish_categories=[
                Label.from_dict(label) for label in known.get("dish_categories", [])
            ],
            tags=[Label.from_dict(label) for label in known.get("tags", [])],
            purchase_amounts={
                key: PurchaseAmount.from_dict(amount)
                for key, amount in known.get("purchase_amounts", {}).items()
            },
            customer_cards=[
                CustomerCard.from_dict(card) for card in known.get("customer_cards", [])
            ],
            extra=extra,
        )
