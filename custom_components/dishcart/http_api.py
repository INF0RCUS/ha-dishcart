"""HTTP endpoints for dish images.

Images are files, so they do not go over the WebSocket:

* ``POST /api/dishcart/images`` (multipart field ``file``) stores an upload
  and answers ``{"image_id": ...}``. Every signed-in user may upload, because
  every user may edit dishes.
* ``GET /api/dishcart/images/{image_id}`` serves an image to signed-in users.
  An ``<img>`` cannot send a token, so the card asks Home Assistant for a
  signed URL (``auth/sign_path``) first.

Errors are answered with HTTP status 400/404/503 and ``{"code": ...}``, the
same codes the WebSocket API uses.
"""

from __future__ import annotations

from http import HTTPStatus
from typing import TYPE_CHECKING

from aiohttp import BodyPartReader, web
from homeassistant.components.http import KEY_HASS, HomeAssistantView
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .exceptions import (
    DishcartError,
    ImageNotFoundError,
    ImageTooLargeError,
    InvalidImageError,
)
from .images import MAX_IMAGE_BYTES, is_image_id

if TYPE_CHECKING:
    from .images import ImageStore

IMAGES_URL = "/api/dishcart/images"
UPLOAD_FIELD = "file"
ERR_NOT_LOADED = "not_loaded"

# Image IDs are never reused, so a browser may keep an image for long.
_CACHE_HEADERS = {"Cache-Control": "private, max-age=31536000, immutable"}


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the image endpoints (once per Home Assistant)."""
    hass.http.register_view(ImageUploadView())
    hass.http.register_view(ImageView())


def _image_store(hass: HomeAssistant) -> ImageStore | None:
    """Return the image store of the loaded Dishcart entry, if any."""
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        return None
    images: ImageStore = entries[0].runtime_data.images
    return images


def _error(code: str, status: HTTPStatus) -> web.Response:
    """Answer with an error code the card can translate."""
    return web.json_response({"code": code}, status=status)


async def _read_upload(request: web.Request) -> bytes:
    """Read the uploaded file, stopping as soon as it is too large.

    Raises ``InvalidImageError`` for a body that is not multipart or has no
    file field, and ``ImageTooLargeError`` for a file over the limit.
    """
    if not request.content_type.startswith("multipart/"):
        raise InvalidImageError
    reader = await request.multipart()
    while (part := await reader.next()) is not None:
        if not isinstance(part, BodyPartReader) or part.name != UPLOAD_FIELD:
            continue
        content = bytearray()
        while chunk := await part.read_chunk():
            content.extend(chunk)
            if len(content) > MAX_IMAGE_BYTES:
                raise ImageTooLargeError
        return bytes(content)
    raise InvalidImageError


class ImageUploadView(HomeAssistantView):
    """Store an uploaded dish image."""

    url = IMAGES_URL
    name = "api:dishcart:images:upload"

    async def post(self, request: web.Request) -> web.Response:
        """Check and store the file; answer with its image ID."""
        images = _image_store(request.app[KEY_HASS])
        if images is None:
            return _error(ERR_NOT_LOADED, HTTPStatus.SERVICE_UNAVAILABLE)
        try:
            content = await _read_upload(request)
            image_id = await images.async_save(content)
        except DishcartError as err:
            return _error(err.code, HTTPStatus.BAD_REQUEST)
        return self.json({"image_id": image_id})


class ImageView(HomeAssistantView):
    """Serve a stored dish image to signed-in users."""

    url = IMAGES_URL + "/{image_id}"
    name = "api:dishcart:images:get"

    async def get(self, request: web.Request, image_id: str) -> web.StreamResponse:
        """Send the image file."""
        images = _image_store(request.app[KEY_HASS])
        if images is None:
            return _error(ERR_NOT_LOADED, HTTPStatus.SERVICE_UNAVAILABLE)
        path = images.path_for(image_id) if is_image_id(image_id) else None
        content_type = images.content_type(image_id)
        if path is None or content_type is None:
            return _error(ImageNotFoundError.code, HTTPStatus.NOT_FOUND)
        return web.FileResponse(
            path, headers={**_CACHE_HEADERS, "Content-Type": content_type}
        )
