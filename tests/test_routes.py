"""Test the registered routes through the same nested path as Aion."""

import pytest
from aion.core.principal import Principal
from aion.server.auth import Assurance, HttpCaller, HttpInvocation
from fastapi.testclient import TestClient

from large_language_mayhem import routes

ROOT = "/agents/large-language-mayhem/game/"


def test_unsigned_requests_cannot_read_any_asset(application):
    with TestClient(application) as client:
        for name in ["", *routes.ASSETS]:
            assert client.get(ROOT + name).status_code == 403
            assert client.head(ROOT + name).status_code == 403
        headers = {"X-Forwarded-User": "signed-in", "Authorization": "Bearer unverified"}
        assert client.get(ROOT, headers=headers).status_code == 403


@pytest.mark.parametrize(("caller", "status"), [
    (HttpInvocation("invalid"), 403),
    (HttpInvocation("unavailable"), 503),
    (HttpInvocation("verified"), 403),
    (HttpInvocation("verified", HttpCaller(
        Principal("AnonymousSession", "943b87e9-6c39-44c0-a436-ea9e2c608b17"), Assurance.SESSION,
    )), 403),
    (HttpInvocation("verified", HttpCaller(
        Principal("AionAgentIdentity", "850dccab-4a27-4682-acb8-20e9728f53d6"), Assurance.AGENT_CLIENT,
    )), 403),
])
def test_caller_must_be_a_verified_account(application, monkeypatch, caller, status):
    monkeypatch.setattr(routes, "get_http_invocation", lambda request: caller)
    with TestClient(application) as client:
        assert client.get(ROOT + "index.html").status_code == status
        assert client.get(ROOT + "game.js").status_code == status


def test_assets_are_private_and_load_with_correct_types(signed_in):
    with TestClient(signed_in) as client:
        assert client.get(ROOT).content == (routes.WEB / "index.html").read_bytes()
        assert {f.name for f in routes.WEB.iterdir() if f.is_file()} == set(routes.ASSETS)
        for name, media_type in routes.ASSETS.items():
            response = client.get(ROOT + name)
            assert response.status_code == 200
            assert response.content == (routes.WEB / name).read_bytes()
            assert response.headers["content-type"].split(";")[0] == media_type
            assert response.headers["cache-control"] == "private, no-store"
            assert response.headers["x-content-type-options"] == "nosniff"
            head = client.head(ROOT + name)
            assert head.status_code == 200 and not head.content
            assert int(head.headers["content-length"]) == len(response.content)
        assert client.post(ROOT + "index.html").status_code == 405


def test_route_is_confined_to_known_files(signed_in, tmp_path, monkeypatch):
    with TestClient(signed_in) as client:
        for name in (".env", "guide.md", "%2e%2e%2fguide.md", "%2Fetc/passwd",
                     "game.js%00", "private/index.html", "game.js.map", "..%5Cagent.py"):
            assert client.get(ROOT + name).status_code == 404
        (tmp_path / "game.js").symlink_to(routes.WEB.parent / "agent.py")
        monkeypatch.setattr(routes, "WEB", tmp_path)
        assert client.get(ROOT + "game.js").status_code == 404
        assert client.get(ROOT + "index.html").status_code == 404
