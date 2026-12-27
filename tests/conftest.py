"""Local substitute for the account evidence supplied by the Aion gateway."""

import pytest
from aion.core.principal import Principal
from aion.server import app_registry
from aion.server.auth import Assurance, HttpCaller, HttpInvocation
from fastapi import FastAPI

from large_language_mayhem import agent, routes


@pytest.fixture
def application():
    assert agent.routes.router in app_registry.get_routers()
    app = FastAPI()
    app_registry.apply_to_app(app)
    proxy = FastAPI()
    proxy.mount("/agents/large-language-mayhem", app)
    return proxy


@pytest.fixture
def signed_in(application, monkeypatch):
    user = Principal("AionUser", "b08f90e3-4861-408e-a347-e276cceb194e")
    evidence = HttpInvocation("verified", HttpCaller(user, Assurance.ACCOUNT))
    monkeypatch.setattr(routes, "get_http_invocation", lambda request: evidence)
    return application
