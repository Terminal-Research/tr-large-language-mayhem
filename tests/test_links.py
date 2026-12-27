from unittest.mock import AsyncMock, Mock

import pytest
from aion.core.exceptions import PublicUrlUnavailableError
from aion.core.runtime.public_urls import bind_public_urls, unbind_public_urls
from langchain_core.messages import AIMessage, HumanMessage

from large_language_mayhem import agent

PLAY_URL = "https://games.example.test/agents/large-language-mayhem/game/index.html"


@pytest.fixture
def proxy_url():
    resolver = AsyncMock(return_value=("https://games.example.test", "large-language-mayhem"))
    bind_public_urls(resolver)
    try:
        yield resolver
    finally:
        unbind_public_urls(resolver)


async def test_play_uses_the_stable_interactive_proxy_without_a_model(proxy_url, monkeypatch):
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(side_effect=AssertionError))
    state = await agent.build_graph().compile().ainvoke({"messages": [HumanMessage(content="/PLAY")]})
    assert f"[Play Large Language Mayhem]({PLAY_URL})" in state["messages"][-1].text
    proxy_url.assert_awaited_once_with("deployment", "proxy")


@pytest.mark.parametrize("error", [PublicUrlUnavailableError("internal details"), TimeoutError()])
async def test_no_direct_fallback_or_internal_errors_on_missing_proxy(monkeypatch, error):
    monkeypatch.setattr(agent, "public_url", AsyncMock(side_effect=error))
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(side_effect=AssertionError))
    state = await agent.build_graph().compile().ainvoke({"messages": [HumanMessage(content="play")]})
    result = state["messages"][-1].text
    assert "unavailable" in result and "http" not in result and "internal details" not in result


async def test_natural_language_questions_get_the_live_address(proxy_url, monkeypatch):
    model = Mock(ainvoke=AsyncMock(return_value=AIMessage(content="OK")))
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(return_value=model))
    await agent.build_graph().compile().ainvoke(
        {"messages": [HumanMessage(content="Where can I play?")]}
    )
    assert PLAY_URL in model.ainvoke.await_args.args[0][0].text
