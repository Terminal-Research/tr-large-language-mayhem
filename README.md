# Large Language Mayhem

Play [Large Language Mayhem](https://github.com/PrabhjotSodhi/large-language-mayhem) by Prabhjot Sodhi through Aion and
ask the agent about the arenas, modes, player controls, cards and credits. Climb in Survival or play local Versus with friends and computer opponents. The WebGL game supports up to four players on one device.

Choose Versus and press W twice to join and ready. Press D to add a bot, then W to continue.

## Play from Aion Chat

Open the welcome link or send `/play`. Sign in with Aion when prompted. Send
`/github` for credits and the original repository. Both commands work without a model call.
Try “How do I add a computer player?” or “How do I shove or use a card?” for a discussion grounded in the
[game guide](large_language_mayhem/guide.md). The agent cannot see the board or the player's saved data.

## Host on Aion

1. In Composer, add a GitHub Deployment for [Terminal-Research/tr-large-language-mayhem](https://github.com/Terminal-Research/tr-large-language-mayhem).
   Choose `prod` and the repository root. Both `aion.yaml` and `pyproject.toml` live there.
2. Sync changes and check Runtime → Deployments → Versions. The game link follows **Stable**.
3. Use the `large-language-mayhem` behavior in chat. Its agent environment setting `model` is an Aion
   LLM field. Missing and blank values use `deepseek/deepseek-v4.1-flash-1214`.
   The graph reads this setting on each request. Aion provides the model credentials.

The SDK resolves `public_url("/game/index.html", mode="proxy")` to a signed-in page at
`/agents/large-language-mayhem/game/index.html` on the deployment's interactive origin. There is no
hard-coded host. Without a Stable proxy URL, the agent explains that the link is unavailable.
All game requests require an Aion-verified user account, including direct asset requests.

The [upstream notes](UPSTREAM.md) cover the pinned revision, license and local changes.
Online rooms and music are omitted. There is no Netlify dependency. The checked-in game
runs in the browser without a Node server or per-move model calls.

## Local development

Use Python 3.13 and Poetry 2. Validation and tests run without Aion credentials.

```sh
poetry install --with test,browser
poetry run playwright install --only-shell chromium
poetry run aion validate --local
poetry run pytest -q
```

The [browser tests](tests/test_browser.py) run headless Chromium against the registered
routes on loopback. A pytest fixture supplies signed-in account evidence for these checks only.
Other tests cover rejected callers, A2A welcome requests, model selection with a fake model,
follow-up questions and proxy link discovery. For a faster run, omit the browser group and
run `poetry run pytest --ignore=tests/test_browser.py`.

For live discussion, copy `.env.example` to a private `.env` and supply the Aion credentials
for this agent. Start `poetry run aion serve --port 8000` and use a second terminal.

```sh
poetry run aion chat run --url http://127.0.0.1:8000/agents/large-language-mayhem /github
poetry run aion chat run --url http://127.0.0.1:8000/agents/large-language-mayhem "How do I add a computer player?"
```

Opening the SDK game path directly without verified account evidence returns 403.
To preview just the static client locally, run
`python3 -m http.server 8090 --bind 127.0.0.1 --directory large_language_mayhem/web` and visit
[localhost](http://127.0.0.1:8090/index.html). This preview has no Aion sign-in or chat.

## Release

Work on `main`, run the checks above, then fast-forward `prod` to the tested commit.
Push both branches together. See the [feature spec](specs/game-guide.md) for the task history.
