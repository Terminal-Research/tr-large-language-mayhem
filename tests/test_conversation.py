"""Exercise SDK extension verification, graph execution and the A2A response."""

from unittest.mock import AsyncMock, Mock

import pytest
from a2a.server.agent_execution import RequestContext
from a2a.server.context import ServerCallContext
from a2a.types import Message, SendMessageRequest, TaskState, TaskStatusUpdateEvent
from aion.core.config.reader import AionConfigReader
from aion.core.constants.a2a import WELCOME_REQUEST_PAYLOAD_SCHEMA_V1
from aion.core.runtime.context.builder import AionRuntimeContextBuilder
from aion.core.runtime.context.extensions.registry import aion_a2a_extension_registry
from aion.core.runtime.context.registry import AionRuntimeContextRegistry
from aion.langgraph.server.adapter import LangGraphAdapter
from aion.langgraph.server.execution.langgraph_executor import LangGraphExecutor
from aion.server.agent.adapters import ExecutionConfig, StateScope
from aion.server.agent.execution.extensions.registration import register_extensions
from aion.server.agent.execution.scope import clear_execution_scope, init_execution_scope
from google.protobuf.json_format import ParseDict
from langchain_core.messages import AIMessage

from large_language_mayhem import agent, welcome

KEY = "large-language-mayhem"
URL = f"https://games.example.test/agents/{KEY}/game/index.html"


@pytest.fixture
def config():
    config = AionConfigReader().load_and_validate_config().agents[KEY]
    register_extensions(config)
    try:
        assert welcome.URI in {d.uri for d in aion_a2a_extension_registry.get_advertised()}
        yield config
    finally:
        aion_a2a_extension_registry.clear()


def incoming(*, text=None, activate=True):
    parts = [{
        "data": {"type": "welcome-request"},
        "metadata": {welcome.URI: {"schema": WELCOME_REQUEST_PAYLOAD_SCHEMA_V1}},
    }]
    if text:
        parts.append({"text": text})
    request = ParseDict({"message": {
        "messageId": "opening", "contextId": "chat",
        "role": "ROLE_USER", "parts": parts,
        "extensions": [welcome.URI] if activate else [],
    }}, SendMessageRequest())
    return RequestContext(request=request, call_context=ServerCallContext())


async def send(config, monkeypatch, request):
    graph = await LangGraphAdapter().initialize_agent(agent.build_graph(), config)
    context = AionRuntimeContextBuilder.from_request_context(request)
    monkeypatch.setattr(
        AionRuntimeContextRegistry, "aget_current_context", AsyncMock(return_value=context)
    )
    executor = LangGraphExecutor(graph, config)
    scope = ExecutionConfig(context_id=request.context_id, state_scope=StateScope(KEY, "player"))
    init_execution_scope()
    try:
        events = [event async for event in executor.stream(request, scope)]
    finally:
        clear_execution_scope()
    assert events[-1].status.state == TaskState.TASK_STATE_COMPLETED
    replies = []
    for event in events:
        if isinstance(event, Message):
            replies.append(event)
        elif isinstance(event, TaskStatusUpdateEvent) and event.status.HasField("message"):
            replies.append(event.status.message)
    return replies


async def test_welcome_is_a_single_marked_play_link(config, monkeypatch):
    monkeypatch.setattr(agent, "public_url", AsyncMock(return_value=URL))
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(side_effect=AssertionError))
    request = incoming()
    reply, = await send(config, monkeypatch, request)
    assert list(reply.extensions) == [welcome.URI]
    assert URL in reply.parts[0].text and welcome.INTRO in reply.parts[0].text
    assert reply.context_id == request.context_id and reply.task_id == request.task_id
    retry, = await send(config, monkeypatch, incoming())
    assert retry.message_id == reply.message_id


async def test_real_question_takes_precedence_over_welcome(config, monkeypatch):
    model = Mock(ainvoke=AsyncMock(return_value=AIMessage(content="Game answer")))
    monkeypatch.setattr(agent, "aion_chat_openai", Mock(return_value=model))
    reply, = await send(config, monkeypatch, incoming(text="How do I add a computer player?"))
    model.ainvoke.assert_awaited_once()
    assert "How do I add a computer player?" in model.ainvoke.await_args.args[0][-1].text
    assert reply.parts[0].text == "Game answer"
    assert welcome.URI not in reply.extensions


def test_control_data_alone_does_not_activate_welcome(config):
    context = AionRuntimeContextBuilder.from_request_context(incoming(activate=False))
    assert not welcome.requested(context)
