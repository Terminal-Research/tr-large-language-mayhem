"""LangGraph entry point for the Large Language Mayhem guide."""

from importlib.resources import files

from aion.core.runtime import AionRuntimeContext
from aion.langgraph.authoring import aion_chat_openai
from langchain_core.messages import AIMessage, SystemMessage
from langgraph.graph import END, START, MessagesState, StateGraph
from langgraph.runtime import Runtime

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


def _model_id(context: AionRuntimeContext | None) -> str:
    environment = context.get_environment() if context else None
    value = environment.get_configuration_variable("model") if environment else None
    return value.strip() if isinstance(value, str) and value.strip() else DEFAULT_MODEL


async def answer(state: MessagesState, runtime: Runtime[AionRuntimeContext]) -> dict:
    history = state["messages"]
    if history and history[-1].text.strip().lower() == "/github":
        return {"messages": [AIMessage(content=f"Large Language Mayhem by Prabhjot Sodhi · {REPOSITORY}")]}

    model = aion_chat_openai(_model_id(runtime.context))
    reply = await model.ainvoke([SystemMessage(content=INSTRUCTIONS), *history])
    return {"messages": [reply]}


def build_graph() -> StateGraph:
    graph = StateGraph(MessagesState, context_schema=AionRuntimeContext)
    graph.add_node("answer", answer)
    graph.add_edge(START, "answer")
    graph.add_edge("answer", END)
    return graph
