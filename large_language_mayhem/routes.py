"""Only Aion-verified players may read the game or any of its dependencies."""

from pathlib import Path

from aion.server.auth import get_http_invocation
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import FileResponse

router = APIRouter(prefix="/game")
WEB = Path(__file__).resolve().with_name("web")
ASSETS = {
    "index.html": "text/html",
    "game.js": "text/javascript",
    "LICENSE.txt": "text/plain",
}
HEADERS = {
    "Cache-Control": "private, no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": (
        "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
        "img-src 'self' data: blob:; base-uri 'none'; frame-ancestors 'none'; "
        "worker-src 'none'; form-action 'none'"
    ),
}


@router.api_route("/{path:path}", methods=["GET", "HEAD"], include_in_schema=False)
async def game(request: Request, path: str) -> FileResponse:
    caller = get_http_invocation(request)
    if caller.status == "unavailable":
        raise HTTPException(503, "Aion sign-in verification is unavailable.")
    if not caller.is_authenticated_user:
        raise HTTPException(403, "Open the game through Aion and sign in.")

    name = path or "index.html"
    if name not in ASSETS:
        raise HTTPException(404)
    asset = WEB / name
    if asset.is_symlink() or not asset.is_file():
        raise HTTPException(404)
    return FileResponse(asset, media_type=ASSETS[name], headers=HEADERS)
