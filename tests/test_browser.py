"""Play through the nested Aion path with a local signed-in test fixture."""

import socket
import threading
from time import monotonic, sleep

import pytest

pw = pytest.importorskip("playwright.sync_api")
uvicorn = pytest.importorskip("uvicorn")
expect = pw.expect


@pytest.fixture(scope="module")
def browser():
    with pw.sync_playwright() as playwright:
        chromium = playwright.chromium.launch()
        try:
            yield chromium
        finally:
            chromium.close()


@pytest.fixture
def game_url(signed_in):
    config = uvicorn.Config(signed_in, log_level="error", ws="none", lifespan="off")
    server = uvicorn.Server(config)
    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        port = listener.getsockname()[1]
        worker = threading.Thread(target=server.run, kwargs={"sockets": [listener]}, daemon=True)
        worker.start()
        try:
            deadline = monotonic() + 10
            while not server.started:
                assert worker.is_alive() and monotonic() < deadline, "Game server failed to start"
                sleep(0.01)
            yield f"http://127.0.0.1:{port}/agents/large-language-mayhem/game/"
        finally:
            server.should_exit = True
            worker.join(timeout=5)
            assert not worker.is_alive()


@pytest.fixture
def game(request, browser, game_url):
    phone = getattr(request, "param", "") == "phone"
    viewport = {"width": 390, "height": 844} if phone else {"width": 1440, "height": 900}
    page = browser.new_page(viewport=viewport, has_touch=phone, locale="en-US")
    errors = []

    def local_only(route):
        if route.request.url.startswith(game_url):
            route.continue_()
        else:
            errors.append(f"Request escaped the game path: {route.request.url}")
            route.abort()

    page.route("**/*", local_only)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda req: errors.append(req.url))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("response", lambda res: errors.append(res.url) if not res.ok else None)
    page.set_default_timeout(10000)
    try:
        response = page.goto(game_url + "index.html")
        assert response.status == 200
        yield page
        assert not errors
    finally:
        page.close()


def wait_for(game, expression, arg=None):
    # Playwright's wait_for_function can use string eval, which the game's CSP
    # disallows. Read the state once per animation frame without changing CSP.
    deadline = monotonic() + 10
    while not game.evaluate(expression, arg):
        assert monotonic() < deadline, expression
        game.evaluate("new Promise(resolve => requestAnimationFrame(resolve))")


SCENE = "window.mayhem.sceneManager.currentScene"


def press(game, key, condition):
    # These controls are sampled once per game tick. Hold until the game observes
    # the press, then allow a neutral frame before another use of the same key.
    game.keyboard.down(key)
    try:
        wait_for(game, f"() => {{ const s = {SCENE}; return {condition}; }}")
    finally:
        game.keyboard.up(key)
    game.evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")


def title(game):
    wait_for(game, "!!window.mayhem?.sceneManager.currentScene")
    assert game.evaluate(f"{SCENE}.options.map(o => o.id)") == ["versus", "survival", "settings"]
    expect(game.locator("#screen")).to_be_visible()


def test_survival_jump(game):
    title(game)
    press(game, "ArrowDown", "s.selectedIndex === 1")
    press(game, "Enter", "s.runTicks >= 1")
    wait_for(game, f"{SCENE}.players[0].onGround === true")
    press(game, "w", "s.players[0].y < s.startPlayerY - 1")
    assert game.evaluate(f"{SCENE}.runTicks") > 0


def test_local_versus_with_a_computer(game):
    title(game)
    press(game, "Enter", "s.stateByPlayerId?.red === 'unjoined'")
    press(game, "w", "s.stateByPlayerId.red === 'picking'")
    press(game, "w", "s.stateByPlayerId.red === 'ready'")
    press(game, "d", "s.stateByPlayerId.blue === 'computer'")
    press(game, "w", "s.constructor.name.endsWith('ModeSelectScene')")
    press(game, "Enter", "s.constructor.name.endsWith('LevelSelectScene')")
    press(game, "w", "s.matchScene?.players.length === 2")
    assert game.evaluate(f"{SCENE}.matchScene.computerPlayers.length") == 1
    assert game.evaluate(f"{SCENE}.matchScene.mode") == "knockout"
    press(game, "Escape", "s.paused")
