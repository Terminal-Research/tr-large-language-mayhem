"""Run the real graph with the network-facing model replaced."""

from unittest.mock import AsyncMock, Mock

import pytest
import yaml
from aion.core.a2a.extensions.distribution import DistributionExtensionV1
from aion.core.runtime import AionRuntimeContext
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

from large_language_mayhem import agent


def environment(**settings: str) -> AionRuntimeContext:
    payload = DistributionExtensionV1.model_validate({
        "distribution": {
            "id": "chat", "endpointType": "A2A", "identities": [],
            "url": "https://example.test/chat",
        },
        "behavior": {"id": "game", "behaviorKey": "large-language-mayhem", "versionId": "v1"},
        "environment": {
            "id": "demo", "name": "Demo", "projectId": "p", "deploymentId": "d",
            "configurationVariables": settings,
        },
    })
    return AionRuntimeContext(distribution_extension_payload=payload)


def test_composer_default_matches_fallback():
    with open("aion.yaml", encoding="utf-8") as manifest:
        config = yaml.safe_load(manifest)["aion"]["agents"]["large-language-mayhem"]
    field = config["configuration"]["model"]
    assert field["type"] == "llm"
    assert field["default"] == agent.DEFAULT_MODEL == "deepseek/deepseek-v4.1-flash-1214"


@pytest.mark.parametrize("value", [None, "", "   "])
def test_missing_model_uses_default(value):
    config = {} if value is None else {"model": value}
    assert agent._model_id(environment(**config)) == agent.DEFAULT_MODEL
    assert agent._model_id(AionRuntimeContext()) == agent.DEFAULT_MODEL
    assert agent._model_id(None) == agent.DEFAULT_MODEL


async def test_conversation_uses_guide_and_current_environment(monkeypatch):
    model = Mock(ainvoke=AsyncMock(side_effect=[
        AIMessage(content="First reply"), AIMessage(content="Follow-up reply"),
    ]))
    factory = Mock(return_value=model)
    monkeypatch.setattr(agent, "aion_chat_openai", factory)
    graph = agent.build_graph().compile()
    first = await graph.ainvoke(
        {"messages": [HumanMessage(content="How do I add a computer player?")]},
        context=environment(model="  vendor/alternate ", secret="never-share-this"),
    )
    second = await graph.ainvoke(
        {"messages": [*first["messages"], HumanMessage(content="How do I shove or use a card?")]},
        context=environment(),
    )
    assert [call.args[0] for call in factory.call_args_list] == ["vendor/alternate", agent.DEFAULT_MODEL]
    assert [msg.type for msg in second["messages"]] == ["human", "ai", "human", "ai"]
    assert second["messages"][-1].text == "Follow-up reply"
    for call in model.ainvoke.await_args_list:
        system, *history = call.args[0]
        assert isinstance(system, SystemMessage)
        assert "Prabhjot Sodhi" in system.text and agent.REPOSITORY in system.text
        assert "never-share-this" not in system.text
        for fact in ["Red moves with A and D","jumps with Up","computer","Survival","Hold the Hill","Claude"]:
            assert fact in system.text
    assert history == second["messages"][:-1]


async def test_github_command_needs_no_model(monkeypatch):
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(side_effect=AssertionError))
    state = await agent.build_graph().compile().ainvoke(
        {"messages": [HumanMessage(content=" /GitHub ")]},
    )
    assert "Prabhjot Sodhi" in state["messages"][-1].text
    assert "https://github.com/PrabhjotSodhi/large-language-mayhem" in state["messages"][-1].text
