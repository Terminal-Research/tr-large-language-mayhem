---
name: Large Language Mayhem game and discussion agent
date_created: 2026-12-27
date_started: 2026-12-27
date_completed: 2026-12-27
date_updated: 2026-12-27
---

# Large Language Mayhem game and discussion agent

## 1) Description

A player can ask an Aion agent about Large Language Mayhem and open the playable game from chat.
The same GitHub deployment serves the guide and the browser files through Aion's interactive proxy.

## 1a) Goals

- Answer questions about the arenas, modes, player controls, cards and credits using the original repository.
- Give players the upstream GitHub link and a reliable way to open the signed-in game.
- Support Survival and local Versus with friends or computer players.
- Let each agent environment choose its model.

## 1b) Non-Goals

New game mechanics, online matchmaking infrastructure, shared leaderboards and an agent that takes turns
for the player are outside the initial implementation.

## 1c) Assumptions and Dependencies

- [PrabhjotSodhi/large-language-mayhem](https://github.com/PrabhjotSodhi/large-language-mayhem/tree/0c9534ab991adff82b7d9845f90790022e7a686e) supplies the MIT-licensed client and game documentation.
- [Aion SDK](https://github.com/Terminal-Research/aion-python-sdk/tree/7d9d977f1b9f7d24fb0aed202fb2b2d21add8a80) provides the
  LangGraph adapter, model service, browser caller verification and proxy URL discovery.
- A Stable Aion GitHub deployment must advertise an interactive proxy address for chat links.

## 1d) Constraints

- Only a verified signed-in Aion user can fetch a game page or resource. Workspace membership is optional.
- Keep browser requests relative to the agent path. Serve the client without external scripts or music.
- Read configuration at invocation time. Keep credentials and HTTP headers out of prompts and Git.

## 1e) Risks and Mitigations

- Direct requests can bypass proxy sign-in. Verify each request with the SDK and deny missing evidence.
- An unavailable proxy could lead to an unusable link. Explain the missing link and keep discussion available.
- Upstream versions can change. Pin the game, retain its license and describe the local subset in the guide.

## 1f) Testing and Validation

- Test guide content, model selection and conversation flow without a live model.
- Verify agent discovery, signed-in access, failed verification, asset paths and proxy link generation.
- Exercise the local game using Playwright under a nested agent path. Start Survival and enter a local Versus match with a computer opponent.

[[SPEC-INSTRUCTION]]
Maintain companion notes only on explicit request, in a sibling implementation-notes.html unless Markdown
is requested or customary. Record deviations, tradeoffs, blockers, risks and review context without repeating
the spec. Append new notes and link to relevant sections.
[[/SPEC-INSTRUCTION]]

## 1g) Implementation Notes

The commits below record the implementation and its validation.

**Local verification on 2026-12-27**

- 23 tests passed from a clean Git export, including 2 Chromium tests through the mounted game routes.
  Started Survival and jumped, then added a computer, voted on an arena and paused a two-player Knockout match.
- The SDK validated the manifest locally. The running SDK proxy advertised `large-language-mayhem`,
  served the health check and rejected unsigned requests to the page and script with HTTP 403.
  The chat CLI returned the upstream link and the expected message when no proxy address was available.
- Checked the source archive and wheel against the Python modules, guide, web files and license.
- Tests used a mock model and simulated signed-in account evidence. Live model access and hosted
  sign-in require the target deployment and were outside the local checks.

[[SPEC-INSTRUCTION]]
Freely edit and reorder the plan while all tasks are not started. Mark the first task in progress when
implementation starts. Thereafter append new tasks, preserve existing entries and update statuses in place.
Use "### Subtask <Letter> — <Title> (status: <value>)" and not started, in progress, done or deferred.
Append "- Commit ID: <commit-id>" for every implementation and follow-up commit after committing.
Backfill or correct only commit metadata without rewriting history.
[[/SPEC-INSTRUCTION]]

## 2) Subtasks (incremental)

**Phase 1 — Ship the guide and playable client**

### Subtask A — Build the discussion agent (status: done)

- Commit ID: 464d0819f3022b0d5a2f7ba2ba5f5d8fb076246d

Configure the SDK and LangGraph factory, add a repository-based guide and test per-request model choices
and conversation handling.

### Subtask B — Package the game (status: done)

- Commit ID: 0d4ac81e848583aff498060ee5613a0d57047f8e

Include only the runtime web files, identify the upstream revision and preserve the license.
Use the static browser client with no matchmaking or Netlify dependency. Keep local sound effects.

### Subtask C — Serve the signed-in game from chat (status: done)

- Commit ID: d8d386c5a178c51b7df16948002b29b5e2dc9575

Register the game routes and resolve an interactive play link from the deployed agent.
Test caller checks on every asset, confinement to the game directory and link availability.

### Subtask D — Verify the local player experience (status: done)

- Commit ID: 3701b66a1356495b7ae1b13cf17ff13fc503cc36

Add repeatable Playwright checks, run the installed SDK's validation and document local and hosted use.

## 3) Package Hierarchy + Responsibilities

- `large_language_mayhem/` owns the discussion graph, reference material and web routes.
- `large_language_mayhem/web/` contains the game client.
- `tests/` exercises the graph, server and browser.

## 4) Configuration Model (key decisions)

`aion.agents.large-language-mayhem.configuration.model` is an Aion `llm` field. Missing and blank values use
`deepseek/deepseek-v4.1-flash-1214`. Aion manages model credentials and deployment URLs.

[[SPEC-INSTRUCTION]]
Revise questions freely during planning. Once implementation starts, preserve questions and append new
ones with status open, resolved or deferred. Record a short resolution against each resolved question.
[[/SPEC-INSTRUCTION]]

## 5) Open Questions

No open product questions.

[[SPEC-INSTRUCTION]]
Revise decisions freely during planning. After implementation starts, preserve earlier decisions and
append new ones. For each resolution, record the decision here before marking the question resolved.
[[/SPEC-INSTRUCTION]]

## 6) Q&A (Design Decisions Log)

**2026-12-27 — How does the player get the game?**

The agent returns an interactive proxy URL. The browser loads the local game files, so a play session
can continue without model calls. The game guide is available independently of link discovery.

**2026-12-27 — How can a player open the game before asking a question?**

Respond to the verified Aion welcome request with a play link and a short introduction. Give real
questions precedence. The `/play` and `/github` commands also work without model calls. The game
route accepts signed-in accounts and rejects guests even when the user opens an asset directly.
