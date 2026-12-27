"""Rebuild the checked-in browser bundle from the revision in UPSTREAM.md."""

import json
from pathlib import Path
from shutil import copyfile
from subprocess import run
from sys import argv
from tempfile import TemporaryDirectory

TOOLS = Path(__file__).resolve().parent
WEB = TOOLS.parent / "large_language_mayhem" / "web"


def bundle(work: Path, entry: str) -> None:
    version = run(["esbuild", "--version"], check=True, text=True, capture_output=True).stdout.strip()
    if version != "0.28.2":
        raise SystemExit("Use esbuild 0.28.2 for a reproducible build")
    run([
        "esbuild", entry, "--bundle", "--format=esm", "--platform=browser", "--charset=utf8",
        "--legal-comments=inline", "--outfile=" + str(WEB / "game.js"),
        "--banner:js=/*! Large Language Mayhem by Prabhjot Sodhi. MIT license in LICENSE.txt. */",
    ], cwd=work, check=True)


def replace(source: str, start: str, end: str, replacement: str = "") -> str:
    """Replace one region before a known marker, failing if the upstream layout changes."""
    first = source.index(start)
    last = source.index(end, first + len(start))
    return source[:first] + replacement + source[last:]


def write_assets(repo: Path, work: Path) -> None:
    # A single bundle avoids hundreds of parallel authenticated resource requests.
    assets = {}
    for folder in ("config", "images", "levels", "sfx", "shaders", "sprites"):
        for path in sorted((repo / "data" / folder).rglob("*")):
            if path.suffix in {".json", ".vert", ".frag"}:
                assets[path.relative_to(repo).as_posix()] = path.read_text()
    (work / "assets.js").write_text(
        "const files = " + json.dumps(assets) + ";\n"
        "export async function loadAsset(path) {\n"
        "  if (!Object.hasOwn(files, path)) throw new Error('Missing asset ' + path);\n"
        "  return new Response(files[path]);\n"
        "}\n"
    )


def local_client(path: str, source: str) -> str:
    if path == "main.js":
        source = replace(source, "import { MusicPlayer }", "import { SoundPlayer }")
        source = replace(source, "    menuTrack,", "    claude,")
        source = replace(source, "    fetch('data/music/", "    loadSpriteFile(")
        source = replace(source, "  const musicPlayer =", "  const fullscreen =")
        source = source.replace(", musicPlayer", "")
    elif path == "scenes/title-scene.js":
        source = source.replace("import { openOnlineMenu } from './online-flow.js';", "")
        source = source.replace("  { id: 'online', label: 'Online' },", "")
        source = replace(source, "    if (option.id === 'online')", "    if (option.id === 'versus')")
    elif path == "ui/settings-menu.js":
        source = replace(source, "    { id: 'musicVolume'", "    { id: 'effectsVolume'")
        source = source.replace("settingId === 'musicVolume' || ", "")
    if "fetch(" in source:
        # Preserve the upstream loaders' Response interface without patching window.fetch.
        location = "./assets.js" if path == "main.js" else "../assets.js"
        return ("import { loadAsset } from '" + location + "';\n" +
                source.replace("fetch(", "loadAsset("))
    return source


def build(repo: Path, work: Path) -> None:
    WEB.mkdir(exist_ok=True)
    copyfile(repo / "LICENSE", WEB / "LICENSE.txt")
    html = (repo / "index.html").read_text()
    html = replace(
        html, '    <link rel="manifest"', '    <meta name="theme-color"',
        '    <link rel="license" href="LICENSE.txt" />\n'
        '    <link rel="icon" href="data:," />\n'
        '    <meta name="author" content="Prabhjot Sodhi" />\n',
    )
    html = replace(html, '    <meta property="og:type"', "    <style>")
    (WEB / "index.html").write_text(html.replace("src/main.js", "game.js"))

    write_assets(repo, work)
    for file in sorted((repo / "src").rglob("*.js")):
        if file.name.startswith(("music-", "online-", "room-code-")):
            continue
        name = file.relative_to(repo / "src").as_posix()
        (work / name).parent.mkdir(parents=True, exist_ok=True)
        (work / name).write_text(local_client(name, file.read_text()))
    bundle(work, "main.js")


if __name__ == "__main__":
    with TemporaryDirectory() as folder:
        build(Path(argv[1]).resolve(), Path(folder))
