"""LangGraph entry point for the Large Language Mayhem guide."""

from asyncio import timeout
from importlib.resources import files

from aion.core.exceptions import PublicUrlUnavailableError
from aion.core.runtime import AionRuntimeContext, public_url
from aion.langgraph.authoring import A2AOutboxField, aion_chat_openai
from aion.server import app_registry
from langchain_core.messages import AIMessage, SystemMessage
from langgraph.graph import END, START, MessagesState, StateGraph
from langgraph.runtime import Runtime

from large_language_mayhem import routes, welcome

app_registry.add_router(routes.router)

DEFAULT_MODEL = "deepseek/deepseek-v4.1-flash-1214"
REPOSITORY = "https://github.com/PrabhjotSodhi/large-language-mayhem"
GUIDE = files(__package__).joinpath("guide.md").read_text(encoding="utf-8")
INSTRUCTIONS = """You are the Large Language Mayhem game guide. Answer briefly in the player's
language. Use the game notes below as your source of facts. Give practical tips
based on those rules and distinguish this edition from the full upstream game.
For credits or source questions, include the original creator and exact GitHub URL.
If the notes do not cover a detail, say so and point to the repository.
You cannot see a player's screen, use their controls or access their saved game.
Redirect unrelated requests to this game.

""" + GUIDE


class State(MessagesState, total=False):
    a2a_outbox: A2AOutboxField


async def invitation() -> str:
    try:
        # A slow address lookup must not prevent the guide from answering.
        async with timeout(5):
            url = await public_url("/game/index.html", mode="proxy")
    except (PublicUrlUnavailableError, TimeoutError):
        return (
            "The Aion play link for Large Language Mayhem is unavailable. "
            "You can still ask me about the game or try /play again later."
        )
    return f"[Play Large Language Mayhem]({url}) · Sign in with Aion."


def _model_id(context: AionRuntimeContext | None) -> str:
    environment = context.get_environment() if context else None
    value = environment.get_configuration_variable("model") if environment else None
    return value.strip() if isinstance(value, str) and value.strip() else DEFAULT_MODEL


async def answer(state: State, runtime: Runtime[AionRuntimeContext]) -> dict:
    history = state.get("messages", [])
    if welcome.requested(runtime.context):
        return welcome.reply(runtime.context, history, await invitation())

    command = history[-1].text.strip().casefold() if history else ""
    if command == "/github":
        return {"messages": [AIMessage(content=f"Large Language Mayhem by Prabhjot Sodhi · {REPOSITORY}")]}

    play = await invitation()
    if command in {"/play", "play", "play large language mayhem"}:
        return {"messages": [AIMessage(content=play)]}

    prompt = SystemMessage(content=(
        INSTRUCTIONS + "\nFor play or launch requests use this exact invitation. "
        "Never invent a URL or substitute a different play site.\n" + play
    ))
    model = aion_chat_openai(_model_id(runtime.context))
    reply = await model.ainvoke([prompt, *history])
    return {"messages": [reply]}


def build_graph() -> StateGraph:
    graph = StateGraph(State, context_schema=AionRuntimeContext)
    graph.add_node("answer", answer)
    graph.add_edge(START, "answer")
    graph.add_edge("answer", END)
    return graph
