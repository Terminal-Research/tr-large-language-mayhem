# Large Language Mayhem

An Aion discussion agent for [Large Language Mayhem](https://github.com/PrabhjotSodhi/large-language-mayhem) by Prabhjot Sodhi.
Ask about the arenas, modes, player controls, cards and credits.

## Setup

Use Python 3.13 and Poetry 2. Run `poetry install --with test` then `poetry run aion validate --local`
and `poetry run pytest`. To use the Aion model service locally, provide credentials in a private
`.env` using `.env.example`. Start the agent with `poetry run aion serve`.

The agent environment setting `model` defaults to `deepseek/deepseek-v4.1-flash-1214`. You can change it
per behavior in Composer. A request without a configured model uses the same default.
