# Large Language Mayhem browser client

[PrabhjotSodhi/large-language-mayhem at 0c9534ab99](https://github.com/PrabhjotSodhi/large-language-mayhem/tree/0c9534ab991adff82b7d9845f90790022e7a686e)
by Prabhjot Sodhi is distributed under the [MIT License](large_language_mayhem/web/LICENSE.txt).
The notice is shipped with the browser files. The original repository also
supplies the facts summarized in [the game guide](large_language_mayhem/guide.md).

The checked-in ES module includes the client, local controls and scenes,
level and sprite definitions, animation poses, sound effects and shaders.
The loaders read embedded game data using the browser's Response interface.
This keeps the startup path to one page and one script.

This edition excludes the online scenes and Netlify rooms service, PWA manifest,
music player and tracks. It keeps local Versus, computer players, Survival,
the controls editor and visual accessibility settings. The upstream README
credits Prabhjot Sodhi with design and direction and Claude with implementation.

## Refresh the browser package

The Aion runtime serves files already in Git. Rebuilding is a maintainer step.
Use Python 3.12 or newer and esbuild 0.28.2. Point the script at the local
upstream source tree for revision `0c9534ab991adff82b7d9845f90790022e7a686e`.

```sh
npm exec --yes --package=esbuild@0.28.2 -- python3 tools/build_client.py /path/to/large-language-mayhem
git diff -- large_language_mayhem/web
```

For an upstream update, review the source and license, check the local edits in
the build script against the new revision, update the guide, then run both
the agent and browser tests.
