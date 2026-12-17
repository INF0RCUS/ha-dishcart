"""Images of dishes: check, save, find and delete the uploaded files.

Uploaded images live in ``/config/dishcart/images/<image ID>.<ext>``.
The image ID is a random UUID made here; nothing the
browser sends becomes part of a path. All file work runs in the executor.

Rules:

* At most ``MAX_IMAGE_BYTES`` per file.
* Only JPEG, PNG and WebP, recognised by the first bytes of the file (no
  image library needed). The card always sends JPEG.
* Files no dish refers to are removed by ``async_remove_unused``; files
  younger than ``UNUSED_IMAGE_MIN_AGE`` are kept, because the dish editor
  uploads an image before the dish is saved.
"""

from __future__ import annotations

from datetime import timedelta
import logging
from pathlib import Path
import re
import time
import uuid

from homeassistant.core import HomeAssistant

from .const import DATA_DIR_NAME
from .exceptions import ImageTooLargeError, InvalidImageError

_LOGGER = logging.getLogger(__name__)

IMAGES_DIR_NAME = "images"

# A phone photo shrunk by the card is far below this; an original photo may
# be larger and is refused.
MAX_IMAGE_BYTES = 5 * 1024 * 1024

UNUSED_IMAGE_MIN_AGE = timedelta(hours=1)

# Image IDs are UUIDs in hex; anything else is never looked up on disk.
_IMAGE_ID_PATTERN = re.compile(r"^[0-9a-f]{32}$")

# First bytes of the accepted formats, with the file extension to use.
_JPEG_START = b"\xff\xd8\xff"
_PNG_START = b"\x89PNG\r\n\x1a\n"
_RIFF_START = b"RIFF"
_WEBP_MARK = b"WEBP"

CONTENT_TYPES = {
    "jpg": "image/jpeg",
    "png": "image/png",
    "webp": "image/webp",
}


def image_extension(content: bytes) -> str | None:
    """Return the file extension for an accepted image, else ``None``.

    Examples: bytes starting with ``FF D8 FF`` -> ``"jpg"``; a text file ->
    ``None``.
    """
    if content.startswith(_JPEG_START):
        return "jpg"
    if content.startswith(_PNG_START):
        return "png"
    if content.startswith(_RIFF_START) and content[8:12] == _WEBP_MARK:
        return "webp"
    return None


def is_image_id(value: str) -> bool:
    """Return whether ``value`` has the form of an image ID."""
    return _IMAGE_ID_PATTERN.fullmatch(value) is not None


class ImageStore:
    """The uploaded images on disk.

    The IDs of all stored images are kept in memory, so that dish changes
    (which run in the event loop) can check an ID without touching the disk.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        """Work in ``/config/dishcart/images``."""
        self._hass = hass
        self._folder = Path(hass.config.path(DATA_DIR_NAME, IMAGES_DIR_NAME))
        # Image ID -> file extension.
        self._files: dict[str, str] = {}

    async def async_load(self) -> None:
        """Read which images exist. Called once during setup."""
        self._files = await self._hass.async_add_executor_job(self._scan)

    def _scan(self) -> dict[str, str]:
        """Return the stored images (executor)."""
        if not self._folder.is_dir():
            return {}
        files: dict[str, str] = {}
        for path in self._folder.iterdir():
            extension = path.suffix.removeprefix(".")
            if path.is_file() and is_image_id(path.stem) and extension in CONTENT_TYPES:
                files[path.stem] = extension
        return files

    @property
    def image_ids(self) -> set[str]:
        """Return the IDs of all stored images."""
        return set(self._files)

    def has(self, image_id: str) -> bool:
        """Return whether an image with this ID is stored."""
        return image_id in self._files

    def path_for(self, image_id: str) -> Path | None:
        """Return the file of an image, or ``None`` if there is none."""
        extension = self._files.get(image_id)
        if extension is None:
            return None
        return self._folder / f"{image_id}.{extension}"

    def content_type(self, image_id: str) -> str | None:
        """Return the content type of a stored image."""
        extension = self._files.get(image_id)
        return CONTENT_TYPES[extension] if extension else None

    async def async_save(self, content: bytes) -> str:
        """Check and store an uploaded image; return its new ID.

        Raises ``ImageTooLargeError`` or ``InvalidImageError``.
        """
        if len(content) > MAX_IMAGE_BYTES:
            raise ImageTooLargeError
        extension = image_extension(content)
        if extension is None:
            raise InvalidImageError
        image_id = uuid.uuid4().hex
        path = self._folder / f"{image_id}.{extension}"
        await self._hass.async_add_executor_job(self._write, path, content)
        self._files[image_id] = extension
        _LOGGER.debug("Stored image %s", image_id)
        return image_id

    def _write(self, path: Path, content: bytes) -> None:
        """Write a new image file (executor)."""
        self._folder.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)

    async def async_delete(self, image_ids: set[str]) -> None:
        """Delete these images; unknown IDs are ignored."""
        paths = [
            path
            for image_id in image_ids
            if (path := self.path_for(image_id)) is not None
        ]
        for image_id in image_ids:
            self._files.pop(image_id, None)
        if paths:
            await self._hass.async_add_executor_job(self._unlink, paths)
            _LOGGER.debug("Deleted %s images", len(paths))

    def async_schedule_delete(self, image_ids: set[str]) -> None:
        """Delete images in the background (from code in the event loop)."""
        self._hass.async_create_task(
            self.async_delete(image_ids), "dishcart delete images", eager_start=True
        )

    async def async_remove_unused(self, used_ids: set[str]) -> None:
        """Delete images no dish uses, except recent uploads."""
        unused = self.image_ids - used_ids
        if not unused:
            return
        old = await self._hass.async_add_executor_job(self._older_than_min_age, unused)
        await self.async_delete(old)

    def _older_than_min_age(self, image_ids: set[str]) -> set[str]:
        """Return the images whose files are older than the minimum age (executor)."""
        limit = time.time() - UNUSED_IMAGE_MIN_AGE.total_seconds()
        old: set[str] = set()
        for image_id in image_ids:
            path = self.path_for(image_id)
            if path is not None and path.exists() and path.stat().st_mtime < limit:
                old.add(image_id)
        return old

    @staticmethod
    def _unlink(paths: list[Path]) -> None:
        """Remove files; a file that is already gone is fine (executor)."""
        for path in paths:
            path.unlink(missing_ok=True)
