"""Handle Aion Chat's explicit welcome intent without calling the model."""

from uuid import NAMESPACE_URL, uuid5

from a2a.types import Message, Part, Role
from aion.core.a2a import A2AOutbox, WelcomeRequestPayload
from aion.core.a2a.extensions.welcome_message import has_user_text
from aion.core.constants.a2a import WELCOME_MESSAGE_EXTENSION_URI_V1 as URI
from aion.core.runtime import AionRuntimeContext
from langchain_core.messages import HumanMessage, RemoveMessage

INTRO = (
    "Climb in Survival or shove your rivals into the sea in local Versus. Ask me about controls, cards or adding a computer player."
)


def requested(context: AionRuntimeContext | None) -> bool:
    return bool(
        context and context.inbox and context.inbox.message
        and context.extensions.is_active(URI)
        and isinstance(context.extensions.get(URI), WelcomeRequestPayload)
        and not has_user_text(context.inbox.message)
    )


def reply(context: AionRuntimeContext, history: list, invitation: str) -> dict:
    request = context.inbox.message
    reply_id = uuid5(NAMESPACE_URL, f"{URI}/large-language-mayhem/{request.context_id}/{request.message_id}")
    message = Message(
        message_id=str(reply_id),
        role=Role.ROLE_AGENT,
        extensions=[URI],
        parts=[Part(text=f"{invitation}\n\n{INTRO}")],
    )
    # The control request isn't a question for the next turn.
    control = history[-1] if history and isinstance(history[-1], HumanMessage) else None
    return {
        "messages": [RemoveMessage(id=control.id)] if control else [],
        "a2a_outbox": A2AOutbox(message=message),
    }
