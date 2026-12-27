/*! Large Language Mayhem by Prabhjot Sodhi. MIT license in LICENSE.txt. */

// assets.js
var files = { "data/config/key-mappings.json": '[\n  {\n    "id": "red",\n    "keys": {\n      "left": "KeyA",\n      "right": "KeyD",\n      "jump": "KeyW",\n      "up": "KeyW",\n      "down": "KeyS",\n      "action": "KeyS",\n      "pause": "Escape"\n    }\n  },\n  {\n    "id": "blue",\n    "keys": {\n      "left": "ArrowLeft",\n      "right": "ArrowRight",\n      "jump": "ArrowUp",\n      "up": "ArrowUp",\n      "down": "ArrowDown",\n      "action": "ArrowDown",\n      "pause": "Escape"\n    }\n  }\n]\n', "data/images/entities/player/charge/frames.json": '{\n  "ticksPerFrame": 2,\n  "stages": [\n    [\n      { "x": -4, "height": -2 },\n      { "x": -4, "height": -2 }\n    ],\n    [\n      { "x": -5, "height": -2 },\n      { "x": -3, "height": -2 }\n    ],\n    [\n      { "x": -6, "height": -2 },\n      { "x": -2, "height": -2 }\n    ],\n    [\n      { "x": -7, "y": -1, "height": -2 },\n      { "x": -1, "height": -2 }\n    ]\n  ]\n}\n', "data/images/entities/player/fall/frames.json": '{\n  "ticksPerFrame": 6,\n  "frames": [\n    { "width": 1, "height": -1 },\n    { "width": 2, "height": -1 }\n  ]\n}\n', "data/images/entities/player/hurt/frames.json": '{\n  "ticksPerFrame": 2,\n  "frames": [\n    { "width": 6, "height": -6, "eyes": "closed" },\n    { "x": 1, "width": 5, "height": -5, "eyes": "closed" },\n    { "x": -1, "width": 6, "height": -6, "eyes": "closed" }\n  ]\n}\n', "data/images/entities/player/idle/frames.json": '{ "ticksPerFrame": 30, "frames": [{}, { "width": 1, "height": -1 }] }\n', "data/images/entities/player/jump/frames.json": '{ "ticksPerFrame": 1, "frames": [{ "width": -2, "height": 2 }] }\n', "data/images/entities/player/launched/frames.json": '{\n  "ticksPerFrame": 3,\n  "frames": [\n    { "width": 4, "height": -3 },\n    { "width": -3, "height": 4 },\n    { "x": 1, "width": 3, "height": -2 },\n    { "x": -1, "width": -3, "height": 4 }\n  ]\n}\n', "data/images/entities/player/run/frames.json": '{\n  "ticksPerFrame": 4,\n  "frames": [\n    { "width": 2, "height": -2 },\n    { "y": -2, "width": -1, "height": 1 },\n    { "y": -3, "width": -1, "height": 1 },\n    { "y": -1 }\n  ]\n}\n', "data/images/entities/player/swing/frames.json": '{\n  "ticksPerFrame": 2,\n  "frames": [{ "x": 3, "width": 2, "height": -2 }, { "x": 4, "width": 2, "height": -2 }, { "x": 2 }]\n}\n', "data/images/entities/player/victory/chatgpt.json": '{\n  "ticksPerFrame": 5,\n  "frames": [\n    {},\n    { "width": 2, "height": 2 },\n    { "width": 4, "height": 4, "eyes": "closed" },\n    { "width": 4, "height": 4, "eyes": "closed" },\n    { "width": 2, "height": 2 },\n    { "width": -1, "height": -1 }\n  ]\n}\n', "data/images/entities/player/victory/claude.json": '{\n  "ticksPerFrame": 4,\n  "frames": [\n    { "width": 4, "height": -4 },\n    { "y": -6, "width": -3, "height": 3 },\n    { "y": -11, "width": -2, "height": 2 },\n    { "y": -12, "eyes": "closed" },\n    { "y": -11, "width": -2, "height": 2 },\n    { "y": -6, "width": -3, "height": 3 }\n  ]\n}\n', "data/images/entities/player/victory/deepseek.json": '{\n  "ticksPerFrame": 5,\n  "frames": [\n    { "y": -1 },\n    { "x": 1, "y": -3 },\n    { "x": 2, "y": -4, "eyes": "closed" },\n    { "x": 1, "y": -3 },\n    { "y": -1 },\n    { "x": -1, "y": 0, "width": 2, "height": -2 }\n  ]\n}\n', "data/images/entities/player/victory/gemini.json": '{\n  "ticksPerFrame": 4,\n  "frames": [\n    { "width": 3, "height": -3 },\n    { "y": -2, "width": -4, "height": 6 },\n    { "y": -4, "width": -6, "height": 8 },\n    { "y": -2, "width": -4, "height": 6 },\n    { "width": 2, "height": -2 },\n    {}\n  ]\n}\n', "data/images/entities/player/victory/grok.json": '{\n  "ticksPerFrame": 8,\n  "frames": [\n    {},\n    { "x": 1, "height": -1 },\n    { "x": 2, "width": 1, "height": -2, "eyes": "closed" },\n    { "x": 1, "height": -1 }\n  ]\n}\n', "data/images/entities/player/victory/meta.json": '{\n  "ticksPerFrame": 6,\n  "frames": [\n    { "x": -2, "width": 4, "height": -4 },\n    { "x": -1, "y": -4, "width": -1, "height": 1 },\n    { "x": 2, "width": 4, "height": -4 },\n    { "x": 1, "y": -4, "width": -1, "height": 1 }\n  ]\n}\n', "data/images/entities/player/victory/mistral.json": '{\n  "ticksPerFrame": 4,\n  "frames": [\n    { "width": 3, "height": -3 },\n    { "y": -3, "height": 2 },\n    { "width": 3, "height": -3 },\n    { "y": -3, "height": 2 },\n    { "width": 4, "height": -4 },\n    { "y": -8, "width": -2, "height": 5, "eyes": "closed" },\n    { "y": -8, "width": -2, "height": 5, "eyes": "closed" },\n    { "y": -3 }\n  ]\n}\n', "data/images/entities/player/windup/frames.json": '{ "ticksPerFrame": 1, "frames": [{ "x": -2 }] }\n', "data/levels/bridge.json": '{\n  "name": "Bridge",\n  "background": "bridge",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#585050"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    ".................======.................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "====BB=====.....========.....=====BB====",\n    "....BB............................BB....",\n    "....BB............................BB....",\n    "....BB............................BB....",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 80,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 560,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 272,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 368,\n      "y": 224,\n      "facing": -1\n    }\n  ],\n  "hazards": [{ "type": "bridge-planks", "row": 14 }],\n  "waterLineY": 328,\n  "suddenDeathLineY": 160\n}\n', "data/levels/cave.json": '{\n  "name": "Cave",\n  "background": "cave",\n  "stone": {\n    "light": "#a09088",\n    "mid": "#585050",\n    "dark": "#3e2731"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "......sss......................sss......",\n    ".......s........................s.......",\n    "........................................",\n    ".................sBBBBs.................",\n    ".................sBBBBs.................",\n    "BBs..................................sBB",\n    "BB..........sss..........sss..........BB",\n    ".............s............s.............",\n    "........................................",\n    "....BBsBBs....................sBBsBB....",\n    "....BBsBBs....................sBBsBB....",\n    "........................................",\n    "...............BBsBBBBsBB...............",\n    "...............BBsBBBBsBB...............",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 112,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 528,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 216,\n      "y": 176,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 424,\n      "y": 176,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 144\n}\n', "data/levels/cooling-towers.json": '{\n  "name": "Cooling towers",\n  "background": "cooling-towers",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#585050"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "................========................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "..........BBBB============BBBB..........",\n    "..........BBBB............BBBB..........",\n    ".........sBBBB............BBBBs.........",\n    "..........BBBB............BBBB..........",\n    "BBBBBBBBs.BBBB............BBBB.sBBBBBBBB",\n    "BBBBBBBB..BBBB.....ss.....BBBB..BBBBBBBB",\n    "..........BBBB............BBBB..........",\n    "..........BBBB............BBBB..........",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 80,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 560,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 192,\n      "y": 160,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 448,\n      "y": 160,\n      "facing": -1\n    }\n  ],\n  "hazards": [\n    { "type": "steam-vent", "x": 192, "y": 160, "offsetTicks": 0 },\n    { "type": "steam-vent", "x": 448, "y": 160, "offsetTicks": 120 }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 144\n}\n', "data/levels/harbor.json": '{\n  "name": "Harbor",\n  "background": "harbor",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#585050"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "................========................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    ".....sBBBBsBBBBs.s........sBBBBsBBs.....",\n    ".....sBBBBsBBBB...........sBBBBsBBs.....",\n    ".......s...s................s..s........",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 152,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 488,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 212,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 428,\n      "y": 224,\n      "facing": -1\n    }\n  ],\n  "hazards": [{ "type": "crane" }],\n  "waterLineY": 328,\n  "suddenDeathLineY": 160\n}\n', "data/levels/lighthouse.json": '{\n  "name": "Lighthouse",\n  "background": "lighthouse",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#3e2731"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "................ssssssss................",\n    "..................BBBB..................",\n    "..................BBBB..................",\n    "............ss....BBBB....ss............",\n    "..................BBBB..................",\n    "...s..............BBBB..............s...",\n    "...BBBBBBBB.......BBBB.......BBBBBBBB...",\n    "...BBBBBBBB.......BBBB.......BBBBBBBB...",\n    "..BBBBBBBBBBBBBB..BBBB..BBBBBBBBBBBBBB..",\n    "..BBBBBBBBBBBBBB..BBBB..BBBBBBBBBBBBBB..",\n    "....BBBBBBBBBB....BBBB....BBBBBBBBBB....",\n    "....BBBBBBBBBB....BBBB....BBBBBBBBBB....",\n    "..................BBBB..................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 128,\n      "y": 208,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 512,\n      "y": 208,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 216,\n      "y": 240,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 424,\n      "y": 240,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 128\n}\n', "data/levels/pier.json": '{\n  "name": "Pier",\n  "background": "pier",\n  "stone": {\n    "light": "#e4a672",\n    "mid": "#b86f50",\n    "dark": "#733e39"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "..............ssssssssssss..............",\n    "........................................",\n    "........sss..................sss........",\n    "s......................................s",\n    "........................................",\n    "...ssssssssssssssss..ssssssssssssssss...",\n    "....s.....s.....s......s.....s.....s....",\n    "....s.....s.....s......s.....s.....s....",\n    "..s.s.....s.....s......s.....s.....s.s..",\n    "....s.....s.....s......s.....s.....s....",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 88,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 552,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 248,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 392,\n      "y": 224,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 312,\n  "suddenDeathLineY": 168\n}\n', "data/levels/quarry.json": '{\n  "name": "Quarry",\n  "background": "quarry",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#733e39"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    ".................======.................",\n    "........................................",\n    "....s..............................s....",\n    "..BBBB............................BBBB..",\n    "..BBBBs..........................sBBBB..",\n    "..BBBBBBBB....................BBBBBBBB..",\n    "..BBBBBBBB...s............s...BBBBBBBB..",\n    "..BBBBBBBBBBBB............BBBBBBBBBBBB..",\n    "..BBBBBBBBBBBB.....ss.....BBBBBBBBBBBB..",\n    "..BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB..",\n    "..BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB..",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 128,\n      "y": 192,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 512,\n      "y": 192,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 196,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 444,\n      "y": 224,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 144\n}\n', "data/levels/rooftops.json": '{\n  "name": "Rooftops",\n  "background": "rooftops",\n  "stone": {\n    "light": "#c8c0b8",\n    "mid": "#a09088",\n    "dark": "#585050"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "................BBBBBBBB................",\n    "................BBBBBBBB................",\n    "................sBBBBBBs................",\n    ".................BBBBBB.................",\n    ".......BBBB.....BBBBBBBB...BBBB.........",\n    ".......BBBB.....BBBBBBBB...BBBB.........",\n    ".......sBBs.....sBBBBBBs...sBBs.........",\n    "sBBs....BB.......BBBBBB.....BB......sBBs",\n    ".BB....BBBB.....BBBBBBBB...BBBB......BB.",\n    "BBss...BBBB.....BBBBBBBB...BBBB.....ssBB",\n    "BB.....sBBs.....sBBBBBBs...sBBs.......BB",\n    "sBBs....BB.......BBBBBB.....BB......sBBs",\n    ".BB....BBBB.....BBBBBBBB...BBBB......BB.",\n    "BBss...BBBB.....BBBBBBBB...BBBB.....ssBB",\n    "BB....................................BB"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 160,\n      "y": 192,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 480,\n      "y": 192,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 52,\n      "y": 240,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 588,\n      "y": 240,\n      "facing": -1\n    }\n  ],\n  "bouncePads": [\n    {\n      "x": 20,\n      "y": 234\n    },\n    {\n      "x": 596,\n      "y": 234\n    }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 144\n}\n', "data/levels/server-farm.json": '{\n  "name": "Server farm",\n  "background": "server-farm",\n  "stone": {\n    "light": "#3e8948",\n    "mid": "#265c42",\n    "dark": "#193c3e"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "................========................",\n    "........................................",\n    "........................................",\n    "BB....................................BB",\n    "BB.......======..........======.......BB",\n    "........................................",\n    "........................................",\n    ".................sBBBBs.................",\n    "...BBsBBBBs.......BBBB.......sBBBBsBB...",\n    "...BB.BBBB....................BBBB.BB...",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 192,\n      "y": 176,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 448,\n      "y": 176,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 80,\n      "y": 240,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 560,\n      "y": 240,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 328,\n  "suddenDeathLineY": 128\n}\n', "data/levels/shipyard.json": '{\n  "name": "Shipyard",\n  "background": "shipyard",\n  "stone": {\n    "light": "#b86f50",\n    "mid": "#733e39",\n    "dark": "#3e2731"\n  },\n  "grid": [\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................",\n    "..............============..............",\n    "........................................",\n    "........................................",\n    "........................................",\n    "...========..................========...",\n    "........................................",\n    "........................................",\n    "......ss........................ss......",\n    "......BBBBBBBBBBBBBBBBBBBBBBBBBBBB......",\n    "......BBBBBBBBBBBBBBBBBBBBBBBBBBBB......",\n    "........BBBBBBBBBBBBBBBBBBBBBBBB........",\n    "........BBBBBBBBBBBBBBBBBBBBBBBB........",\n    "..........ssssssssssssssssssss..........",\n    "........................................",\n    "........................................",\n    "........................................",\n    "........................................"\n  ],\n  "spawns": [\n    {\n      "id": "red",\n      "x": 152,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "blue",\n      "x": 488,\n      "y": 224,\n      "facing": -1\n    },\n    {\n      "id": "green",\n      "x": 248,\n      "y": 224,\n      "facing": 1\n    },\n    {\n      "id": "yellow",\n      "x": 392,\n      "y": 224,\n      "facing": -1\n    }\n  ],\n  "waterLineY": 320,\n  "suddenDeathLineY": 184\n}\n', "data/sfx/event-sounds.json": '{\n  "player-jumped": "jump",\n  "player-landed": "land",\n  "player-shoved": {\n    "by": "strength",\n    "light": "hit-light",\n    "medium": "hit-medium",\n    "heavy": "hit-heavy"\n  },\n  "dash-hit": {\n    "by": "strength",\n    "light": "hit-light",\n    "medium": "hit-medium",\n    "heavy": "hit-heavy"\n  },\n  "crab-stomped": "stomp",\n  "card-picked-up": "pickup",\n  "card-played": "card-played",\n  "bomb-exploded": "blast",\n  "rocket-exploded": "blast",\n  "block-broken": "block-broken",\n  "trap-sprung": "trap-sprung",\n  "player-slipped": "slip",\n  "magnet-pulled": "magnet",\n  "spring-jumped": "spring",\n  "player-iced": "freeze",\n  "hill-moved": "hill-move",\n  "bomb-passed": "bomb-pass",\n  "bomb-handed": "bomb-lit",\n  "player-respawned": "respawn",\n  "ice-shattered": "ice-shatter",\n  "player-burned": "burn",\n  "player-pinched": "crab-pinch",\n  "player-fell-in-water": {\n    "by": "splashTier",\n    "small": "splash-small",\n    "medium": "splash-medium",\n    "large": "splash-large"\n  },\n  "round-won": "round-won",\n  "timer-ticked": "timer-tick",\n  "sudden-death-started": "sudden-death",\n  "new-best": "new-best",\n  "menu-moved": "menu-move",\n  "menu-selected": "menu-select",\n  "shove-charging": "shove-charge",\n  "shove-fully-charged": "charge-ping",\n  "shove-clash": "clash",\n  "award-shown": "award",\n  "countdown-beat": {\n    "by": "count",\n    "3": "count-beat",\n    "2": "count-beat",\n    "1": "count-beat",\n    "0": "count-go"\n  },\n  "character-cheered": {\n    "by": "characterName",\n    "claude": "cheer-claude",\n    "meta": "cheer-meta",\n    "chatgpt": "cheer-chatgpt",\n    "gemini": "cheer-gemini",\n    "grok": "cheer-grok",\n    "deepseek": "cheer-deepseek",\n    "mistral": "cheer-mistral"\n  },\n  "steam-vent-hissed": "steam-hiss"\n}\n', "data/sfx/sounds.json": '{\n  "jump": [\n    {\n      "waveform": "square",\n      "startFrequency": 300,\n      "endFrequency": 620,\n      "duration": 0.12,\n      "volume": 0.18\n    }\n  ],\n  "land": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 140,\n      "endFrequency": 60,\n      "duration": 0.1,\n      "volume": 0.3,\n      "noiseVolume": 0.12\n    }\n  ],\n  "stomp": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 260,\n      "endFrequency": 70,\n      "duration": 0.14,\n      "volume": 0.3\n    }\n  ],\n  "pickup": [\n    {\n      "waveform": "square",\n      "startFrequency": 660,\n      "endFrequency": 660,\n      "duration": 0.07,\n      "volume": 0.16\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 990,\n      "endFrequency": 990,\n      "duration": 0.1,\n      "volume": 0.16,\n      "delay": 0.07\n    }\n  ],\n  "card-played": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 400,\n      "endFrequency": 800,\n      "duration": 0.14,\n      "volume": 0.16\n    }\n  ],\n  "blast": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 110,\n      "endFrequency": 30,\n      "duration": 0.5,\n      "volume": 0.35,\n      "noiseVolume": 0.5\n    }\n  ],\n  "block-broken": [\n    {\n      "waveform": "square",\n      "startFrequency": 180,\n      "endFrequency": 60,\n      "duration": 0.18,\n      "volume": 0.12,\n      "noiseVolume": 0.4\n    }\n  ],\n  "trap-sprung": [\n    {\n      "waveform": "sine",\n      "startFrequency": 200,\n      "endFrequency": 900,\n      "duration": 0.22,\n      "volume": 0.25\n    }\n  ],\n  "magnet": [\n    {\n      "waveform": "square",\n      "startFrequency": 180,\n      "endFrequency": 360,\n      "duration": 0.35,\n      "volume": 0.12\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 360,\n      "endFrequency": 180,\n      "duration": 0.35,\n      "volume": 0.12\n    }\n  ],\n  "spring": [\n    {\n      "waveform": "sine",\n      "startFrequency": 220,\n      "endFrequency": 880,\n      "duration": 0.16,\n      "volume": 0.22\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 660,\n      "endFrequency": 440,\n      "duration": 0.1,\n      "volume": 0.12,\n      "delay": 0.14\n    }\n  ],\n  "freeze": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 1800,\n      "endFrequency": 1200,\n      "duration": 0.25,\n      "volume": 0.16,\n      "noiseVolume": 0.15\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 2400,\n      "endFrequency": 2400,\n      "duration": 0.05,\n      "volume": 0.08,\n      "delay": 0.1\n    }\n  ],\n  "ice-shatter": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 2000,\n      "endFrequency": 900,\n      "duration": 0.12,\n      "volume": 0.1,\n      "noiseVolume": 0.2\n    }\n  ],\n  "hill-move": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 520,\n      "endFrequency": 520,\n      "duration": 0.08,\n      "volume": 0.16\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 780,\n      "endFrequency": 780,\n      "duration": 0.12,\n      "volume": 0.16,\n      "delay": 0.09\n    }\n  ],\n  "respawn": [\n    {\n      "waveform": "square",\n      "startFrequency": 330,\n      "endFrequency": 660,\n      "duration": 0.18,\n      "volume": 0.12\n    }\n  ],\n  "bomb-pass": [\n    {\n      "waveform": "square",\n      "startFrequency": 440,\n      "endFrequency": 880,\n      "duration": 0.08,\n      "volume": 0.14\n    }\n  ],\n  "bomb-lit": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 900,\n      "endFrequency": 1400,\n      "duration": 0.3,\n      "volume": 0.06,\n      "noiseVolume": 0.3\n    }\n  ],\n  "slip": [\n    {\n      "waveform": "sine",\n      "startFrequency": 900,\n      "endFrequency": 200,\n      "duration": 0.3,\n      "volume": 0.2\n    }\n  ],\n  "burn": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 300,\n      "endFrequency": 150,\n      "duration": 0.25,\n      "volume": 0.12,\n      "noiseVolume": 0.4\n    }\n  ],\n  "crab-pinch": [\n    {\n      "waveform": "square",\n      "startFrequency": 900,\n      "endFrequency": 500,\n      "duration": 0.05,\n      "volume": 0.2\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 900,\n      "endFrequency": 500,\n      "duration": 0.05,\n      "volume": 0.2,\n      "delay": 0.08\n    }\n  ],\n  "round-won": [\n    {\n      "waveform": "square",\n      "startFrequency": 523,\n      "endFrequency": 523,\n      "duration": 0.12,\n      "volume": 0.18\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 659,\n      "endFrequency": 659,\n      "duration": 0.12,\n      "volume": 0.18,\n      "delay": 0.12\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 784,\n      "endFrequency": 784,\n      "duration": 0.3,\n      "volume": 0.18,\n      "delay": 0.24\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 1568,\n      "endFrequency": 1568,\n      "duration": 0.08,\n      "volume": 0.12,\n      "delay": 0.42\n    }\n  ],\n  "timer-tick": [\n    {\n      "waveform": "square",\n      "startFrequency": 880,\n      "endFrequency": 880,\n      "duration": 0.05,\n      "volume": 0.14\n    }\n  ],\n  "sudden-death": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 160,\n      "endFrequency": 160,\n      "duration": 0.18,\n      "volume": 0.25\n    },\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 120,\n      "endFrequency": 120,\n      "duration": 0.35,\n      "volume": 0.25,\n      "delay": 0.2\n    }\n  ],\n  "new-best": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 784,\n      "endFrequency": 784,\n      "duration": 0.1,\n      "volume": 0.25\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 1047,\n      "endFrequency": 1047,\n      "duration": 0.1,\n      "volume": 0.25,\n      "delay": 0.1\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 1319,\n      "endFrequency": 1319,\n      "duration": 0.25,\n      "volume": 0.25,\n      "delay": 0.2\n    }\n  ],\n  "menu-move": [\n    {\n      "waveform": "square",\n      "startFrequency": 440,\n      "endFrequency": 440,\n      "duration": 0.04,\n      "volume": 0.1\n    }\n  ],\n  "menu-select": [\n    {\n      "waveform": "square",\n      "startFrequency": 520,\n      "endFrequency": 520,\n      "duration": 0.05,\n      "volume": 0.12\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 780,\n      "endFrequency": 780,\n      "duration": 0.08,\n      "volume": 0.12,\n      "delay": 0.05\n    }\n  ],\n  "splash-small": [\n    {\n      "waveform": "sine",\n      "startFrequency": 260,\n      "endFrequency": 120,\n      "duration": 0.3,\n      "volume": 0.1,\n      "noiseVolume": 0.3,\n      "attack": 0.02\n    }\n  ],\n  "splash-medium": [\n    {\n      "waveform": "sine",\n      "startFrequency": 220,\n      "endFrequency": 90,\n      "duration": 0.5,\n      "volume": 0.14,\n      "noiseVolume": 0.45,\n      "attack": 0.03\n    }\n  ],\n  "splash-large": [\n    {\n      "waveform": "sine",\n      "startFrequency": 160,\n      "endFrequency": 50,\n      "duration": 0.8,\n      "volume": 0.25,\n      "noiseVolume": 0.6,\n      "attack": 0.04\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 90,\n      "endFrequency": 35,\n      "duration": 0.6,\n      "volume": 0.3,\n      "attack": 0.01\n    }\n  ],\n  "hit-light": [\n    {\n      "waveform": "sine",\n      "startFrequency": 130,\n      "endFrequency": 60,\n      "duration": 0.14,\n      "volume": 0.28,\n      "attack": 0.004\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 320,\n      "endFrequency": 110,\n      "duration": 0.06,\n      "volume": 0.08,\n      "noiseVolume": 0.22\n    },\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 700,\n      "endFrequency": 250,\n      "duration": 0.14,\n      "volume": 0.04,\n      "noiseVolume": 0.16,\n      "attack": 0.07\n    }\n  ],\n  "hit-medium": [\n    {\n      "waveform": "sine",\n      "startFrequency": 110,\n      "endFrequency": 45,\n      "duration": 0.2,\n      "volume": 0.34,\n      "attack": 0.004\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 280,\n      "endFrequency": 90,\n      "duration": 0.09,\n      "volume": 0.1,\n      "noiseVolume": 0.32\n    },\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 600,\n      "endFrequency": 180,\n      "duration": 0.2,\n      "volume": 0.04,\n      "noiseVolume": 0.22,\n      "attack": 0.1\n    }\n  ],\n  "hit-heavy": [\n    {\n      "waveform": "sine",\n      "startFrequency": 85,\n      "endFrequency": 30,\n      "duration": 0.32,\n      "volume": 0.42,\n      "attack": 0.004\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 240,\n      "endFrequency": 70,\n      "duration": 0.13,\n      "volume": 0.12,\n      "noiseVolume": 0.42\n    },\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 500,\n      "endFrequency": 120,\n      "duration": 0.28,\n      "volume": 0.04,\n      "noiseVolume": 0.3,\n      "attack": 0.14\n    }\n  ],\n  "shove-charge": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 300,\n      "endFrequency": 330,\n      "duration": 0.07,\n      "volume": 0.12,\n      "chargePitch": 1.5\n    }\n  ],\n  "charge-ping": [\n    {\n      "waveform": "sine",\n      "startFrequency": 1320,\n      "endFrequency": 1320,\n      "duration": 0.18,\n      "volume": 0.18\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 1980,\n      "endFrequency": 1980,\n      "duration": 0.24,\n      "volume": 0.12,\n      "delay": 0.05\n    }\n  ],\n  "clash": [\n    {\n      "waveform": "square",\n      "startFrequency": 880,\n      "endFrequency": 700,\n      "duration": 0.16,\n      "volume": 0.14,\n      "noiseVolume": 0.2\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 1320,\n      "endFrequency": 990,\n      "duration": 0.12,\n      "volume": 0.1\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 100,\n      "endFrequency": 50,\n      "duration": 0.16,\n      "volume": 0.3\n    }\n  ],\n  "award": [\n    {\n      "waveform": "square",\n      "startFrequency": 784,\n      "endFrequency": 784,\n      "duration": 0.08,\n      "volume": 0.16\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 988,\n      "endFrequency": 988,\n      "duration": 0.08,\n      "volume": 0.16,\n      "delay": 0.08\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 1319,\n      "endFrequency": 1319,\n      "duration": 0.16,\n      "volume": 0.16,\n      "delay": 0.16\n    }\n  ],\n  "count-beat": [\n    {\n      "waveform": "square",\n      "startFrequency": 440,\n      "endFrequency": 440,\n      "duration": 0.09,\n      "volume": 0.16\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 110,\n      "endFrequency": 70,\n      "duration": 0.1,\n      "volume": 0.25,\n      "noiseVolume": 0.08\n    }\n  ],\n  "count-go": [\n    {\n      "waveform": "square",\n      "startFrequency": 660,\n      "endFrequency": 990,\n      "duration": 0.2,\n      "volume": 0.2\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 140,\n      "endFrequency": 60,\n      "duration": 0.16,\n      "volume": 0.32,\n      "noiseVolume": 0.14\n    }\n  ],\n  "cheer-claude": [\n    {\n      "waveform": "triangle",\n      "startFrequency": 392,\n      "endFrequency": 392,\n      "duration": 0.08,\n      "volume": 0.2\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 523,\n      "endFrequency": 523,\n      "duration": 0.08,\n      "volume": 0.2,\n      "delay": 0.08\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 659,\n      "endFrequency": 659,\n      "duration": 0.08,\n      "volume": 0.2,\n      "delay": 0.16\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 784,\n      "endFrequency": 900,\n      "duration": 0.22,\n      "volume": 0.2,\n      "delay": 0.24\n    }\n  ],\n  "cheer-meta": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 120,\n      "endFrequency": 190,\n      "duration": 0.2,\n      "volume": 0.16,\n      "noiseVolume": 0.1\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 260,\n      "endFrequency": 330,\n      "duration": 0.16,\n      "volume": 0.12,\n      "delay": 0.2\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 330,\n      "endFrequency": 330,\n      "duration": 0.2,\n      "volume": 0.18,\n      "delay": 0.32\n    }\n  ],\n  "cheer-chatgpt": [\n    {\n      "waveform": "sine",\n      "startFrequency": 880,\n      "endFrequency": 880,\n      "duration": 0.06,\n      "volume": 0.2\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 1174,\n      "endFrequency": 1174,\n      "duration": 0.06,\n      "volume": 0.2,\n      "delay": 0.07\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 1568,\n      "endFrequency": 1568,\n      "duration": 0.06,\n      "volume": 0.2,\n      "delay": 0.14\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 1174,\n      "endFrequency": 1760,\n      "duration": 0.18,\n      "volume": 0.18,\n      "delay": 0.21\n    }\n  ],\n  "cheer-gemini": [\n    {\n      "waveform": "square",\n      "startFrequency": 660,\n      "endFrequency": 660,\n      "duration": 0.16,\n      "volume": 0.1\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 990,\n      "endFrequency": 990,\n      "duration": 0.16,\n      "volume": 0.1\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 1320,\n      "endFrequency": 1980,\n      "duration": 0.26,\n      "volume": 0.16,\n      "delay": 0.16\n    }\n  ],\n  "cheer-grok": [\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 1200,\n      "endFrequency": 300,\n      "duration": 0.14,\n      "volume": 0.14\n    },\n    {\n      "waveform": "sawtooth",\n      "startFrequency": 400,\n      "endFrequency": 1400,\n      "duration": 0.18,\n      "volume": 0.14,\n      "delay": 0.14\n    },\n    {\n      "waveform": "square",\n      "startFrequency": 1400,\n      "endFrequency": 1400,\n      "duration": 0.1,\n      "volume": 0.1,\n      "delay": 0.32\n    }\n  ],\n  "cheer-deepseek": [\n    {\n      "waveform": "sine",\n      "startFrequency": 200,\n      "endFrequency": 600,\n      "duration": 0.25,\n      "volume": 0.24\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 300,\n      "endFrequency": 900,\n      "duration": 0.2,\n      "volume": 0.18,\n      "delay": 0.18\n    },\n    {\n      "waveform": "sine",\n      "startFrequency": 900,\n      "endFrequency": 1200,\n      "duration": 0.16,\n      "volume": 0.14,\n      "delay": 0.38\n    }\n  ],\n  "cheer-mistral": [\n    {\n      "waveform": "sine",\n      "startFrequency": 500,\n      "endFrequency": 900,\n      "duration": 0.28,\n      "volume": 0.1,\n      "noiseVolume": 0.3\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 700,\n      "endFrequency": 1050,\n      "duration": 0.1,\n      "volume": 0.18,\n      "delay": 0.24\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 1050,\n      "endFrequency": 1400,\n      "duration": 0.16,\n      "volume": 0.18,\n      "delay": 0.34\n    }\n  ],\n  "steam-hiss": [\n    {\n      "waveform": "sine",\n      "startFrequency": 2600,\n      "endFrequency": 2300,\n      "duration": 0.9,\n      "volume": 0.01,\n      "noiseVolume": 0.12,\n      "attack": 0.25\n    },\n    {\n      "waveform": "triangle",\n      "startFrequency": 90,\n      "endFrequency": 70,\n      "duration": 0.6,\n      "volume": 0.08,\n      "attack": 0.2,\n      "delay": 0.2\n    }\n  ]\n}\n', "data/sfx/voice-blips.json": '{\n  "events": {\n    "player-jumped": { "blip": "jump", "playerField": "playerId" },\n    "player-shoved": { "blip": "hit", "playerField": "targetId" },\n    "dash-hit": { "blip": "hit", "playerField": "playerIds" },\n    "rocket-exploded": { "blip": "hit", "playerField": "playerIds" },\n    "bomb-exploded": { "blip": "hit", "playerField": "playerIds" },\n    "trap-sprung": { "blip": "hit", "playerField": "targetId" },\n    "player-burned": { "blip": "hit", "playerField": "playerId" },\n    "player-pinched": { "blip": "hit", "playerField": "playerId" },\n    "player-fell-in-water": { "blip": "fall", "playerField": "playerId" },\n    "round-won": { "blip": "win", "playerField": "playerId" }\n  },\n  "characters": {\n    "claude": {\n      "jump": [\n        {\n          "waveform": "square",\n          "startFrequency": 520,\n          "endFrequency": 780,\n          "duration": 0.07,\n          "volume": 0.05,\n          "attack": 0.01\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "square",\n          "startFrequency": 676,\n          "endFrequency": 364,\n          "duration": 0.09,\n          "volume": 0.05,\n          "attack": 0.01\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "square",\n          "startFrequency": 780,\n          "endFrequency": 260,\n          "duration": 0.32,\n          "volume": 0.05,\n          "attack": 0.01\n        }\n      ],\n      "win": [\n        {\n          "waveform": "square",\n          "startFrequency": 520,\n          "endFrequency": 520,\n          "duration": 0.08,\n          "volume": 0.05,\n          "attack": 0.01\n        },\n        {\n          "waveform": "square",\n          "startFrequency": 780,\n          "endFrequency": 780,\n          "duration": 0.14,\n          "volume": 0.05,\n          "attack": 0.01,\n          "delay": 0.09\n        }\n      ]\n    },\n    "meta": {\n      "jump": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 170,\n          "endFrequency": 255,\n          "duration": 0.07,\n          "volume": 0.1,\n          "attack": 0.01,\n          "noiseVolume": 0.03\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 221,\n          "endFrequency": 119,\n          "duration": 0.09,\n          "volume": 0.1,\n          "attack": 0.01,\n          "noiseVolume": 0.03\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 255,\n          "endFrequency": 85,\n          "duration": 0.32,\n          "volume": 0.1,\n          "attack": 0.01,\n          "noiseVolume": 0.03\n        }\n      ],\n      "win": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 170,\n          "endFrequency": 170,\n          "duration": 0.08,\n          "volume": 0.1,\n          "attack": 0.01,\n          "noiseVolume": 0.03\n        },\n        {\n          "waveform": "triangle",\n          "startFrequency": 255,\n          "endFrequency": 255,\n          "duration": 0.14,\n          "volume": 0.1,\n          "attack": 0.01,\n          "noiseVolume": 0.03,\n          "delay": 0.09\n        }\n      ]\n    },\n    "chatgpt": {\n      "jump": [\n        {\n          "waveform": "sine",\n          "startFrequency": 440,\n          "endFrequency": 660,\n          "duration": 0.07,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "sine",\n          "startFrequency": 572,\n          "endFrequency": 308,\n          "duration": 0.09,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "sine",\n          "startFrequency": 660,\n          "endFrequency": 220,\n          "duration": 0.32,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "win": [\n        {\n          "waveform": "sine",\n          "startFrequency": 440,\n          "endFrequency": 440,\n          "duration": 0.08,\n          "volume": 0.09,\n          "attack": 0.01\n        },\n        {\n          "waveform": "sine",\n          "startFrequency": 660,\n          "endFrequency": 660,\n          "duration": 0.14,\n          "volume": 0.09,\n          "attack": 0.01,\n          "delay": 0.09\n        }\n      ]\n    },\n    "gemini": {\n      "jump": [\n        {\n          "waveform": "sine",\n          "startFrequency": 900,\n          "endFrequency": 1350,\n          "duration": 0.07,\n          "volume": 0.07,\n          "attack": 0.01\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "sine",\n          "startFrequency": 1170,\n          "endFrequency": 630,\n          "duration": 0.09,\n          "volume": 0.07,\n          "attack": 0.01\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "sine",\n          "startFrequency": 1350,\n          "endFrequency": 450,\n          "duration": 0.32,\n          "volume": 0.07,\n          "attack": 0.01\n        }\n      ],\n      "win": [\n        {\n          "waveform": "sine",\n          "startFrequency": 900,\n          "endFrequency": 900,\n          "duration": 0.08,\n          "volume": 0.07,\n          "attack": 0.01\n        },\n        {\n          "waveform": "sine",\n          "startFrequency": 1350,\n          "endFrequency": 1350,\n          "duration": 0.14,\n          "volume": 0.07,\n          "attack": 0.01,\n          "delay": 0.09\n        }\n      ]\n    },\n    "grok": {\n      "jump": [\n        {\n          "waveform": "sawtooth",\n          "startFrequency": 230,\n          "endFrequency": 345,\n          "duration": 0.07,\n          "volume": 0.04,\n          "attack": 0.01,\n          "noiseVolume": 0.02\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "sawtooth",\n          "startFrequency": 299,\n          "endFrequency": 161,\n          "duration": 0.09,\n          "volume": 0.04,\n          "attack": 0.01,\n          "noiseVolume": 0.02\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "sawtooth",\n          "startFrequency": 345,\n          "endFrequency": 115,\n          "duration": 0.32,\n          "volume": 0.04,\n          "attack": 0.01,\n          "noiseVolume": 0.02\n        }\n      ],\n      "win": [\n        {\n          "waveform": "sawtooth",\n          "startFrequency": 230,\n          "endFrequency": 230,\n          "duration": 0.08,\n          "volume": 0.04,\n          "attack": 0.01,\n          "noiseVolume": 0.02\n        },\n        {\n          "waveform": "sawtooth",\n          "startFrequency": 345,\n          "endFrequency": 345,\n          "duration": 0.14,\n          "volume": 0.04,\n          "attack": 0.01,\n          "noiseVolume": 0.02,\n          "delay": 0.09\n        }\n      ]\n    },\n    "deepseek": {\n      "jump": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 330,\n          "endFrequency": 495,\n          "duration": 0.07,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 429,\n          "endFrequency": 231,\n          "duration": 0.09,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 495,\n          "endFrequency": 165,\n          "duration": 0.32,\n          "volume": 0.09,\n          "attack": 0.01\n        }\n      ],\n      "win": [\n        {\n          "waveform": "triangle",\n          "startFrequency": 330,\n          "endFrequency": 330,\n          "duration": 0.08,\n          "volume": 0.09,\n          "attack": 0.01\n        },\n        {\n          "waveform": "triangle",\n          "startFrequency": 495,\n          "endFrequency": 495,\n          "duration": 0.14,\n          "volume": 0.09,\n          "attack": 0.01,\n          "delay": 0.09\n        }\n      ]\n    },\n    "mistral": {\n      "jump": [\n        {\n          "waveform": "square",\n          "startFrequency": 700,\n          "endFrequency": 1050,\n          "duration": 0.07,\n          "volume": 0.045,\n          "attack": 0.01\n        }\n      ],\n      "hit": [\n        {\n          "waveform": "square",\n          "startFrequency": 910,\n          "endFrequency": 490,\n          "duration": 0.09,\n          "volume": 0.045,\n          "attack": 0.01\n        }\n      ],\n      "fall": [\n        {\n          "waveform": "square",\n          "startFrequency": 1050,\n          "endFrequency": 350,\n          "duration": 0.32,\n          "volume": 0.045,\n          "attack": 0.01\n        }\n      ],\n      "win": [\n        {\n          "waveform": "square",\n          "startFrequency": 700,\n          "endFrequency": 700,\n          "duration": 0.08,\n          "volume": 0.045,\n          "attack": 0.01\n        },\n        {\n          "waveform": "square",\n          "startFrequency": 1050,\n          "endFrequency": 1050,\n          "duration": 0.14,\n          "volume": 0.045,\n          "attack": 0.01,\n          "delay": 0.09\n        }\n      ]\n    }\n  }\n}\n', "data/shaders/composite.frag": "precision mediump float;\n\nuniform sampler2D u_backgroundLayer;\nuniform sampler2D u_gameLayer;\nuniform sampler2D u_uiLayer;\nuniform sampler2D u_glowLayer;\nuniform vec2 u_resolution;\nuniform float u_time;\nuniform float u_waterLine;\nuniform vec2 u_shakeOffset;\nuniform float u_zoomFactor;\nuniform vec2 u_zoomOrigin;\nuniform sampler2D u_seaHeights;\n\nvarying vec2 v_uv;\n\nconst float SEA_COLUMN_COUNT = 80.0;\n\nconst float GLOW_STRENGTH = 0.6;\n\nconst vec3 WATER_TOP_COLOR = vec3(0.16, 0.36, 0.82);\nconst vec3 WATER_DEEP_COLOR = vec3(0.06, 0.16, 0.47);\nconst vec3 CREST_COLOR = vec3(0.72, 0.9, 1.0);\n\nvec4 samplePixel(sampler2D layer, vec2 pixelPosition) {\n  return texture2D(layer, (pixelPosition + 0.5) / u_resolution);\n}\n\n// A fixed 13 tap blur of the glow layer, in game pixels. Only the glow layer is blurred, never the art.\nvec3 glowAt(vec2 pixelPosition) {\n  vec2 center = (pixelPosition + 0.5) / u_resolution;\n  vec2 pixel = 1.0 / u_resolution;\n  vec3 sum = texture2D(u_glowLayer, center).rgb * 0.2;\n  sum += (texture2D(u_glowLayer, center + vec2(pixel.x, 0.0)).rgb + texture2D(u_glowLayer, center - vec2(pixel.x, 0.0)).rgb +\n          texture2D(u_glowLayer, center + vec2(0.0, pixel.y)).rgb + texture2D(u_glowLayer, center - vec2(0.0, pixel.y)).rgb) * 0.1;\n  sum += (texture2D(u_glowLayer, center + pixel * vec2(1.5, 1.5)).rgb + texture2D(u_glowLayer, center + pixel * vec2(-1.5, 1.5)).rgb +\n          texture2D(u_glowLayer, center + pixel * vec2(1.5, -1.5)).rgb + texture2D(u_glowLayer, center + pixel * vec2(-1.5, -1.5)).rgb) * 0.06;\n  sum += (texture2D(u_glowLayer, center + vec2(pixel.x * 3.0, 0.0)).rgb + texture2D(u_glowLayer, center - vec2(pixel.x * 3.0, 0.0)).rgb +\n          texture2D(u_glowLayer, center + vec2(0.0, pixel.y * 3.0)).rgb + texture2D(u_glowLayer, center - vec2(0.0, pixel.y * 3.0)).rgb) * 0.04;\n  return sum;\n}\n\nvec3 sceneColor(vec2 pixelPosition) {\n  vec4 gameColor = samplePixel(u_gameLayer, pixelPosition);\n  return mix(samplePixel(u_backgroundLayer, pixelPosition).rgb, gameColor.rgb, gameColor.a);\n}\n\nvoid main() {\n  vec2 screenPixel = floor(v_uv * u_resolution);\n  vec2 pixelPosition = floor(screenPixel / u_zoomFactor) + u_zoomOrigin - u_shakeOffset;\n  float seaColumn = clamp(floor(pixelPosition.x / u_resolution.x * SEA_COLUMN_COUNT), 0.0, SEA_COLUMN_COUNT - 1.0);\n  float rippleHeight = texture2D(u_seaHeights, vec2((seaColumn + 0.5) / SEA_COLUMN_COUNT, 0.5)).r * 255.0 - 128.0;\n  float surfaceY = u_waterLine + rippleHeight + floor(sin(pixelPosition.x * 0.15 + u_time * 4.8) * 3.0 + 0.5);\n  float depth = pixelPosition.y - surfaceY;\n\n  vec3 color;\n  if (depth < 0.0) {\n    color = sceneColor(pixelPosition);\n  } else if (depth < 2.0) {\n    color = CREST_COLOR;\n  } else {\n    float ripple = floor(sin(pixelPosition.y * 0.45 + u_time * 4.0) * 3.0 + 0.5);\n    vec3 reflection = sceneColor(clamp(vec2(pixelPosition.x + ripple, surfaceY - depth), vec2(0.0), u_resolution - 1.0));\n    color = mix(WATER_TOP_COLOR, WATER_DEEP_COLOR, clamp(depth / 28.0, 0.0, 1.0));\n    color = mix(color, reflection, 0.4 * (1.0 - clamp(depth / 32.0, 0.0, 1.0)));\n    vec4 underwaterGame = samplePixel(u_gameLayer, pixelPosition);\n    color = mix(color, underwaterGame.rgb * WATER_TOP_COLOR * 1.4, underwaterGame.a * 0.5);\n  }\n\n  color += glowAt(pixelPosition) * GLOW_STRENGTH;\n\n  vec4 uiColor = samplePixel(u_uiLayer, screenPixel);\n  color = mix(color, uiColor.rgb, uiColor.a);\n\n  vec2 vignetteOffset = v_uv - 0.5;\n  color *= 1.0 - dot(vignetteOffset, vignetteOffset) * 0.35;\n  gl_FragColor = vec4(color, 1.0);\n}\n", "data/shaders/composite.vert": "attribute vec2 a_position;\nvarying vec2 v_uv;\n\nvoid main() {\n  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);\n  gl_Position = vec4(a_position, 0.0, 1.0);\n}\n", "data/sprites/blocks.json": '{\n  "colors": {\n    ".": null,\n    "l": "#c8c0b8",\n    "m": "#a09088",\n    "d": "#585050",\n    "o": "#3e2731",\n    "W": "#c0cbdc",\n    "G": "#8b9bb4",\n    "M": "#5a6988",\n    "D": "#3a4466",\n    "O": "#181425"\n  },\n  "frames": {\n    "block-big-0": [\n      ".oooooooooooooooooooooooooooo...",\n      "oolllllllllllllllllllllllllllo..",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmdo.",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmddmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmlldmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmlmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmdmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmlddmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmlldmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmlmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "oddddddddddddddddddddddddddddddo",\n      "ooddddddddddddddddddddddddddddoo",\n      ".oooooooooooooooooooooooooooooo."\n    ],\n    "block-big-1": [\n      ".oooooooooooooooooooooooooooooo.",\n      "oollllllllllllllllllllllllllldoo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmddmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmdlmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmddmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmldmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmlddmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmllmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "olmmmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      ".ommmmmmmmmmmmmmmmmmmmmmmmmmmddo",\n      "..oddddddddddddddddddddddddddddo",\n      "...oddddddddddddddddddddddddddoo",\n      "....ooooooooooooooooooooooooooo."\n    ],\n    "block-small-0": [\n      ".oooooooooooooo.",\n      "oolllllllllllloo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmdmmmmmmmdo",\n      "olmmmmlddmmmmmdo",\n      "olmmmmmllmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "ooddddddddddddoo",\n      ".oooooooooooooo."\n    ],\n    "block-small-1": [\n      ".oooooooooooo...",\n      "oollllllllllloo.",\n      "olmmmmmmmmmmmmo.",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmddmmmmmmmdo",\n      "olmmmmlmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "olmmmmmmmmmmmmdo",\n      "ooddddddddddddoo",\n      ".oooooooooooooo."\n    ],\n    "girder-left": [\n      ".OOOOOOOOOOOOOOO",\n      "OWWWWWWWWWWWWWWW",\n      "OGGGGGGGGGGGGGGG",\n      "OMMMMMMMMMMMMMMM",\n      ".OOOOOOOOOOOOOOO",\n      "..ODDDDDDDDDDDDD",\n      "..OMMMMMMMMMMMMM",\n      "..OMWGMWGMMMMMMM",\n      "..OMDDMDDMMMMMMM",\n      "..OMMMMMMMMMMMMM",\n      ".OOOOOOOOOOOOOOO",\n      "OGGGGGGGGGGGGGGG",\n      "OMMMMMMMMMMMMMMM",\n      ".OOOOOOOOOOOOOOO"\n    ],\n    "girder-middle": [\n      "OOOOOOOOOOOOOOOO",\n      "WWWWWWWWWWWWWWWW",\n      "GGGGGGGGGGGGGGGG",\n      "MMMMMMMMMMMMMMMM",\n      "OOOOOOOOOOOOOOOO",\n      "DDDDDDDDDDDDDDDD",\n      "MMMMMMMMMMMMMMMM",\n      "MMMMMMMMMMMMMMMM",\n      "MMMMMMMMMMMMMMMM",\n      "MMMMMMMMMMMMMMMM",\n      "OOOOOOOOOOOOOOOO",\n      "GGGGGGGGGGGGGGGG",\n      "MMMMMMMMMMMMMMMM",\n      "OOOOOOOOOOOOOOOO"\n    ],\n    "girder-right": [\n      "OOOOOOOOOOOOOOO.",\n      "WWWWWWWWWWWWWWWO",\n      "GGGGGGGGGGGGGGGO",\n      "MMMMMMMMMMMMMMMO",\n      "OOOOOOOOOOOOOOO.",\n      "DDDDDDDDDDDDDO..",\n      "MMMMMMMMMMMMMO..",\n      "MMMMMMMWGMWGMO..",\n      "MMMMMMMDDMDDMO..",\n      "MMMMMMMMMMMMMO..",\n      "OOOOOOOOOOOOOOO.",\n      "GGGGGGGGGGGGGGGO",\n      "MMMMMMMMMMMMMMMO",\n      "OOOOOOOOOOOOOOO."\n    ],\n    "chain": [".OOO.", "OWGMO", "OG.DO", "OG.DO", "OMDDO", ".OOO.", ".OGO.", ".OMO."]\n  }\n}\n', "data/sprites/chatgpt.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "h": "#ffffff",\n    "b": "#c0cbdc",\n    "s": "#8b9bb4",\n    "d": "#3a4466"\n  },\n  "frames": {\n    "body": [\n      ".............wwwwww.............",\n      "............woooooow............",\n      "..........wwohhhhhsoww..........",\n      ".........woohbbbbbsdoow.........",\n      "......wwwohhbbbbbsdhhsowww......",\n      ".....wooohbbbbbbbsdhbbsooow.....",\n      "....wosdhbbbbbbbsdhbbbbhhsow....",\n      "...wohsdsbbbbbbsddhbbbbbbbsow...",\n      "..wohbbsdsbbbbbsdhbbbbbbbbbsow..",\n      "..wohbbsddhbbbsdhbbbbbbbbbbsow..",\n      ".wohbbbbsdsbbbsdhbbbbbbbbbbbsow.",\n      ".wohbbbbbsdhbsdssssssssssssssow.",\n      ".wosbbbbbsdsbsdddddddddddddddow.",\n      "..wohbbbbbsdhsddddshhhhhhhhsow..",\n      "..wohbbbbbsdsddddddsbbbbbbbsow..",\n      "..wohbbbbbbsddddddddsbbbbbbsow..",\n      "..wohbbbbbbbsddddddsdhbbbbbsow..",\n      "..wossssssssssddddhsdsbbbbbsow..",\n      ".wodddddddddddddddhbsdhbbbbbsow.",\n      ".wohhhhhhhhhhhhhsdhbsdsbbbbbsow.",\n      ".wosbbbbbbbbbbbsdhbbbsdsbbbbsow.",\n      "..wohbbbbbbbbbbsdhbbbsddhbbsow..",\n      "..wosbbbbbbbbbsdhbbbbbsdsbbsow..",\n      "...wosbbbbbbbsddhbbbbbbsdhsow...",\n      "....wosssbbbbsdhbbbbbbbsdsow....",\n      ".....wooosbbsdhbbbbbbbsooow.....",\n      "......wwwosssdhbbbbbssowww......",\n      ".........woodhbbbbbsoow.........",\n      "..........wwossssssoww..........",\n      "............woooooow............",\n      ".............wwwwww.............",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/claude.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "h": "#f77622",\n    "b": "#d77643",\n    "s": "#be4a2f",\n    "d": "#a22633"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "............w...................",\n      "...........wow....w.............",\n      "..........wosow..wow............",\n      ".........wohssowwosow...ww......",\n      ".......w.wohsdowohdow.wwoow.....",\n      "......wowwohbssoohdowwoohsow....",\n      ".....wosooohbsdohsdooohhdow.....",\n      ".....wohhbohbbbhbsdohhbsdow.....",\n      ".....wosbbhbbbbbbbbhbbsdow......",\n      "..wwwwwohbbbbbbbbbbbbbsdowww....",\n      ".woooooohbbbbbbbbbbbbsdooooow...",\n      "woshhhhhbbbbbbbbbbbbbbbhhhhsow..",\n      ".wosdsbbbbbbbbbbbbbbbbbbssdow...",\n      "..woossbbbbbbbbbbbbbbbbbddow....",\n      "...wwobbbbbbbbbbbbbbbbsdoow.....",\n      "....wwohbbbbbbbbbbbbbbbssoow....",\n      "...woohbbbbbbbbbbbbbbbbbbhsoww..",\n      "..woshssbbbbbbbbbbbbbbbsssssoow.",\n      "...wosddbbbbbbbbbbbbbbbdddddssow",\n      "....wooohbbbbbbbbbbbbsdooooooow.",\n      ".....wohbbbsbbbbbbbbssdowwwwww..",\n      ".....wohbssdbbbsbbbbdsssow......",\n      "....wohssddohbbdbbsdosddow......",\n      "....wohddooohsdohbsdooosow......",\n      "...wosdoowwohsdosbsdowwow.......",\n      "....wooww.wohdowohsdow.w........",\n      ".....ww...wosowwossdow..........",\n      "...........wow..wosow...........",\n      "............w....wow............",\n      "..................w.............",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/deepseek.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "l": "#c0cbdc",\n    "h": "#2ce8f5",\n    "g": "#8b9bb4",\n    "b": "#0099db",\n    "s": "#124e89"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "...........................ww...",\n      "...................w......woow..",\n      "..................wow....wohsow.",\n      ".................wosoww.wohbbsow",\n      "................wohbsoowwohbbsow",\n      "................wosbbhsoohbbsow.",\n      ".................wosbbbhhbbbsow.",\n      "..................wosbbbbbbsow..",\n      "...................wohbbbbsow...",\n      "..........wwwwwww..wohbbbbsow...",\n      ".......wwwooooooowwwohbbbbsow...",\n      ".....wwooohhhhhhsooohbbbbbsow...",\n      "....woohhhbbbbbbbhhhbbbbbbsow...",\n      "...wohhbbbbbbbbbbbbbbbbbbsow....",\n      "..wohbbbbbbbbbbbbbbbbbbbbsow....",\n      ".wohbbbbbbbbbbbbbbbbbbbbsow.....",\n      ".wohbbbbbbbbbbbbbbbbbbbbsow.....",\n      "wohbbbbbbbbbbbbbbbbbbbbbsow.....",\n      "wohbbbbbbbbbbbbbbbbbbbbbsow.....",\n      "wohbbbbbbbbbbbbbbbbbbbbbsow.....",\n      "wohbbbbbbbbbbbbbbbbbbbbbsow.....",\n      "wosbbbbbbbbbbbbbbbbbbbbbsow.....",\n      ".wohbbllllllllllllbbbbbsow......",\n      ".wosllllllllllllllllbbbsow......",\n      "..wogllllllllllllllllbsow.......",\n      "...wogglllllllllllllggow........",\n      "....wooggglllllllgggoow.........",\n      ".....wwooogggggggoooww..........",\n      ".......wwwooooooowww............",\n      "..........wwwwwww...............",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/gemini.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "h": "#2ce8f5",\n    "p": "#b55088",\n    "b": "#0099db",\n    "d": "#68386c",\n    "s": "#124e89"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "................................",\n      "...............ww...............",\n      "..............woow..............",\n      ".............wohsow.............",\n      ".............wohsow.............",\n      "............wohbbsow............",\n      "...........wohbbbbsow...........",\n      "...........wohbbbbsow...........",\n      "..........wohbbbbbbsow..........",\n      ".........wohbbbbbbbbsow.........",\n      "........wohbbbbbbbbbbdow........",\n      "......wwohbbbbbbbbbbppdoww......",\n      "....wwoohbbbbbbbbbbppppdooww....",\n      "..wwoohhbbbbbbbbbbpppppppdooww..",\n      ".woohhbbbbbbbbbbbppppppppppdoow.",\n      "wossbbbbbbbbbbbbppppppppppppddow",\n      ".woossbbbbbbbbbpppppppppppddoow.",\n      "..wwoossbbbbbbppppppppppddooww..",\n      "....wwoosbbbbppppppppppdooww....",\n      "......wwosbbppppppppppdoww......",\n      "........wosppppppppppdow........",\n      ".........wodppppppppdow.........",\n      "..........wodppppppdow..........",\n      "...........wopppppdow...........",\n      "...........wodppppdow...........",\n      "............wodppdow............",\n      ".............wopdow.............",\n      ".............woddow.............",\n      "..............woow..............",\n      "...............ww...............",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/grok.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "l": "#c0cbdc",\n    "h": "#3a4466",\n    "b": "#262b44",\n    "s": "#181425"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "............wwwwwww.............",\n      "..........wwoooooooww...........",\n      "........wwoohhhhhhsooww....ww...",\n      ".......woohhbbbbbbbhsoow..woow..",\n      "......wohhbbbbbbbbbbbhsowwowlow.",\n      ".....wohbbbbbbbbbbbbbbbsoowwwlow",\n      "....wohbbbbbbbbbbbbbbbbbhwwwlow.",\n      "...wohbbbbbbbbbbbbbbbbbbwwwlow..",\n      "...wohbbbbbbbbbbbbbbbbbwwwlow...",\n      "..wohbbbbbbbbbbbbbbbbbwwwlsow...",\n      "..wohbbbbbbbbbbbbbbbbwwwlbsow...",\n      ".wohbbbbbbbbbbbbbbbbwwwlbbbsow..",\n      ".wohbbbbbbbbbbbbbbbwwwlbbbbsow..",\n      ".wohbbbbbbbbbbbbbbwwwlbbbbbsow..",\n      ".wohbbbbbbbbbbbbbwwwlbbbbbbsow..",\n      ".wohbbbbbbbbbbbbwwwlbbbbbbbsow..",\n      ".wohbbbbbbbbbbbwwwlbbbbbbbbsow..",\n      ".wosbbbbbbblbbwwwlbbbbbbbbbsow..",\n      "..wohbbllllbbwwwlbbbbbbbbbsow...",\n      "..wosbbbbbbbwwwlbbbbbbbbbbsow...",\n      "...wohbbbbbwwwlbbbbbbbbbbsow....",\n      "...wosbbbbwwwlbbbbbbbbbbbsow....",\n      "....wosbbwwwlbbbbbbbbbbbsow.....",\n      ".....wohwwwlbbbbbbbbbbbsow......",\n      ".....wowwwlbbbbbbbbbbssow.......",\n      "....wowwwlssbbbbbbbssoow........",\n      "...wolwwlooosssssssooww.........",\n      "....wollowwwoooooooww...........",\n      ".....woow...wwwwwww.............",\n      "......ww........................",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/meta.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "h": "#2ce8f5",\n    "b": "#0099db",\n    "B": "#124e89",\n    "p": "#b55088",\n    "P": "#68386c"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "................................",\n      "......wwwww.........wwwww.......",\n      ".....woooooww.....wwooooow......",\n      "....wohhbbboow...woopppppow.....",\n      "...wohbbbbbbbow.woppppppppow....",\n      "..wohbbbbbbbbbowoppppppppppow...",\n      ".wohbbbBBbbbbbowopppPPPpppppow..",\n      ".wohbbBooobbbbbopppPPoooppppow..",\n      ".wobbbBowwobbboppppPowwoppppow..",\n      "wohbbBow..wobbopppPow..wopppPow.",\n      "wohbbBow..wobopppPPow..wopppPow.",\n      "wohbbBow...woohppPow...wopppPow.",\n      "wohbbBow...wohbbPoow...wopppPow.",\n      "wohbBBow..wohhBBBoPow..woppPPow.",\n      "wohbBBow..wohbBBoPPow..wopPPPow.",\n      ".wobBBBowwohbBBBoPPPowwoppPPow..",\n      ".wobBBBooohhBBBopPPPPoooppPPow..",\n      ".wobbBBbhhhbBBowoPPPPppppPPPow..",\n      "..woBBBbbbBBBBowoPPPPpppPPPow...",\n      "...woBBBBBBBBow.woPPPPPPPPow....",\n      "....woBBBBBoow...wooPPPPPow.....",\n      ".....woooooww.....wwooooow......",\n      "......wwwww.........wwwww.......",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/mistral.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "w": "#ffffff",\n    "y": "#fee761",\n    "a": "#feae34",\n    "f": "#f77622",\n    "r": "#e43b44",\n    "d": "#a22633"\n  },\n  "frames": {\n    "body": [\n      "................................",\n      "................................",\n      "....wwwww...............wwwww...",\n      "...wooooow.............wooooow..",\n      "..woyyyyaow...........woyyyyaow.",\n      "..woyyyyaow...........woyyyyaow.",\n      "..woyyyyaow...........woyyyyaow.",\n      "..woyyyyaowwww.....wwwwoyyyyaow.",\n      "..woyyyyaooooow...woooooyyyyaow.",\n      "..woyaaaayyyyfow.woyyyyyaaaafow.",\n      "..woyaaaaaaaafow.woyaaaaaaaafow.",\n      "..woyaaaaaaaafow.woyaaaaaaaafow.",\n      "..woyaaaaaaaafowwwoyaaaaaaaafow.",\n      "..woyaaaaaaaafoooooyaaaaaaaafow.",\n      "..woafffffffffaaaaafffffffffrow.",\n      "..woafffffffffffffffffffffffrow.",\n      "..woafffffffffffffffffffffffrow.",\n      "..woafffffffffffffffffffffffrow.",\n      "..woaffffrrrrrfffffrrrrrffffrow.",\n      "..wofrrrdooooofrrrdooooofrrrdow.",\n      "..wofrrrdowwwofrrrdowwwofrrrdow.",\n      "..wofrrrdow.wofrrrdow.wofrrrdow.",\n      "..wofrrrdow.wofrrrdow.wofrrrdow.",\n      "..wofrrrdow.wodddddow.wofrrrdow.",\n      "..worddddow..wooooow..worddddow.",\n      "..worddddow...wwwww...worddddow.",\n      "..worddddow...........worddddow.",\n      "..worddddow...........worddddow.",\n      "..wodddddow...........wodddddow.",\n      "...wooooow.............wooooow..",\n      "....wwwww...............wwwww...",\n      "................................"\n    ]\n  }\n}\n', "data/sprites/props.json": '{\n  "colors": {\n    ".": null,\n    "o": "#3e2731",\n    "L": "#c0cbdc",\n    "W": "#ffffff",\n    "G": "#8b9bb4",\n    "R": "#e43b44",\n    "D": "#a22633",\n    "C": "#2ce8f5",\n    "B": "#0099db",\n    "y": "#fee761",\n    "a": "#feae34",\n    "f": "#f77622",\n    "b": "#a09088",\n    "s": "#585050",\n    "l": "#c8c0b8",\n    "k": "#733e39",\n    "m": "#b86f50",\n    "h": "#e4a672",\n    "e": "#be4a2f",\n    "d": "#d77643",\n    "z": "#262b44",\n    "q": "#3a4466",\n    "n": "#5a6988"\n  },\n  "frames": {\n    "rocket-0": [\n      "...........oo.................",\n      "..........oRDo................",\n      ".........oRDDDooooooooooo.....",\n      "........oWWWWWDDWWWWWWWRRoo...",\n      "......yyoLLLLLDDLLCBLLLRRRRo..",\n      "..ffaayyoLLLLLDDLLBBLLLDDDDDo.",\n      "...faayyoLLLLLDDLLLLLLLDDDDDo.",\n      "......yyoGGGGGDDGGGGGGGDDDDo..",\n      "........oGGGGGDDGGGGGGGDDoo...",\n      ".........oDDDDooooooooooo.....",\n      "..........oDDo................",\n      "...........oo................."\n    ],\n    "rocket-1": [\n      "...........oo.................",\n      "..........oRDo................",\n      ".........oRDDDooooooooooo.....",\n      "........oWWWWWDDWWWWWWWRRoo...",\n      "......yyoLLLLLDDLLCBLLLRRRRo..",\n      "....aayyoLLLLLDDLLBBLLLDDDDDo.",\n      "....aayyoLLLLLDDLLLLLLLDDDDDo.",\n      "......yyoGGGGGDDGGGGGGGDDDDo..",\n      "........oGGGGGDDGGGGGGGDDoo...",\n      ".........oDDDDooooooooooo.....",\n      "..........oDDo................",\n      "...........oo................."\n    ],\n    "lamp": [\n      "...oooo...",\n      ".oolllloo.",\n      "ollllllbbo",\n      ".oyyaaaao.",\n      ".oayyyyao.",\n      ".oayyyyao.",\n      ".oayyyyao.",\n      ".oaaaaaao.",\n      "obbbbsssso",\n      ".ooobsooo.",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "...obso...",\n      "..oobsoo..",\n      ".olllbbso.",\n      ".osssssso.",\n      "..oooooo.."\n    ],\n    "crate": [\n      "oooooooooooooooooooooooo",\n      "ohhhhhhhhhhhhhhhhhhhhhko",\n      "ohGmmmmmmmmmmmmmmmmmmGko",\n      "ohmkkkkkkkkkkkkkkkkkkmko",\n      "ohmkmmmmmmmmmmmmmmmhhmko",\n      "ohmkmmmmmmmmmmmmmmhmhmko",\n      "ohmkmmmmmmmmmmmmmhmkhmko",\n      "ohmkkkkkkkkkkkkkhmkkhmko",\n      "ohmkmmmmmmmmmmmhmkmmhmko",\n      "ohmkmmmmmmmmmmhmkmmmhmko",\n      "ohmkmmmmmmmmmhmkmmmmhmko",\n      "ohmkkkkkkkkkhmkkkkkkhmko",\n      "ohmkmmmmmmmhmkmmmmmmhmko",\n      "ohmkmmmmmmhmkmmmmmmmhmko",\n      "ohmkmmmmmhmkmmmmmmmmhmko",\n      "ohmkkkkkhmkkkkkkkkkkhmko",\n      "ohmkmmmhmkmmmmmmmmmmhmko",\n      "ohmkmmhmkmmmmmmmmmmmhmko",\n      "ohmkmhmkmmmmmmmmmmmmhmko",\n      "ohmkhmkkkkkkkkkkkkkkhmko",\n      "ohmkhhhhhhhhhhhhhhhhhmko",\n      "ohGmmmmmmmmmmmmmmmmmmGko",\n      "okkkkkkkkkkkkkkkkkkkkkko",\n      "oooooooooooooooooooooooo"\n    ],\n    "crate-golden": [\n      "oooooooooooooooooooooooo",\n      "oyyyyyyyyyyyyyyyyyyyyydo",\n      "oyGaaaaaaaaaaaaaaaaaaGdo",\n      "oyaddddddddddddddddddado",\n      "oyadaaaaaaaaaaaaaaayyado",\n      "oyadaaaaaaaaaaaaaayayado",\n      "oyadaaaaaaaaaaaaayadyado",\n      "oyadddddddddddddyaddyado",\n      "oyadaaaaaaaaaaayadaayado",\n      "oyadaaaaaaaaaayadaaayado",\n      "oyadaaaaaaaaayadaaaayado",\n      "oyadddddddddyaddddddyado",\n      "oyadaaaaaaayadaaaaaayado",\n      "oyadaaaaaayadaaaaaaayado",\n      "oyadaaaaayadaaaaaaaayado",\n      "oyadddddyaddddddddddyado",\n      "oyadaaayadaaaaaaaaaayado",\n      "oyadaayadaaaaaaaaaaayado",\n      "oyadayadaaaaaaaaaaaayado",\n      "oyadyaddddddddddddddyado",\n      "oyadyyyyyyyyyyyyyyyyyado",\n      "oyGaaaaaaaaaaaaaaaaaaGdo",\n      "oddddddddddddddddddddddo",\n      "oooooooooooooooooooooooo"\n    ],\n    "crane-hook": [\n      "..oooooooooo..",\n      ".oLLLLLLLLLLo.",\n      ".oyyzzyyzzyyo.",\n      ".oyzzyyzzyyzo.",\n      ".ozzyyzzyyzzo.",\n      ".ozyyzzyyzzyo.",\n      ".oqqqqqqqqqqo.",\n      "..oooooooooo..",\n      ".....onno.....",\n      ".....onqo.....",\n      ".....oyao.....",\n      ".oo..oyao.....",\n      "oyao.oyao.....",\n      "oyaooyaao.....",\n      "oyaaaaafo.....",\n      ".oaaaaffo.....",\n      "..offffo......",\n      "...oooo......."\n    ],\n    "shovel-back": [\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "..........oooo..................................",\n      "........ooGGGGo.................................",\n      ".......oLGGGGGGo................................",\n      ".......oLLGGGGGGo...............................",\n      "......oLLLLGGGGGGo..............................",\n      "......oLLLLLGGGGGGo.............................",\n      "......oLLLLLLGGGGGo.............................",\n      "......oLLLLLLLGGGo..............................",\n      ".......oLLLLLLLGnno.............................",\n      "........oLLLLLLnno..............................",\n      ".........oWWLLnnhko.............................",\n      "..........oWWonohhko............................",\n      "...........oo.o.ohhko...........................",\n      ".................ohhko..........................",\n      "..................ohhko.........................",\n      "...................ohhko........................",\n      "....................ohhko.......................",\n      ".....................ohhkooo....................",\n      "......................ohkkkko...................",\n      ".......................ohkkko...................",\n      ".......................ommko....................",\n      ".......................ommo.....................",\n      "........................oo......................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "shovel-smear": [\n      "................................................",\n      ".................oooooooooooooo.................",\n      "................oLLLLLLLLLLLLLLoo...............",\n      "................oLLLLLLLLLLLLLLLLoo.............",\n      "................oLLLLLLLLLLLLLLLLLLoo...........",\n      "................oGGGGGGGGGGLLLLLLLLLLo..........",\n      ".................ooooooooGGGGLLLLLLLLLo.........",\n      ".........................oooGGGLLLLLLLLo........",\n      "............................oGGGGLLLLLLLo.......",\n      ".............................ooGGGLLLLLLLo......",\n      "...............................oGGGLLLLLLLo.....",\n      "................................oGGGLLLLLLLo....",\n      ".................................oGGGLLLLLLo....",\n      ".................................oGGGLLLLLLLo...",\n      "..................................oGGGLLLLLLo...",\n      "..................................oGGGLLLLLLLo..",\n      "..................................oWWWLLLLLLLo..",\n      "..................................oWLLLLLLLLLo..",\n      ".................................onLLLLLLLLLLo..",\n      ".................................onnLLLLLGGGGo..",\n      ".............................oooohnnLGGGGGGGGo..",\n      "....................oo...oooohhhhkknGGGGGGGGGo..",\n      "...................ommooohhhhhkkkkonnGGGGGGGGo..",\n      "...................ommhhhhkkkkooooonoGGGGGGGo...",\n      "...................ommkkkkoooo.....ooGGGoooo....",\n      "...................okkkooo...........ooo........",\n      "....................okko........................",\n      ".....................oo.........................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "shovel-up": [\n      "................................................",\n      ".....................ooo........................",\n      "...................ooLGGoo......................",\n      "..................oLLLGGGGo.....................",\n      ".................oLLLLGGGGGo....................",\n      ".................oLLLLGGGGGo....................",\n      ".................oLLLLGGGGGo....................",\n      ".................oLLLLLGGGGo....................",\n      ".................oLLLLLGGGGo....................",\n      ".................oWWLLLGGGGo....................",\n      ".................oWWLLLGGGGo....................",\n      ".................oWWLLLnnno.....................",\n      "..................oonnnnnno.....................",\n      "....................oohkoo......................",\n      ".....................ohko.......................",\n      ".....................ohko.......................",\n      ".....................ohko.......................",\n      ".....................ohkko......................",\n      ".....................ohhko......................",\n      "......................ohko......................",\n      "......................ohko......................",\n      "......................ohko......................",\n      "......................ohko......................",\n      "......................ohko......................",\n      "......................ohkoo.....................",\n      "......................ohkkko....................",\n      ".....................ommkkko....................",\n      ".....................ommkkko....................",\n      "......................ooooo.....................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "shovel-raised": [\n      "................................................",\n      "................................................",\n      "................................................",\n      "..............oooooo............................",\n      ".............oLGGGGGo...........................",\n      "............oLLGGGGGo...........................",\n      "...........oLLLLGGGGGo..........................",\n      "...........oLLLLGGGGGo..........................",\n      "...........oLLLLLGGGGGo.........................",\n      "...........oLLLLLGGGGGo.........................",\n      "............oLLLLLGGGGGo........................",\n      "............oLLLLLGGGoo.........................",\n      ".............oWLLLLnnno.........................",\n      ".............oWWLnnnoo..........................",\n      ".............oWoonhhko..........................",\n      "..............o..oohko..........................",\n      "..................ohhko.........................",\n      "...................ohko.........................",\n      "...................ohkko........................",\n      "....................ohko........................",\n      "....................ohkko.......................",\n      ".....................ohko.......................",\n      ".....................ohkko......................",\n      "......................ohkoo.....................",\n      "......................ohkoko....................",\n      "......................ohmkkko...................",\n      ".....................ommmkkko...................",\n      "......................ommmoo....................",\n      "......................omoo......................",\n      ".......................o........................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "shovel-forward": [\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      ".....................oo.........................",\n      "....................ommo........................",\n      "...................ommmooo...........ooo........",\n      "...................okkmhhhoooo.....ooWWWoooo....",\n      "...................okkkkkkhhhhooooonoLWLLLLLo...",\n      "...................okkoookkkkkhhhhonnLLLLLLLLo..",\n      "....................oo...ooookkkkhhnLLLLLLLLLo..",\n      ".............................ooooknnGLLLLLLLLo..",\n      ".................................onnGGGGGLLLLo..",\n      ".................................onGGGGGGGGGGo..",\n      "..................................oGGGGGGGGGGo..",\n      "..................................oGGGGGGGGGo...",\n      "...................................oooGGGGGo....",\n      "......................................ooooo.....",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "shovel-down": [\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................",\n      ".......................o........................",\n      "......................oko.......................",\n      ".....................okkko......................",\n      "....................omkkko......................",\n      "...................ommmko.......................",\n      "...................ommhhko......................",\n      "....................ooohkko.....................",\n      ".......................ohko.....................",\n      ".......................ohhko....................",\n      "........................ohkko...................",\n      ".........................ohko...................",\n      "..........................ohko..................",\n      "..........................ohhko.................",\n      "...........................ohkkoo.oo............",\n      "............................ohknnoGGo...........",\n      "............................ohnnGGGGo...........",\n      "...........................onnnGGGGGGo..........",\n      "............................oLLLGGGGGGo.........",\n      "...........................oWLLLLGGGGGo.........",\n      "...........................oWWLLLGGGGGGo........",\n      "............................oLLLLLGGGGGo........",\n      "............................oLLLLLLGGGo.........",\n      ".............................oLLLLLLGGo.........",\n      "..............................oLLLLLGo..........",\n      "..............................oLLLLoo...........",\n      "...............................oooo.............",\n      "................................................",\n      "................................................",\n      "................................................",\n      "................................................"\n    ],\n    "banana-peel": [\n      ".........oo.........",\n      "........okko........",\n      "........oyao........",\n      ".ooo....oyao....ooo.",\n      "okyyo...oyao...oyyko",\n      ".oyaao..oyao..oaayo.",\n      "..oyaao.oyyo.oaayo..",\n      "...oyaaoyyaaoaayo...",\n      "....oooooooooooo...."\n    ],\n    "banana-air-0": [\n      "................",\n      "................",\n      "................",\n      "................",\n      "............oo..",\n      "...........oko..",\n      "..oo.......oyo..",\n      "..okoo....oyao..",\n      "...oayooooyyao..",\n      "....oaayyyyao...",\n      ".....ooaaaoo....",\n      ".......ooo......",\n      "................",\n      "................",\n      "................",\n      "................"\n    ],\n    "banana-air-1": [\n      "................",\n      "................",\n      "........oo......",\n      ".......oko......",\n      "......oao.......",\n      ".....oayo.......",\n      ".....oao........",\n      "....oayo........",\n      "....oayo........",\n      "....oayo........",\n      ".....oyyo.......",\n      ".....oayyoo.....",\n      "......oaayko....",\n      ".......ooooo....",\n      "................",\n      "................"\n    ],\n    "banana-air-2": [\n      "................",\n      "................",\n      "................",\n      "................",\n      "......ooo.......",\n      "....ooaaaoo.....",\n      "...oayyyyaao....",\n      "..oayyooooyao...",\n      "..oayo....ooko..",\n      "..oyo.......oo..",\n      "..oko...........",\n      "..oo............",\n      "................",\n      "................",\n      "................",\n      "................"\n    ],\n    "banana-air-3": [\n      "................",\n      "................",\n      "....ooooo.......",\n      "....okyaao......",\n      ".....ooyyao.....",\n      ".......oyyo.....",\n      "........oyao....",\n      "........oyao....",\n      "........oyao....",\n      "........oao.....",\n      ".......oyao.....",\n      ".......oao......",\n      "......oko.......",\n      "......oo........",\n      "................",\n      "................"\n    ]\n  }\n}\n' };
async function loadAsset(path) {
  if (!Object.hasOwn(files, path)) throw new Error("Missing asset " + path);
  return new Response(files[path]);
}

// engine/config.js
var SCREEN_WIDTH = 640;
var SCREEN_HEIGHT = 360;
var TICK_RATE = 60;
var TIMER_URGENT_SECONDS = 5;
var TIME_LOW_SECONDS = 10;
var TILE_SIZE = 16;
var LEVEL_COLUMNS = 40;
var LEVEL_ROWS = 23;
var SEA_COLUMN_COUNT = 80;
var SEA_COLUMN_WIDTH = SCREEN_WIDTH / SEA_COLUMN_COUNT;
var HITSTOP_TICKS = { light: 3, medium: 4, heavy: 6 };
var IMPACT_EFFECTS = {
  light: { shakePixels: 2, shakeTicks: 8, sparkCount: 6, sparkSpeed: 3 },
  medium: { shakePixels: 3, shakeTicks: 10, sparkCount: 10, sparkSpeed: 4 },
  heavy: { shakePixels: 4, shakeTicks: 12, sparkCount: 16, sparkSpeed: 5 }
};
var CHARGED_SHOVE_EXTRA_SPARKS = 6;
var CHARGED_SHOVE_EXTRA_SPARK_SPEED = 2;
var LAUNCH_TRAIL_STRENGTHS = ["medium", "heavy"];
var LAUNCH_TRAIL_MIN_SPEED = 2.5;
var SPLASH_MEDIUM_FALL_SPEED = 8;
var SPLASH_TIERS = {
  small: { dropletCount: 12, dropletSpeed: 4.5, rippleImpulse: 6 },
  medium: { dropletCount: 18, dropletSpeed: 5.5, rippleImpulse: 9 },
  large: { dropletCount: 28, dropletSpeed: 7.5, rippleImpulse: 12 }
};
var SPLASH_DROPLET_GRAVITY = 0.25;
var SHOVE_WINDUP_TICKS = 2;
var SHOVE_MAX_CHARGE_TICKS = 30;
var SHOVE_MAX_KNOCKBACK_MULTIPLIER = 1.6;
var SHOVE_CHARGE_WALK_MULTIPLIER = 0.25;
var SHOVE_HIT_ZONE_WIDTH = 16;
var SHOVE_HIT_ZONE_HEIGHT = 20;
var SHOVE_CHARGE_REPORT_INTERVAL_TICKS = 4;
var SHOVE_CLASH_WINDOW_TICKS = 3;
var SHOVE_CLASH_BOUNCE_VELOCITY_X = 3;
var SHOVE_CLASH_CHARGE_MARGIN = 0.2;
var SHOVE_CLASH_WIN_KNOCKBACK_MULTIPLIER = 0.5;
var HEAT_KNOCKBACK_STEP = 0.25;
var HEAT_KNOCKBACK_MAX_MULTIPLIER = 2;
var HEAT_GLOW_COLORS = ["#feae34", "#f77622", "#e43b44"];
var KNOCKOUT_SLOWMO_TICKS = 60;
var KNOCKOUT_SLOWMO_STEP_INTERVAL = 2;
var KNOCKOUT_ZOOM = 2;
var KNOCKOUT_ZOOM_IN_TICKS = 12;
var KNOCKOUT_ZOOM_OUT_TICKS = 20;
var ROUND_COUNTDOWN_BEATS = 3;
var ROUND_COUNTDOWN_BEAT_TICKS = 28;
var ROUND_COUNTDOWN_TICKS = ROUND_COUNTDOWN_BEATS * ROUND_COUNTDOWN_BEAT_TICKS;
var ROUND_GO_TICKS = 30;
var CALLOUT_CAUSE_TICKS = 90;
var CALLOUT_TICKS = 60;
var AWARD_FIRST_DELAY_TICKS = 45;
var AWARD_INTERVAL_TICKS = 40;
var AWARD_POP_TICKS = 8;
var CLUTCH_SECONDS = 3;
var MODIFIER_EVERY_N_ROUNDS = 3;
var MODIFIER_PICK_TICKS = 600;
var BANANA_RAIN_WARNING_TICKS = 60;
var ROUND_MODIFIERS = {
  lowGravity: { name: "Low gravity", gravityMultiplier: 0.6 },
  slipperyFloors: { name: "Slippery floors", groundAccelerationMultiplier: 0.2 },
  bananaRain: { name: "Banana rain", bananaRainIntervalTicks: 150 },
  fastCrates: { name: "Fast crates", crateDelayMultiplier: 0.25 }
};
var CRANE_FIRST_SWING_TICKS = 600;
var CRANE_WARNING_TICKS = 60;
var CRANE_SWING_TICKS = 120;
var CRANE_REST_TICKS = 120;
var CRANE_PATH_START_X = 32;
var CRANE_PATH_END_X = 608;
var CRANE_PATH_BOTTOM_Y = 240;
var CRANE_PATH_DIP = 90;
var CRANE_HOOK_WIDTH = 14;
var CRANE_HOOK_HEIGHT = 18;
var CRANE_KNOCKBACK_VELOCITY_X = 9;
var CRANE_KNOCKBACK_VELOCITY_Y = -5;
var STEAM_VENT_REST_TICKS = 150;
var STEAM_VENT_WARNING_TICKS = 60;
var STEAM_VENT_BLAST_TICKS = 30;
var STEAM_VENT_WIDTH = 24;
var STEAM_VENT_BLAST_HEIGHT = 96;
var STEAM_VENT_LAUNCH_VELOCITY = -13;
var BRIDGE_PLANK_FIRST_CRACK_TICKS = 900;
var BRIDGE_PLANK_CRACK_INTERVAL_TICKS = 45;
var BRIDGE_PLANK_CRACK_TICKS = 60;
var BRIDGE_PLANK_FALL_GRAVITY = 0.4;
var BRIDGE_PLANK_FALL_VISIBLE_TICKS = 90;
var GOLDEN_CRATE_AFTER_TICKS = 1200;
var CARD_CRATE_WEIGHTS = {
  dash: 1,
  rocket: 1,
  bouncePad: 1,
  bomb: 1,
  banana: 1,
  magnet: 1,
  springShoes: 1,
  freeze: 1
};
var MAGNET_TICKS = 60;
var MAGNET_PULL_SPEED = 3;
var MAGNET_STOP_DISTANCE = 20;
var SPRING_SHOES_JUMPS = 3;
var SPRING_SHOES_HEIGHT_MULTIPLIER = 2;
var ICE_SHOT_SPEED = 5;
var ICE_SHOT_LIFETIME_TICKS = 120;
var FREEZE_TICKS = 60;
var FROZEN_KNOCKBACK_DECAY = 0.15;
var HILL_ROUND_TICKS = 1800;
var HILL_ZONE_MOVE_TICKS = 600;
var HILL_ZONE_WIDTH = 64;
var HILL_ZONE_HEIGHT = 40;
var HILL_RESPAWN_TICKS = 120;
var BOMB_FUSE_MIN_TICKS = 360;
var BOMB_FUSE_MAX_TICKS = 720;
var BOMB_PASS_BACK_TICKS = 60;

// engine/game-loop.js
var MAX_CATCH_UP_MILLISECONDS = 250;
function createGameLoop({ tickRate, update, render }) {
  const tickDurationMilliseconds = 1e3 / tickRate;
  let accumulatedMilliseconds = 0;
  let lastTimestamp = null;
  let animationFrameId = null;
  let renderErrorReported = false;
  function frame(timestamp) {
    if (lastTimestamp === null) lastTimestamp = timestamp;
    accumulatedMilliseconds += Math.min(timestamp - lastTimestamp, MAX_CATCH_UP_MILLISECONDS);
    lastTimestamp = timestamp;
    while (accumulatedMilliseconds >= tickDurationMilliseconds) {
      update();
      accumulatedMilliseconds -= tickDurationMilliseconds;
    }
    try {
      render(timestamp);
    } catch (error) {
      if (!renderErrorReported) console.error(error);
      renderErrorReported = true;
    }
    animationFrameId = requestAnimationFrame(frame);
  }
  return {
    start() {
      animationFrameId = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(animationFrameId);
    }
  };
}

// engine/gamepad-input.js
var STICK_DEAD_ZONE = 0.35;
var BUTTON_JUMP = 0;
var BUTTON_ACTION = 1;
var BUTTON_ACTION_TRIGGER = 7;
var BUTTON_PAUSE = 9;
var BUTTON_DPAD_UP = 12;
var BUTTON_DPAD_DOWN = 13;
var BUTTON_DPAD_LEFT = 14;
var BUTTON_DPAD_RIGHT = 15;
var AXIS_STICK_X = 0;
var AXIS_STICK_Y = 1;
function isButtonPressed(gamepad, buttonIndex) {
  return gamepad.buttons[buttonIndex]?.pressed ?? false;
}
function mapGamepadToInput(gamepad) {
  if (!gamepad) {
    return {
      left: false,
      right: false,
      jump: false,
      up: false,
      down: false,
      action: false,
      confirm: false,
      back: false,
      pause: false
    };
  }
  const stickX = gamepad.axes[AXIS_STICK_X] ?? 0;
  const stickY = gamepad.axes[AXIS_STICK_Y] ?? 0;
  return {
    left: stickX < -STICK_DEAD_ZONE || isButtonPressed(gamepad, BUTTON_DPAD_LEFT),
    right: stickX > STICK_DEAD_ZONE || isButtonPressed(gamepad, BUTTON_DPAD_RIGHT),
    jump: isButtonPressed(gamepad, BUTTON_JUMP),
    down: stickY > STICK_DEAD_ZONE || isButtonPressed(gamepad, BUTTON_DPAD_DOWN),
    up: stickY < -STICK_DEAD_ZONE || isButtonPressed(gamepad, BUTTON_DPAD_UP),
    action: isButtonPressed(gamepad, BUTTON_ACTION) || isButtonPressed(gamepad, BUTTON_ACTION_TRIGGER),
    confirm: isButtonPressed(gamepad, BUTTON_JUMP),
    back: isButtonPressed(gamepad, BUTTON_ACTION),
    pause: isButtonPressed(gamepad, BUTTON_PAUSE)
  };
}
function mapGamepadsToInputs(gamepads, playerIds) {
  const inputByPlayerId = {};
  playerIds.forEach((playerId, index) => {
    inputByPlayerId[playerId] = mapGamepadToInput(gamepads[index] ?? null);
  });
  return inputByPlayerId;
}
function createGamepadInput(playerIds) {
  return {
    sample() {
      return mapGamepadsToInputs(navigator.getGamepads(), playerIds);
    }
  };
}

// engine/fullscreen.js
function createFullscreen(root = document.documentElement) {
  return {
    get supported() {
      return Boolean(document.fullscreenEnabled && root.requestFullscreen);
    },
    get active() {
      return Boolean(document.fullscreenElement);
    },
    toggle() {
      try {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {
        });
        else root.requestFullscreen().catch(() => {
        });
      } catch {
      }
    }
  };
}

// engine/key-bindings.js
var REMAPPABLE_CONTROLS = ["left", "right", "jump", "action"];
var PAUSE_CODE = "Escape";
var RESERVED_CODES = ["Enter", "Space", "Backspace"];
var STORAGE_KEY = "claudejump-key-bindings";
var keyBindings = { mappings: [], defaults: [] };
function initKeyBindings(mappings) {
  keyBindings.mappings = mappings;
  keyBindings.defaults = structuredClone(mappings);
}
var keyCapture = {
  waiting: false,
  code: null,
  start() {
    this.waiting = true;
    this.code = null;
  },
  stop() {
    this.waiting = false;
    this.code = null;
  },
  take() {
    const code = this.code;
    this.code = null;
    return code;
  }
};
function boundCode(playerId, control) {
  return keyBindings.mappings.find((mapping) => mapping.id === playerId)?.keys[control];
}
function keyName(code) {
  if (!code) return "?";
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code.startsWith("Arrow")) return code.slice(5);
  if (code.startsWith("Numpad")) return `Num ${code.slice(6)}`;
  if (code === "Escape") return "Esc";
  return code;
}
function playerLabel(playerId) {
  return playerId[0].toUpperCase() + playerId.slice(1);
}
function setKey(keys, control, code) {
  keys[control] = code;
  if (control === "jump") keys.up = code;
  if (control === "action") keys.down = code;
}
function assignKey(playerId, control, code) {
  if (code === PAUSE_CODE) return { ok: false, message: "Esc always opens pause" };
  if (RESERVED_CODES.includes(code)) return { ok: false, message: `${keyName(code)} is used by menus` };
  for (const mapping of keyBindings.mappings) {
    for (const otherControl of REMAPPABLE_CONTROLS) {
      if (mapping.id === playerId && otherControl === control) continue;
      if (mapping.keys[otherControl] === code) {
        return { ok: false, message: `${keyName(code)} is already ${playerLabel(mapping.id)} ${otherControl}` };
      }
    }
  }
  setKey(keyBindings.mappings.find((mapping) => mapping.id === playerId).keys, control, code);
  return { ok: true };
}
function resetKeyBindings() {
  for (const mapping of keyBindings.mappings) {
    const defaultKeys = keyBindings.defaults.find((defaults) => defaults.id === mapping.id).keys;
    Object.assign(mapping.keys, defaultKeys);
  }
}
function saveKeyBindings(storage) {
  const saved = {};
  for (const mapping of keyBindings.mappings) {
    saved[mapping.id] = Object.fromEntries(REMAPPABLE_CONTROLS.map((control) => [control, mapping.keys[control]]));
  }
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
  }
}
function loadKeyBindings(storage) {
  let saved;
  try {
    saved = JSON.parse(storage.getItem(STORAGE_KEY));
  } catch {
    return;
  }
  if (!saved || typeof saved !== "object") return;
  for (const mapping of keyBindings.mappings) {
    for (const control of REMAPPABLE_CONTROLS) setKey(mapping.keys, control, null);
  }
  for (const mapping of keyBindings.mappings) {
    for (const control of REMAPPABLE_CONTROLS) {
      const code = saved[mapping.id]?.[control];
      if (typeof code !== "string" || !assignKey(mapping.id, control, code).ok) {
        resetKeyBindings();
        return;
      }
    }
  }
}

// engine/input.js
var CONFIRM_KEY_CODES = ["Enter", "Space"];
var BACK_KEY_CODES = ["Escape", "Backspace"];
function createKeyboardInput(playerKeyMappings) {
  const heldCodes = /* @__PURE__ */ new Set();
  const tappedCodes = /* @__PURE__ */ new Set();
  function isTracked(code) {
    return CONFIRM_KEY_CODES.includes(code) || BACK_KEY_CODES.includes(code) || playerKeyMappings.some((mapping) => Object.values(mapping.keys).includes(code));
  }
  function handleKeyDown(event) {
    if (keyCapture.waiting) {
      event.preventDefault();
      if (!event.repeat) keyCapture.code = event.code;
      return;
    }
    if (!isTracked(event.code)) return;
    event.preventDefault();
    if (event.repeat) return;
    heldCodes.add(event.code);
    tappedCodes.add(event.code);
  }
  function handleKeyUp(event) {
    heldCodes.delete(event.code);
  }
  function handleBlur() {
    heldCodes.clear();
  }
  addEventListener("keydown", handleKeyDown);
  addEventListener("keyup", handleKeyUp);
  addEventListener("blur", handleBlur);
  function isDown(code) {
    return heldCodes.has(code) || tappedCodes.has(code);
  }
  return {
    sample() {
      const inputByPlayerId = {};
      playerKeyMappings.forEach((mapping, index) => {
        const isFirstPlayer = index === 0;
        inputByPlayerId[mapping.id] = {
          left: isDown(mapping.keys.left),
          right: isDown(mapping.keys.right),
          jump: isDown(mapping.keys.jump),
          up: isDown(mapping.keys.up),
          down: isDown(mapping.keys.down),
          action: isDown(mapping.keys.action),
          confirm: isFirstPlayer && CONFIRM_KEY_CODES.some(isDown),
          back: isFirstPlayer && BACK_KEY_CODES.some(isDown),
          pause: isDown(mapping.keys.pause)
        };
      });
      tappedCodes.clear();
      return inputByPlayerId;
    }
  };
}
var CONTROLS = ["left", "right", "jump", "up", "down", "action", "confirm", "back", "pause"];
function combineInputs(...inputByPlayerIdSources) {
  const playerIds = new Set(inputByPlayerIdSources.flatMap((source) => Object.keys(source)));
  const inputByPlayerId = {};
  for (const playerId of playerIds) {
    const inputs = inputByPlayerIdSources.map((source) => source[playerId] ?? {});
    inputByPlayerId[playerId] = {};
    for (const control of CONTROLS) inputByPlayerId[playerId][control] = inputs.some((input) => !!input[control]);
  }
  return inputByPlayerId;
}

// engine/input-device.js
var currentDevice = "keyboard";
var currentPadType = "generic";
function getInputDevice() {
  return currentDevice;
}
function setInputDevice(device) {
  currentDevice = device;
}
function getPadType() {
  return currentPadType;
}
function setPadType(padType) {
  currentPadType = padType;
}
function pickInputDevice(previousDevice, { keyboardHeld, padHeld, touchVisible }) {
  if (padHeld) return "pad";
  if (keyboardHeld) return "keyboard";
  if (touchVisible) return "touch";
  return previousDevice;
}
var SHAPES_PAD_PATTERN = /054c|playstation|dualshock|dualsense/i;
var LETTERS_PAD_PATTERN = /045e|xbox|xinput/i;
function padTypeFromId(id) {
  if (SHAPES_PAD_PATTERN.test(id)) return "shapes";
  if (LETTERS_PAD_PATTERN.test(id)) return "letters";
  return "generic";
}

// engine/game-options.js
var gameOptions = { heat: false };

// engine/renderer.js
function createLayerCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = SCREEN_WIDTH;
  canvas.height = SCREEN_HEIGHT;
  return canvas;
}
var Renderer = class {
  constructor() {
    this.backgroundCanvas = createLayerCanvas();
    this.gameCanvas = createLayerCanvas();
    this.glowCanvas = createLayerCanvas();
    this.uiCanvas = createLayerCanvas();
    this.backgroundContext = this.backgroundCanvas.getContext("2d");
    this.gameContext = this.gameCanvas.getContext("2d");
    this.glowContext = this.glowCanvas.getContext("2d");
    this.uiContext = this.uiCanvas.getContext("2d");
    this.backgroundChanged = false;
    this.shakeOffset = { x: 0, y: 0 };
    this.zoom = { factor: 1, originX: 0, originY: 0 };
    this.seaRippleBytes = null;
    this.touchActive = false;
  }
  updateBackground(draw) {
    draw(this.backgroundContext);
    this.backgroundChanged = true;
  }
  // Clears the glow layer too. Entities draw their bright pixels onto glowContext as well as the game layer, and only
  // those pixels glow.
  clearGameLayer() {
    this.gameContext.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    this.glowContext.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  }
  clearUiLayer() {
    this.uiContext.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  }
};

// engine/scene-manager.js
var SceneManager = class {
  // The fullscreen control, if any, lets menus show and flip fullscreen and hide it where it is missing.
  // The sound player, if any, listens to every scene's events. It is also on the manager so
  // menus can show and flip the sound setting. The music player follows each scene's
  // musicTrackName and pauses down while a scene reports it is paused.
  constructor({ soundPlayer = null, musicPlayer = null, fullscreen = null } = {}) {
    this.currentScene = null;
    this.soundPlayer = soundPlayer;
    this.musicPlayer = musicPlayer;
    this.fullscreen = fullscreen;
  }
  setScene(scene) {
    this.currentScene = scene;
    this.soundPlayer?.attach(scene.events, () => (scene.matchScene ?? scene).players ?? []);
    this.musicPlayer?.attach(scene.events);
    this.musicPlayer?.playTrack(scene.musicTrackName);
  }
  update(inputByPlayerId) {
    this.currentScene?.update(inputByPlayerId);
    this.soundPlayer?.endTick();
    this.musicPlayer?.setPaused(!!this.currentScene?.paused);
  }
  render(renderer) {
    this.currentScene?.render(renderer);
  }
};

// engine/sound-settings.js
var STORAGE_KEY2 = "claudejump-sound-enabled";
function loadSoundEnabled(storage) {
  try {
    return storage.getItem(STORAGE_KEY2) !== "false";
  } catch {
    return true;
  }
}
function saveSoundEnabled(storage, soundEnabled) {
  try {
    storage.setItem(STORAGE_KEY2, String(soundEnabled));
  } catch {
  }
}
var VOLUME_STEPS = 10;
var SCREEN_SHAKE_LEVELS = ["off", "low", "full"];
var SCREEN_SHAKE_SCALE = { off: 0, low: 0.5, full: 1 };
var REDUCED_FLASH_STRENGTH = 0.35;
var SETTING_KEYS = {
  musicVolume: "claudejump-music-volume",
  effectsVolume: "claudejump-effects-volume",
  screenShake: "claudejump-screen-shake",
  reduceFlashes: "claudejump-reduce-flashes"
};
function defaultSettings() {
  return { musicVolume: VOLUME_STEPS, effectsVolume: VOLUME_STEPS, screenShake: "full", reduceFlashes: false };
}
var settings = defaultSettings();
function readVolume(storage, key) {
  const stored = storage.getItem(key);
  const steps = stored === null ? NaN : Number(stored);
  return Number.isInteger(steps) && steps >= 0 && steps <= VOLUME_STEPS ? steps : VOLUME_STEPS;
}
function loadSettings(storage) {
  const loaded = defaultSettings();
  try {
    loaded.musicVolume = readVolume(storage, SETTING_KEYS.musicVolume);
    loaded.effectsVolume = readVolume(storage, SETTING_KEYS.effectsVolume);
    const screenShake = storage.getItem(SETTING_KEYS.screenShake);
    if (SCREEN_SHAKE_LEVELS.includes(screenShake)) loaded.screenShake = screenShake;
    loaded.reduceFlashes = storage.getItem(SETTING_KEYS.reduceFlashes) === "true";
  } catch {
    return defaultSettings();
  }
  return loaded;
}
function saveSettings(storage, settingsToSave) {
  try {
    for (const [name, key] of Object.entries(SETTING_KEYS)) storage.setItem(key, String(settingsToSave[name]));
  } catch {
  }
}
function volumeScale(steps) {
  return steps / VOLUME_STEPS;
}
function screenShakeScale() {
  return SCREEN_SHAKE_SCALE[settings.screenShake];
}
function flashStrength() {
  return settings.reduceFlashes ? REDUCED_FLASH_STRENGTH : 1;
}

// engine/sound-player.js
var MASTER_VOLUME = 0.6;
var MAX_PAN = 0.5;
var SCREEN_HALF_WIDTH = 320;
var DEFAULT_ATTACK_SECONDS = 5e-3;
var NOISE_SECONDS = 1;
var SILENT_GAIN = 1e-4;
var PITCH_VARIATION = 0.08;
var PAN_BY_PLAYER_ID = { red: -MAX_PAN, blue: MAX_PAN };
var MAX_BLIPS_AT_ONCE = 2;
function panFor(eventData) {
  const playerId = eventData?.playerId ?? eventData?.shoverId ?? eventData?.targetId;
  if (playerId in PAN_BY_PLAYER_ID) return PAN_BY_PLAYER_ID[playerId];
  if (typeof eventData?.x === "number") {
    return Math.max(-MAX_PAN, Math.min(MAX_PAN, (eventData.x / SCREEN_HALF_WIDTH - 1) * MAX_PAN));
  }
  return 0;
}
function defaultCreateAudioContext() {
  const AudioContextClass = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  return AudioContextClass ? new AudioContextClass() : null;
}
var SoundPlayer = class {
  constructor({
    soundDefinitions,
    eventSounds,
    voiceBlips = { events: {}, characters: {} },
    storage = null,
    createAudioContext = defaultCreateAudioContext,
    // Audio only, so any randomness is fine: it never touches game state.
    random: random2 = Math.random
  }) {
    this.soundDefinitions = soundDefinitions;
    this.eventSounds = eventSounds;
    this.voiceBlips = voiceBlips;
    this.blipEndTimes = [];
    this.storage = storage;
    this.createAudioContext = createAudioContext;
    this.random = random2;
    this.soundEnabled = storage ? loadSoundEnabled(storage) : true;
    this.audioContext = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.soundsPlayedThisTick = /* @__PURE__ */ new Set();
  }
  // getPlayers returns the scene's players, so a voice blip can find who is speaking.
  attach(events, getPlayers = () => []) {
    if (!events) return;
    for (const eventName in this.eventSounds) {
      events.on(
        eventName,
        (eventData) => this.play(this.soundNameFor(eventName, eventData), panFor(eventData), eventData?.charge ?? 0)
      );
    }
    for (const [eventName, { blip, playerField }] of Object.entries(this.voiceBlips.events)) {
      events.on(eventName, (eventData) => {
        for (const playerId of [eventData?.[playerField]].flat()) {
          const character = getPlayers().find((player) => player.id === playerId)?.character;
          if (character) this.playBlip(character.name, blip, panFor({ playerId }));
        }
      });
    }
  }
  // An event maps to one sound name, or to { by: 'field', <value>: soundName } to pick the sound by a field of the event.
  soundNameFor(eventName, eventData) {
    const mapping = this.eventSounds[eventName];
    return typeof mapping === "string" ? mapping : mapping[eventData?.[mapping.by]];
  }
  // Browsers only allow audio after a user gesture, so call this from key, touch and gamepad input.
  unlock() {
    try {
      this.audioContext ??= this.createAudioContext();
      if (this.audioContext?.state === "suspended") this.audioContext.resume().catch(() => {
      });
    } catch {
      this.audioContext = null;
    }
  }
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    if (this.storage) saveSoundEnabled(this.storage, this.soundEnabled);
  }
  // The same sound plays at most once per tick, so a blast that hits many things is not a loud burst.
  endTick() {
    this.soundsPlayedThisTick.clear();
  }
  play(soundName, pan = 0, charge = 0) {
    if (!this.soundEnabled || settings.effectsVolume === 0) return;
    if (!this.audioContext || !this.soundDefinitions[soundName]) return;
    if (this.soundsPlayedThisTick.has(soundName)) return;
    this.soundsPlayedThisTick.add(soundName);
    this.playVoices(this.soundDefinitions[soundName], pan, charge);
  }
  playBlip(characterName, blipName, pan = 0) {
    if (!this.soundEnabled || settings.effectsVolume === 0 || !this.audioContext) return;
    const voices = this.voiceBlips.characters[characterName]?.[blipName];
    if (!voices) return;
    const now = this.audioContext.currentTime;
    this.blipEndTimes = this.blipEndTimes.filter((endTime) => endTime > now);
    if (this.blipEndTimes.length >= MAX_BLIPS_AT_ONCE) return;
    this.blipEndTimes.push(now + Math.max(...voices.map((voice) => (voice.delay ?? 0) + voice.duration)));
    this.playVoices(voices, pan);
  }
  playVoices(voices, pan = 0, charge = 0) {
    try {
      const panner = this.audioContext.createStereoPanner();
      panner.pan.value = pan;
      panner.connect(this.getMasterGain());
      const startTime = this.audioContext.currentTime;
      const pitch = 1 + (this.random() * 2 - 1) * PITCH_VARIATION;
      const volume = volumeScale(settings.effectsVolume);
      for (const voice of voices) {
        this.playVoice(voice, panner, startTime, pitch * (1 + (voice.chargePitch ?? 0) * charge), volume);
      }
    } catch {
    }
  }
  getMasterGain() {
    if (!this.masterGain) {
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = MASTER_VOLUME;
      this.masterGain.connect(this.audioContext.destination);
    }
    return this.masterGain;
  }
  playVoice(voice, destination, soundStartTime, pitch, volume) {
    const startTime = soundStartTime + (voice.delay ?? 0);
    const endTime = startTime + voice.duration;
    const envelope = this.audioContext.createGain();
    envelope.connect(destination);
    envelope.gain.setValueAtTime(SILENT_GAIN, startTime);
    envelope.gain.exponentialRampToValueAtTime(1, startTime + (voice.attack ?? DEFAULT_ATTACK_SECONDS));
    envelope.gain.exponentialRampToValueAtTime(SILENT_GAIN, endTime);
    if (voice.volume) {
      const oscillator = this.audioContext.createOscillator();
      oscillator.type = voice.waveform;
      oscillator.frequency.setValueAtTime(voice.startFrequency * pitch, startTime);
      oscillator.frequency.exponentialRampToValueAtTime(voice.endFrequency * pitch, endTime);
      const oscillatorGain = this.audioContext.createGain();
      oscillatorGain.gain.value = voice.volume * volume;
      oscillator.connect(oscillatorGain);
      oscillatorGain.connect(envelope);
      oscillator.start(startTime);
      oscillator.stop(endTime);
    }
    if (voice.noiseVolume) {
      const noise = this.audioContext.createBufferSource();
      noise.buffer = this.getNoiseBuffer();
      noise.loop = true;
      const noiseGain = this.audioContext.createGain();
      noiseGain.gain.value = voice.noiseVolume * volume;
      noise.connect(noiseGain);
      noiseGain.connect(envelope);
      noise.start(startTime);
      noise.stop(endTime);
    }
  }
  getNoiseBuffer() {
    if (!this.noiseBuffer) {
      const sampleCount = Math.floor(this.audioContext.sampleRate * NOISE_SECONDS);
      this.noiseBuffer = this.audioContext.createBuffer(1, sampleCount, this.audioContext.sampleRate);
      const samples = this.noiseBuffer.getChannelData(0);
      for (let index = 0; index < sampleCount; index++) samples[index] = Math.random() * 2 - 1;
    }
    return this.noiseBuffer;
  }
};

// engine/seeded-random.js
var SeededRandom = class {
  constructor(seed) {
    this.state = seed >>> 0;
  }
  next() {
    this.state = this.state + 1831565813 >>> 0;
    let result = this.state;
    result = Math.imul(result ^ result >>> 15, result | 1);
    result ^= result + Math.imul(result ^ result >>> 7, result | 61);
    return ((result ^ result >>> 14) >>> 0) / 4294967296;
  }
};

// entities/characters.js
var CHARACTERS = [
  {
    name: "claude",
    displayName: "Claude",
    spriteName: "claude",
    tagColor: "#f77622",
    eyeFramePositions: [
      [7, 8],
      [16, 8]
    ]
  },
  {
    name: "meta",
    displayName: "Meta AI",
    spriteName: "meta",
    tagColor: "#b55088",
    eyeFramePositions: [
      [4, 5],
      [19, 5]
    ]
  },
  {
    name: "chatgpt",
    displayName: "ChatGPT",
    spriteName: "chatgpt",
    tagColor: "#f6757a",
    eyeFramePositions: [
      [6, 5],
      [17, 5]
    ]
  },
  {
    name: "gemini",
    displayName: "Gemini",
    spriteName: "gemini",
    tagColor: "#0099db",
    eyeFramePositions: [
      [7, 11],
      [16, 11]
    ]
  },
  {
    name: "grok",
    displayName: "Grok",
    spriteName: "grok",
    tagColor: "#c0cbdc",
    eyeFramePositions: [
      [4, 8],
      [12, 5]
    ]
  },
  {
    name: "deepseek",
    displayName: "DeepSeek",
    spriteName: "deepseek",
    tagColor: "#2ce8f5",
    eyeFramePositions: [
      [4, 13],
      [12, 13]
    ]
  },
  {
    name: "mistral",
    displayName: "Mistral",
    spriteName: "mistral",
    tagColor: "#fee761",
    eyeFramePositions: [
      [7, 12],
      [18, 12]
    ]
  }
];
function findCharacter(name) {
  return CHARACTERS.find((character) => character.name === name);
}
var DEFAULT_CHARACTER_BY_PLAYER_ID = { red: findCharacter("claude"), blue: findCharacter("meta") };
var HOVER_CHARACTER_BY_PLAYER_ID = {
  ...DEFAULT_CHARACTER_BY_PLAYER_ID,
  green: findCharacter("chatgpt"),
  yellow: findCharacter("mistral")
};
var DEFAULT_JOINED_PLAYERS = Object.entries(DEFAULT_CHARACTER_BY_PLAYER_ID).map(([id, character]) => ({
  id,
  character
}));

// vfx/character-animations.js
var CHARACTER_ACTIONS = ["idle", "run", "jump", "fall", "windup", "charge", "swing", "hurt", "launched"];
var RUN_SPEED_THRESHOLD = 0.5;
var LAUNCH_SPEED_THRESHOLD = 2;
var BLINK_TICKS = 5;
var MIN_TICKS_BETWEEN_BLINKS = 90;
var MAX_TICKS_BETWEEN_BLINKS = 300;
var BLINK_SEED = 7;
var NEUTRAL_FRAME = {};
async function loadPoseEntries(names, pathFor) {
  const entries = await Promise.all(
    names.map(async (name) => [name, await loadAsset(pathFor(name)).then((response) => response.json())])
  );
  return Object.fromEntries(entries);
}
async function loadCharacterPoses() {
  const poses = await loadPoseEntries(
    CHARACTER_ACTIONS,
    (action) => `data/images/entities/player/${action}/frames.json`
  );
  poses.victory = await loadPoseEntries(
    CHARACTERS.map((character) => character.name),
    (name) => `data/images/entities/player/victory/${name}.json`
  );
  return poses;
}
function pickCharacterAction(player, winnerId = null) {
  if (player.id === winnerId && !player.inWater) return "victory";
  const beingHit = player.isFrozen && (player.pendingKnockbackVelocityX !== 0 || player.pendingKnockbackVelocityY !== 0);
  if (beingHit) return "hurt";
  if (!player.onGround && Math.abs(player.knockbackVelocityX) > LAUNCH_SPEED_THRESHOLD) return "launched";
  if (player.shoveCharging) return player.shoveChargeTicks > SHOVE_WINDUP_TICKS ? "charge" : "windup";
  if (player.shoveActiveTicksRemaining > 0) return "swing";
  if (!player.onGround) return player.velocityY < 0 ? "jump" : "fall";
  if (Math.abs(player.velocityX) > RUN_SPEED_THRESHOLD) return "run";
  return "idle";
}
function poseFrame(pose, ticksInAction, chargeProgress = 0) {
  if (!pose) return NEUTRAL_FRAME;
  let frames = pose.frames;
  if (pose.stages) {
    const stageIndex = Math.min(pose.stages.length - 1, Math.floor(chargeProgress * pose.stages.length));
    frames = pose.stages[stageIndex];
  }
  return frames[Math.floor(ticksInAction / pose.ticksPerFrame) % frames.length];
}
function chargeProgressOf(player) {
  return Math.max(
    0,
    Math.min(1, (player.shoveChargeTicks - SHOVE_WINDUP_TICKS) / (SHOVE_MAX_CHARGE_TICKS - SHOVE_WINDUP_TICKS))
  );
}
var CharacterAnimations = class {
  constructor(poses) {
    this.poses = poses;
    this.random = new SeededRandom(BLINK_SEED);
    this.stateByPlayerId = /* @__PURE__ */ new Map();
    this.getPlayers = () => [];
    this.getWinnerId = () => null;
  }
  // getWinnerId returns the id of the player to show celebrating, or null.
  attach(getPlayers, getWinnerId = () => null) {
    this.getPlayers = getPlayers;
    this.getWinnerId = getWinnerId;
  }
  poseOf(player, action) {
    if (action === "victory") return this.poses?.victory?.[player.character.name];
    return this.poses?.[action];
  }
  ticksUntilNextBlink() {
    return MIN_TICKS_BETWEEN_BLINKS + Math.floor(this.random.next() * (MAX_TICKS_BETWEEN_BLINKS - MIN_TICKS_BETWEEN_BLINKS));
  }
  stateFor(playerId) {
    if (!this.stateByPlayerId.has(playerId)) {
      this.stateByPlayerId.set(playerId, {
        action: "idle",
        ticksInAction: 0,
        ticksUntilBlink: this.ticksUntilNextBlink(),
        blinkTicksRemaining: 0
      });
    }
    return this.stateByPlayerId.get(playerId);
  }
  update() {
    for (const player of this.getPlayers()) {
      const state = this.stateFor(player.id);
      const action = pickCharacterAction(player, this.getWinnerId());
      state.ticksInAction = action === state.action ? state.ticksInAction + 1 : 0;
      state.action = action;
      this.updateBlink(state);
    }
  }
  updateBlink(state) {
    if (state.blinkTicksRemaining > 0) {
      state.blinkTicksRemaining--;
      return;
    }
    state.ticksUntilBlink--;
    if (state.ticksUntilBlink > 0) return;
    state.blinkTicksRemaining = BLINK_TICKS;
    state.ticksUntilBlink = this.ticksUntilNextBlink();
  }
  frameFor(player) {
    const state = this.stateFor(player.id);
    return poseFrame(this.poseOf(player, state.action), state.ticksInAction, chargeProgressOf(player));
  }
  // The frame to draw the player with this tick, with eyes closed while blinking.
  poseFor(player) {
    const frame = this.frameFor(player);
    if (this.stateFor(player.id).blinkTicksRemaining > 0) return { ...frame, eyes: "closed" };
    return frame;
  }
};

// engine/sprites.js
function hexToRgb(hex) {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}
function gridToPixels(rows, colorByKey) {
  const width = rows[0].length;
  const data = new Uint8ClampedArray(width * rows.length * 4);
  rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`Sprite row ${y} is ${row.length} wide, expected ${width}`);
    [...row].forEach((key, x) => {
      if (!(key in colorByKey)) throw new Error(`Sprite key "${key}" at ${x},${y} is not in the color map`);
      if (colorByKey[key] !== null) data.set([...hexToRgb(colorByKey[key]), 255], (y * width + x) * 4);
    });
  });
  return { width, height: rows.length, data };
}
function pixelsToCanvas({ width, height, data }) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").putImageData(new ImageData(data, width, height), 0, 0);
  return canvas;
}
function spriteFileToPixels({ colors, frames }, colorOverrides = {}) {
  const colorByKey = { ...colors, ...colorOverrides };
  return Object.fromEntries(
    Object.entries(frames).map(([frameName, rows]) => [frameName, gridToPixels(rows, colorByKey)])
  );
}
async function loadSpriteFile(path, colorOverrides = {}) {
  const spriteFile = await loadAsset(path).then((response) => response.json());
  return Object.fromEntries(
    Object.entries(spriteFileToPixels(spriteFile, colorOverrides)).map(([frameName, pixels]) => [
      frameName,
      pixelsToCanvas(pixels)
    ])
  );
}

// engine/portrait-layout.js
var CONTROLS_PANEL_WIDTH = 160;
var CONTROLS_PANEL_MIN_HEIGHT = 64;
var FRAME_MARGIN = 8;
function fitPortraitLayout({
  width,
  height,
  devicePixelRatio,
  insets = { left: 0, right: 0, top: 0, bottom: 0 }
}) {
  const freeDeviceWidth = Math.floor((width - insets.left - insets.right) * devicePixelRatio);
  const insetDeviceLeft = Math.round(insets.left * devicePixelRatio);
  const marginDevicePixels = Math.round(FRAME_MARGIN * devicePixelRatio);
  const gameDeviceWidth = freeDeviceWidth;
  const gameDeviceHeight = Math.round(freeDeviceWidth * SCREEN_HEIGHT / SCREEN_WIDTH);
  const gameDeviceTop = Math.round(insets.top * devicePixelRatio) + marginDevicePixels;
  const controlsScale = Math.max(1, Math.floor(freeDeviceWidth / CONTROLS_PANEL_WIDTH));
  const controlsDeviceTop = gameDeviceTop + gameDeviceHeight + marginDevicePixels;
  const controlsDeviceBottom = Math.round(height * devicePixelRatio) - Math.round(insets.bottom * devicePixelRatio);
  const controlsLogicalHeight = Math.max(
    CONTROLS_PANEL_MIN_HEIGHT,
    Math.floor((controlsDeviceBottom - controlsDeviceTop) / controlsScale)
  );
  const controlsDeviceWidth = CONTROLS_PANEL_WIDTH * controlsScale;
  const controlsDeviceHeight = controlsLogicalHeight * controlsScale;
  const controlsDeviceLeft = insetDeviceLeft + Math.floor((freeDeviceWidth - controlsDeviceWidth) / 2);
  return {
    game: {
      deviceWidth: gameDeviceWidth,
      deviceHeight: gameDeviceHeight,
      cssWidth: gameDeviceWidth / devicePixelRatio,
      cssHeight: gameDeviceHeight / devicePixelRatio,
      cssLeft: insetDeviceLeft / devicePixelRatio,
      cssTop: gameDeviceTop / devicePixelRatio
    },
    controls: {
      scale: controlsScale,
      logicalWidth: CONTROLS_PANEL_WIDTH,
      logicalHeight: controlsLogicalHeight,
      cssWidth: controlsDeviceWidth / devicePixelRatio,
      cssHeight: controlsDeviceHeight / devicePixelRatio,
      cssLeft: controlsDeviceLeft / devicePixelRatio,
      cssTop: (controlsDeviceBottom - controlsDeviceHeight) / devicePixelRatio
    }
  };
}

// engine/touch-input.js
var BUTTON_SIZE = 68;
var BUTTON_GAP = 8;
var EDGE_MARGIN = 12;
var BOTTOM_Y = SCREEN_HEIGHT - EDGE_MARGIN - BUTTON_SIZE;
var PAUSE_WIDTH = 32;
var PAUSE_HEIGHT = 22;
var PAUSE_TOP_Y = 28;
var CLUSTER_BUTTON_SIZE = 40;
var CLUSTER_GAP = 4;
var CLUSTER_EDGE_MARGIN = 8;
var CLUSTER_WIDTH = 2 * CLUSTER_BUTTON_SIZE + CLUSTER_GAP;
var CLUSTER_TOP_Y = 56;
var PAUSE_BUTTON = {
  id: "pause",
  x: (SCREEN_WIDTH - PAUSE_WIDTH) / 2,
  y: PAUSE_TOP_Y,
  width: PAUSE_WIDTH,
  height: PAUSE_HEIGHT
};
var TOUCH_BUTTONS = [
  { id: "left", x: EDGE_MARGIN, y: BOTTOM_Y },
  { id: "right", x: EDGE_MARGIN + BUTTON_SIZE + BUTTON_GAP, y: BOTTOM_Y },
  { id: "jump", x: SCREEN_WIDTH - EDGE_MARGIN - BUTTON_SIZE, y: BOTTOM_Y },
  { id: "action", x: SCREEN_WIDTH - EDGE_MARGIN - 2 * BUTTON_SIZE - BUTTON_GAP, y: BOTTOM_Y },
  PAUSE_BUTTON
].map((button) => ({ width: BUTTON_SIZE, height: BUTTON_SIZE, ...button }));
function clusterButtons(playerId, clusterX) {
  const secondColumnX = clusterX + CLUSTER_BUTTON_SIZE + CLUSTER_GAP;
  const secondRowY = CLUSTER_TOP_Y + CLUSTER_BUTTON_SIZE + CLUSTER_GAP;
  return [
    { id: "jump", x: clusterX, y: CLUSTER_TOP_Y },
    { id: "action", x: secondColumnX, y: CLUSTER_TOP_Y },
    { id: "left", x: clusterX, y: secondRowY },
    { id: "right", x: secondColumnX, y: secondRowY }
  ].map((button) => ({ playerId, width: CLUSTER_BUTTON_SIZE, height: CLUSTER_BUTTON_SIZE, ...button }));
}
var TWO_PLAYER_TOUCH_BUTTONS = [
  ...clusterButtons("red", CLUSTER_EDGE_MARGIN),
  ...clusterButtons("blue", SCREEN_WIDTH - CLUSTER_EDGE_MARGIN - CLUSTER_WIDTH),
  PAUSE_BUTTON
];
var BLUE_TOUCH_BUTTONS = TWO_PLAYER_TOUCH_BUTTONS.filter((button) => button.playerId !== "red");
var MENU_TOUCH_BUTTONS = TOUCH_BUTTONS.filter((button) => button.id !== "pause");
function touchButtonsFor(scene) {
  const layout = scene.touchLayout ?? scene.matchScene?.touchLayout;
  if (layout === "twoPlayers") return TWO_PLAYER_TOUCH_BUTTONS;
  if (layout === "bluePlayer") return BLUE_TOUCH_BUTTONS;
  if (layout === "onePlayer") return TOUCH_BUTTONS;
  return MENU_TOUCH_BUTTONS;
}
var PANEL_EDGE_MARGIN = 4;
var PANEL_BOTTOM_MARGIN = 10;
var ROCKER_HALF_WIDTH = Math.round(CONTROLS_PANEL_WIDTH * 0.28);
var ROCKER_HEIGHT = 56;
var ACTION_SIZE = Math.round(CONTROLS_PANEL_WIDTH * 0.26);
var ACTION_ROW_GAP = 4;
var SHOVE_OFFSET_LEFT = 16;
var PANEL_PAUSE = { id: "pause", width: 28, height: 16, x: CONTROLS_PANEL_WIDTH - PANEL_EDGE_MARGIN - 28, y: 6 };
function portraitTouchButtons(panelHeight) {
  const bottomY = panelHeight - PANEL_BOTTOM_MARGIN;
  const jumpX = CONTROLS_PANEL_WIDTH - PANEL_EDGE_MARGIN - ACTION_SIZE;
  const shoveY = bottomY - ACTION_SIZE;
  const rocker = { width: ROCKER_HALF_WIDTH, height: ROCKER_HEIGHT, y: bottomY - ROCKER_HEIGHT };
  const action = { width: ACTION_SIZE, height: ACTION_SIZE };
  return [
    { id: "left", x: PANEL_EDGE_MARGIN, ...rocker },
    { id: "right", x: PANEL_EDGE_MARGIN + ROCKER_HALF_WIDTH, ...rocker },
    { id: "jump", x: jumpX, y: shoveY - ACTION_ROW_GAP - ACTION_SIZE, ...action },
    { id: "action", x: jumpX - SHOVE_OFFSET_LEFT, y: shoveY, ...action },
    PANEL_PAUSE
  ];
}
function isInside(button, point) {
  return point.x >= button.x && point.x < button.x + button.width && point.y >= button.y && point.y < button.y + button.height;
}
function pressedButtons(points, buttons = TOUCH_BUTTONS) {
  return buttons.filter((button) => points.some((point) => isInside(button, point)));
}
function touchLayoutForPlayers(players) {
  const isHuman = (playerId) => players.some((player) => player.id === playerId && !player.computer);
  if (isHuman("red") && isHuman("blue")) return "twoPlayers";
  if (isHuman("blue")) return "bluePlayer";
  return "onePlayer";
}
function mapTouchesToInput(points, buttons = TOUCH_BUTTONS) {
  const pressed = pressedButtons(points, buttons).map((button) => button.id);
  return {
    left: pressed.includes("left"),
    right: pressed.includes("right"),
    jump: pressed.includes("jump"),
    up: false,
    down: false,
    action: pressed.includes("action"),
    confirm: pressed.includes("jump"),
    back: pressed.includes("action"),
    pause: pressed.includes("pause")
  };
}
function createTouchInput(canvas, playerIds, controlsCanvas = null) {
  const pointsByArea = { game: [], controls: [] };
  let visible = false;
  function toPoint(touch, area) {
    const bounds = area === "controls" ? controlsCanvas.getBoundingClientRect() : canvas.getBoundingClientRect();
    const logicalWidth = area === "controls" ? controlsCanvas.width : SCREEN_WIDTH;
    const logicalHeight = area === "controls" ? controlsCanvas.height : SCREEN_HEIGHT;
    return {
      x: (touch.clientX - bounds.left) / bounds.width * logicalWidth,
      y: (touch.clientY - bounds.top) / bounds.height * logicalHeight
    };
  }
  function isShown(area) {
    const shownCanvas = area === "controls" ? controlsCanvas : canvas;
    return shownCanvas.getBoundingClientRect().width > 0;
  }
  function updatePoints(event) {
    for (const area of Object.keys(pointsByArea)) {
      if (area === "controls" && !controlsCanvas) continue;
      if (isShown(area)) pointsByArea[area] = Array.from(event.touches, (touch) => toPoint(touch, area));
    }
  }
  function onTouchStart(event) {
    visible = true;
    updatePoints(event);
  }
  for (const target of [canvas, controlsCanvas]) {
    if (!target) continue;
    target.addEventListener("touchstart", onTouchStart);
    target.addEventListener("touchmove", updatePoints);
    target.addEventListener("touchend", updatePoints);
    target.addEventListener("touchcancel", updatePoints);
  }
  return {
    get visible() {
      return visible;
    },
    pressedButtons(buttons = TOUCH_BUTTONS, area = "game") {
      return pressedButtons(pointsByArea[area], buttons);
    },
    hide() {
      visible = false;
    },
    sample(buttons = TOUCH_BUTTONS, area = "game") {
      const inputByPlayerId = {};
      for (const playerId of playerIds) {
        const playerButtons = buttons.filter((button) => (button.playerId ?? playerIds[0]) === playerId);
        inputByPlayerId[playerId] = mapTouchesToInput(pointsByArea[area], playerButtons);
      }
      return inputByPlayerId;
    }
  };
}

// levels/level-loader.js
var EMPTY_TILE = ".";
var SMALL_BLOCK = "s";
var BIG_BLOCK = "B";
var GIRDER = "=";
var CHAIN_LINK_HEIGHT = 8;
var CHAIN_OFFSET_X = 6;
function blockName(size, column, rowIndex) {
  return `block-${size}-${(rowIndex * 7 + column * 3) % 2}`;
}
function girderTiles(startColumn, endColumn, rowIndex) {
  const y = rowIndex * TILE_SIZE;
  const tiles = [];
  for (let column = startColumn; column < endColumn; column++) {
    const name = column === startColumn ? "girder-left" : column === endColumn - 1 ? "girder-right" : "girder-middle";
    tiles.push({ x: column * TILE_SIZE, y, name });
  }
  for (const column of [startColumn, endColumn - 1]) {
    for (let linkY = y - CHAIN_LINK_HEIGHT; linkY > -CHAIN_LINK_HEIGHT; linkY -= CHAIN_LINK_HEIGHT) {
      tiles.push({ x: column * TILE_SIZE + CHAIN_OFFSET_X, y: linkY, name: "chain" });
    }
  }
  return tiles;
}
function stoneColorOverrides({ light, mid, dark }) {
  return { l: light, m: mid, d: dark };
}
function rowRun(startColumn, endColumn, rowIndex) {
  return {
    x: startColumn * TILE_SIZE,
    y: rowIndex * TILE_SIZE,
    width: (endColumn - startColumn) * TILE_SIZE,
    height: TILE_SIZE
  };
}
function solidRuns(solidCells) {
  const platforms = [];
  const openTops = [];
  const coveredColumns = /* @__PURE__ */ new Set();
  solidCells.forEach((row, rowIndex) => {
    let runStartColumn = null;
    let openRunStartColumn = null;
    for (let column = 0; column <= LEVEL_COLUMNS; column++) {
      const solid = row[column] ?? false;
      if (solid) {
        runStartColumn ??= column;
      } else if (runStartColumn !== null) {
        platforms.push(rowRun(runStartColumn, column, rowIndex));
        runStartColumn = null;
      }
      if (solid && !coveredColumns.has(column)) {
        openRunStartColumn ??= column;
      } else if (openRunStartColumn !== null) {
        openTops.push(rowRun(openRunStartColumn, column, rowIndex));
        openRunStartColumn = null;
      }
    }
    for (let column = 0; column < LEVEL_COLUMNS; column++) {
      if (row[column]) coveredColumns.add(column);
    }
  });
  return { platforms, openTops };
}
function buildLevel(levelData, tileSprites = {}) {
  const {
    name,
    background,
    stone,
    grid,
    spawns,
    bouncePads = [],
    hazards = [],
    waterLineY,
    suddenDeathLineY
  } = levelData;
  if (grid.length !== LEVEL_ROWS) throw new Error(`Level ${name} has ${grid.length} rows, expected ${LEVEL_ROWS}`);
  const tiles = [];
  const blocks = [];
  const claimedBigBlockCells = /* @__PURE__ */ new Set();
  grid.forEach((row, rowIndex) => {
    if (row.length !== LEVEL_COLUMNS) {
      throw new Error(`Level ${name} row ${rowIndex} is ${row.length} wide, expected ${LEVEL_COLUMNS}`);
    }
    for (const { 0: run, index } of row.matchAll(/=+/g))
      tiles.push(...girderTiles(index, index + run.length, rowIndex));
    for (let column = 0; column < LEVEL_COLUMNS; column++) {
      const character = row[column];
      if (character === EMPTY_TILE) continue;
      const x = column * TILE_SIZE;
      const y = rowIndex * TILE_SIZE;
      if (character === SMALL_BLOCK) {
        const tile = { x, y, name: blockName("small", column, rowIndex) };
        tiles.push(tile);
        blocks.push({ x, y, size: TILE_SIZE, tile });
      } else if (character === BIG_BLOCK && !claimedBigBlockCells.has(`${column},${rowIndex}`)) {
        const cells = [
          [column, rowIndex],
          [column + 1, rowIndex],
          [column, rowIndex + 1],
          [column + 1, rowIndex + 1]
        ];
        const unclaimedBigBlockCells = cells.every(
          ([cellColumn, cellRow]) => grid[cellRow]?.[cellColumn] === BIG_BLOCK && !claimedBigBlockCells.has(`${cellColumn},${cellRow}`)
        );
        if (!unclaimedBigBlockCells) throw new Error(`Level ${name} has a broken big block at ${column},${rowIndex}`);
        for (const [cellColumn, cellRow] of cells) claimedBigBlockCells.add(`${cellColumn},${cellRow}`);
        const tile = { x, y, name: blockName("big", column, rowIndex) };
        tiles.push(tile);
        blocks.push({ x, y, size: 2 * TILE_SIZE, tile });
      } else if (character !== BIG_BLOCK && character !== GIRDER) {
        throw new Error(`Level ${name} uses "${character}" at ${column},${rowIndex}, which is not a block or girder`);
      }
    }
  });
  const solidCells = grid.map((row) => [...row].map((character) => character !== EMPTY_TILE));
  const { platforms, openTops } = solidRuns(solidCells);
  return {
    name,
    background,
    stone,
    tiles,
    blocks,
    solidCells,
    platforms,
    openTops,
    spawns,
    bouncePads,
    hazards,
    waterLineY,
    suddenDeathLineY,
    tileSprites
  };
}
async function loadLevel(path) {
  const levelData = await loadAsset(path).then((response) => response.json());
  const blockSprites = await loadSpriteFile(
    "data/sprites/blocks.json",
    levelData.stone && stoneColorOverrides(levelData.stone)
  );
  return buildLevel(levelData, blockSprites);
}

// levels/arena-backgrounds.js
var MIST_BAND_HEIGHT = 12;
var CONTAINER_HEIGHT = 14;
var BRIDGE_LAYERS = [
  { color: "#8b9bb4", firstTowerX: 70, spacing: 230, top: 90, halfSpan: 12, legWidth: 5, sag: 70, density: "quarter" },
  { color: "#3a4466", firstTowerX: 160, spacing: 210, top: 130, halfSpan: 14, legWidth: 6, sag: 60, density: "half" },
  { color: "#262b44", firstTowerX: 30, spacing: 300, top: 170, halfSpan: 18, legWidth: 8, sag: 50, density: "half" }
];
var BRIDGE_TOWER_BOTTOM_Y = 300;
var TOWER_LAYERS = [
  { color: "#3a4466", towerXs: [90, 300, 520], top: 120, baseHalfWidth: 26 },
  { color: "#262b44", towerXs: [10, 190, 410, 610], top: 170, baseHalfWidth: 30 }
];
var TOWER_BOTTOM_Y = 300;
var STEAM_PUFF_COUNT = 9;
var LIGHTHOUSE_LAMP_X = 320;
var LIGHTHOUSE_LAMP_Y = 91;
var LIGHTHOUSE_BEAM_TURN_TICKS = 480;
var LIGHTHOUSE_BEAM_LENGTH = 360;
var LIGHTHOUSE_BEAM_START = 6;
var LIGHTHOUSE_BEAM_SPREAD = 0.1;
var LIGHTHOUSE_FLARE_SINE = 0.9;
var WELDING_SPOTS = [
  { x: 134, y: 178, offsetTicks: 0 },
  { x: 302, y: 148, offsetTicks: 50 },
  { x: 446, y: 178, offsetTicks: 95 },
  { x: 518, y: 148, offsetTicks: 30 }
];
var WELDING_CYCLE_TICKS = 140;
var WELDING_SPARK_TICKS = 24;
var WELDING_SPARKS_PER_SHOWER = 5;
var FERRIS_WHEEL_CENTER_X = 520;
var FERRIS_WHEEL_CENTER_Y = 150;
var FERRIS_WHEEL_RADIUS = 80;
var FERRIS_WHEEL_CARS = 10;
var FERRIS_WHEEL_TURN_TICKS = 3600;
function fillRect(context, color, x, y, width, height) {
  context.fillStyle = color;
  context.fillRect(x, y, width, height);
}
function fillDither(context, color, x, y, width, height, density = "half") {
  context.fillStyle = color;
  for (let row = y; row < y + height; row++) {
    for (let column = x; column < x + width; column++) {
      const filled = density === "half" ? (column + row) % 2 === 0 : column % 2 === 0 && row % 2 === 0;
      if (filled) context.fillRect(column, row, 1, 1);
    }
  }
}
function drawMistBand(context, top, color) {
  fillDither(context, color, 0, top, SCREEN_WIDTH, MIST_BAND_HEIGHT, "quarter");
  fillDither(context, color, 0, top + MIST_BAND_HEIGHT, SCREEN_WIDTH, MIST_BAND_HEIGHT);
}
function fillSpike(context, color, centerX3, baseY, baseWidth, length, direction) {
  context.fillStyle = color;
  for (let step = 0; step < length; step++) {
    const halfWidth = Math.round(baseWidth / 2 * (1 - step / length));
    context.fillRect(centerX3 - halfWidth, baseY + step * direction, halfWidth * 2 + 1, 1);
  }
}
function drawContainer(context, x, y, width, bodyColor, ribColor) {
  fillRect(context, bodyColor, x, y, width, CONTAINER_HEIGHT);
  for (let ribX = x + 2; ribX < x + width - 1; ribX += 3)
    fillRect(context, ribColor, ribX, y + 2, 1, CONTAINER_HEIGHT - 4);
  fillRect(context, ribColor, x, y + CONTAINER_HEIGHT - 1, width, 1);
}
function drawHarbor(context, random2) {
  fillRect(context, "#5a6988", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#3a4466", 0, 236, SCREEN_WIDTH, SCREEN_HEIGHT - 236);
  for (const craneX of [60, 250, 470]) {
    fillDither(context, "#3a4466", craneX, 90, 6, 150);
    fillDither(context, "#3a4466", craneX - 30, 90, 110, 6);
    fillRect(context, "#3a4466", craneX + 70, 96, 1, 34);
    fillRect(context, "#3a4466", craneX + 67, 130, 7, 4);
  }
  for (let x = 4; x < SCREEN_WIDTH; x += 52) {
    const stackHeight = 1 + Math.floor(random2.next() * 3);
    for (let index = 0; index < stackHeight; index++)
      drawContainer(context, x + index % 2 * 6, 272 - index * CONTAINER_HEIGHT, 44, "#3a4466", "#262b44");
  }
  for (let x = 30; x < SCREEN_WIDTH; x += 96) {
    const stackHeight = 1 + Math.floor(random2.next() * 2);
    for (let index = 0; index < stackHeight; index++)
      drawContainer(context, x, 282 - index * CONTAINER_HEIGHT, 44, "#262b44", "#181425");
  }
  fillDither(context, "#5a6988", 0, 290, SCREEN_WIDTH, 6, "quarter");
  fillRect(context, "#262b44", 0, 296, SCREEN_WIDTH, 4);
  fillRect(context, "#3a4466", 0, 296, SCREEN_WIDTH, 1);
  fillRect(context, "#262b44", 380, 280, 220, 50);
  fillRect(context, "#262b44", 420, 250, 50, 30);
  fillRect(context, "#3a4466", 380, 280, 220, 1);
  for (let x = 10; x < SCREEN_WIDTH; x += 58) fillRect(context, "#181425", x, 300, 6, 30);
}
function drawCave(context, random2) {
  fillRect(context, "#262b44", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  for (let index = 0; index < 40; index++) {
    const x = Math.floor(random2.next() * SCREEN_WIDTH);
    const y = Math.floor(random2.next() * SCREEN_HEIGHT);
    fillDither(context, "#3a4466", x, y, 20 + Math.floor(random2.next() * 40), 10 + Math.floor(random2.next() * 20));
  }
  for (let x = 0; x < SCREEN_WIDTH; x += 12 + Math.floor(random2.next() * 18)) {
    const length = 20 + Math.floor(random2.next() * 60);
    fillSpike(context, "#181425", x, 0, 10 + Math.floor(random2.next() * 14), length, 1);
  }
  for (let x = 0; x < SCREEN_WIDTH; x += 20 + Math.floor(random2.next() * 30)) {
    const length = 30 + Math.floor(random2.next() * 70);
    fillSpike(context, "#181425", x, SCREEN_HEIGHT - 1, 16 + Math.floor(random2.next() * 20), length, -1);
  }
  for (const [x, y] of [
    [90, 60],
    [300, 40],
    [520, 70],
    [180, 300],
    [600, 290]
  ]) {
    fillRect(context, "#124e89", x, y, 3, 6);
    fillRect(context, "#0099db", x + 1, y + 1, 1, 3);
  }
  drawMistBand(context, 270, "#3a4466");
}
function drawRooftops(context, random2) {
  fillRect(context, "#3a4466", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#5a6988", 0, 140, SCREEN_WIDTH, 60, "quarter");
  for (let x = 0; x < SCREEN_WIDTH; x += 24) {
    const top = 120 + Math.floor(random2.next() * 80);
    fillDither(context, "#262b44", x, top, 20, SCREEN_HEIGHT - top);
  }
  for (let x = -10; x < SCREEN_WIDTH; x += 58) {
    const top = 150 + Math.floor(random2.next() * 70);
    fillRect(context, "#262b44", x, top, 48, SCREEN_HEIGHT);
    if (random2.next() < 0.4) fillRect(context, "#262b44", x + 22, top - 24, 2, 24);
    if (random2.next() < 0.3) {
      fillRect(context, "#262b44", x + 8, top - 14, 14, 10);
      fillRect(context, "#262b44", x + 10, top - 4, 2, 4);
      fillRect(context, "#262b44", x + 18, top - 4, 2, 4);
    }
    for (let y = top + 8; y < SCREEN_HEIGHT; y += 12) {
      for (let windowX = x + 6; windowX < x + 44; windowX += 10) {
        if (random2.next() < 0.12) fillRect(context, "#feae34", windowX, y, 3, 4);
      }
    }
  }
  drawMistBand(context, 270, "#3a4466");
  fillRect(context, "#181425", 0, 300, SCREEN_WIDTH, SCREEN_HEIGHT - 300);
  for (let x = 30; x < SCREEN_WIDTH; x += 110) {
    fillRect(context, "#181425", x, 288, 16, 12);
    fillRect(context, "#181425", x + 60, 276, 4, 24);
  }
}
function drawServerFarm(context, random2) {
  fillRect(context, "#3a4466", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  const coolingTowerXs = [40, 200, 420, 560];
  for (const towerX of coolingTowerXs) {
    for (let y = 110; y < SCREEN_HEIGHT; y++) {
      const halfWidth = 22 - Math.round(8 * Math.sin((y - 110) / 250 * Math.PI));
      fillDither(context, "#262b44", towerX - halfWidth, y, halfWidth * 2, 1);
    }
    fillDither(context, "#5a6988", towerX - 20, 80, 40, 30, "quarter");
  }
  for (let x = 0; x < SCREEN_WIDTH; x += 110) {
    const top = 210 + Math.floor(random2.next() * 20);
    fillRect(context, "#262b44", x, top, 100, SCREEN_HEIGHT);
    fillRect(context, "#3a4466", x, top, 100, 1);
    for (let y = top + 8; y < SCREEN_HEIGHT; y += 8) {
      for (let lightX = x + 6; lightX < x + 96; lightX += 6) {
        if (random2.next() < 0.1) fillRect(context, random2.next() < 0.5 ? "#0099db" : "#124e89", lightX, y, 1, 1);
      }
    }
  }
  drawMistBand(context, 280, "#3a4466");
  fillRect(context, "#181425", 0, 312, SCREEN_WIDTH, SCREEN_HEIGHT - 312);
  for (let x = 0; x < SCREEN_WIDTH; x += 40) fillRect(context, "#181425", x, 292, 3, 20);
  fillRect(context, "#181425", 0, 296, SCREEN_WIDTH, 1);
}
function drawBridgeTower(context, { color, density }, centerX3, top, halfSpan, legWidth) {
  const height = BRIDGE_TOWER_BOTTOM_Y - top;
  for (const legX of [centerX3 - halfSpan - legWidth, centerX3 + halfSpan]) {
    fillDither(context, color, legX, top, legWidth, height, density);
  }
  for (const beamY of [top + 12, top + Math.round(height / 2)]) {
    fillDither(context, color, centerX3 - halfSpan, beamY, halfSpan * 2, 4, density);
  }
}
function drawBridgeCable(context, color, startX, endX, top, sag) {
  const halfWidth = (endX - startX) / 2;
  for (let x = startX; x <= endX; x++) {
    const offset = (x - startX - halfWidth) / halfWidth;
    fillRect(context, color, x, top + Math.round(sag * (1 - offset * offset)), 1, 1);
  }
}
function drawBridge(context) {
  fillRect(context, "#5a6988", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#8b9bb4", 0, 210, SCREEN_WIDTH, 90, "quarter");
  BRIDGE_LAYERS.forEach((layer, layerIndex) => {
    const { color, firstTowerX, spacing, top, halfSpan, legWidth, sag } = layer;
    for (let towerX = firstTowerX - spacing; towerX < SCREEN_WIDTH + spacing; towerX += spacing) {
      drawBridgeTower(context, layer, towerX, top, halfSpan, legWidth);
      drawBridgeCable(context, color, towerX, towerX + spacing, top, sag);
    }
    drawMistBand(context, 230 + layerIndex * 20, "#5a6988");
  });
  fillRect(context, "#181425", 0, BRIDGE_TOWER_BOTTOM_Y, SCREEN_WIDTH, SCREEN_HEIGHT - BRIDGE_TOWER_BOTTOM_Y);
}
function drawCoolingTower(context, color, centerX3, top, baseHalfWidth) {
  const height = TOWER_BOTTOM_Y - top;
  for (let y = top; y < TOWER_BOTTOM_Y; y++) {
    const halfWidth = baseHalfWidth - Math.round(baseHalfWidth * 0.3 * Math.sin((y - top) / height * Math.PI));
    fillDither(context, color, centerX3 - halfWidth, y, halfWidth * 2, 1);
  }
}
function drawSteamPlume(context, color, centerX3, rimY, random2) {
  for (let puff = 0; puff < STEAM_PUFF_COUNT; puff++) {
    const width = 14 + puff * 3 + Math.floor(random2.next() * 6);
    const x = centerX3 - width / 2 + puff * 4 + Math.floor(random2.next() * 6);
    fillDither(context, color, x, rimY - 8 - puff * 9, width, 8, puff < 4 ? "half" : "quarter");
  }
}
function drawCoolingTowers(context, random2) {
  fillRect(context, "#5a6988", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#8b9bb4", 0, 200, SCREEN_WIDTH, 100, "quarter");
  TOWER_LAYERS.forEach(({ color, towerXs, top, baseHalfWidth }, layerIndex) => {
    for (const towerX of towerXs) {
      drawCoolingTower(context, color, towerX, top, baseHalfWidth);
      if (layerIndex === 0) drawSteamPlume(context, "#3a4466", towerX, top, random2);
    }
    drawMistBand(context, 250 + layerIndex * 16, "#5a6988");
  });
  fillRect(context, "#181425", 0, TOWER_BOTTOM_Y, SCREEN_WIDTH, SCREEN_HEIGHT - TOWER_BOTTOM_Y);
  for (let x = 20; x < SCREEN_WIDTH; x += 70) {
    fillRect(context, "#181425", x, 284, 10, 16);
    fillRect(context, "#181425", x + 4, 272, 2, 12);
    if (random2.next() < 0.5) fillRect(context, "#feae34", x + 3, 290, 2, 2);
  }
}
function drawRockWall(context, color, startX, direction, stepWidth, stepHeight, topY, stepCount) {
  for (let step = 0; step < stepCount; step++) {
    const x = direction > 0 ? startX + step * stepWidth : startX - (step + 1) * stepWidth;
    const y = topY + step * stepHeight;
    fillDither(context, color, x, y, stepWidth, TOWER_BOTTOM_Y - y);
  }
}
function drawQuarry(context) {
  fillRect(context, "#5a6988", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#8b9bb4", 0, 190, SCREEN_WIDTH, 110, "quarter");
  drawRockWall(context, "#3a4466", 0, 1, 40, 22, 90, 6);
  drawRockWall(context, "#3a4466", SCREEN_WIDTH, -1, 40, 22, 90, 6);
  drawMistBand(context, 226, "#5a6988");
  fillRect(context, "#262b44", 300, 150, 10, 150);
  fillRect(context, "#262b44", 250, 150, 130, 8);
  fillRect(context, "#262b44", 250, 158, 2, 60);
  fillRect(context, "#262b44", 244, 218, 14, 8);
  drawRockWall(context, "#262b44", 0, 1, 30, 26, 160, 5);
  drawRockWall(context, "#262b44", SCREEN_WIDTH, -1, 30, 26, 160, 5);
  fillRect(context, "#262b44", 150, 262, 340, 6);
  fillRect(context, "#3a4466", 150, 262, 340, 1);
  for (let x = 156; x < 490; x += 24) fillRect(context, "#181425", x, 268, 4, 4);
  drawMistBand(context, 244, "#5a6988");
  fillRect(context, "#181425", 0, TOWER_BOTTOM_Y, SCREEN_WIDTH, SCREEN_HEIGHT - TOWER_BOTTOM_Y);
  fillRect(context, "#feae34", 246, 222, 2, 2);
}
function drawStars(context, random2, count, bottomY) {
  for (let index = 0; index < count; index++) {
    const color = random2.next() < 0.2 ? "#c0cbdc" : "#5a6988";
    fillRect(context, color, Math.floor(random2.next() * SCREEN_WIDTH), Math.floor(random2.next() * bottomY), 1, 1);
  }
}
function drawHill(context, color, centerX3, halfWidth, peakY, baseY, density) {
  for (let x = centerX3 - halfWidth; x <= centerX3 + halfWidth; x++) {
    const offset = (x - centerX3) / halfWidth;
    const top = Math.round(peakY + (baseY - peakY) * offset * offset);
    fillDither(context, color, x, top, 1, baseY - top, density);
  }
}
function drawLighthouse(context, random2) {
  fillRect(context, "#181425", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#262b44", 0, 150, SCREEN_WIDTH, 30, "quarter");
  fillDither(context, "#262b44", 0, 180, SCREEN_WIDTH, 120);
  drawStars(context, random2, 60, 150);
  drawHill(context, "#3a4466", 60, 150, 210, 300, "half");
  drawHill(context, "#3a4466", 590, 130, 225, 300, "half");
  drawMistBand(context, 250, "#3a4466");
  for (let x = 0; x < SCREEN_WIDTH; x += 36 + Math.floor(random2.next() * 30)) {
    const height = 8 + Math.floor(random2.next() * 14);
    fillRect(context, "#262b44", x, 300 - height, 20 + Math.floor(random2.next() * 20), height);
  }
  fillRect(context, "#181425", 0, 300, SCREEN_WIDTH, SCREEN_HEIGHT - 300);
  fillRect(context, "#262b44", LIGHTHOUSE_LAMP_X - 18, 100, 36, 12);
  fillRect(context, "#3a4466", LIGHTHOUSE_LAMP_X - 18, 100, 36, 1);
  fillRect(context, "#262b44", LIGHTHOUSE_LAMP_X - 14, 82, 28, 18);
  fillRect(context, "#3a4466", LIGHTHOUSE_LAMP_X - 12, 84, 24, 14);
  fillSpike(context, "#262b44", LIGHTHOUSE_LAMP_X, 82, 32, 12, -1);
  fillRect(context, "#feae34", LIGHTHOUSE_LAMP_X - 4, LIGHTHOUSE_LAMP_Y - 4, 8, 8);
  fillRect(context, "#fee761", LIGHTHOUSE_LAMP_X - 2, LIGHTHOUSE_LAMP_Y - 2, 4, 4);
}
function drawLighthouseBeam(context, tick) {
  const angle = tick / LIGHTHOUSE_BEAM_TURN_TICKS * 2 * Math.PI;
  const reach = Math.round(Math.cos(angle) * LIGHTHOUSE_BEAM_LENGTH);
  if (Math.sin(angle) > LIGHTHOUSE_FLARE_SINE) {
    fillRect(context, "#ffffff", LIGHTHOUSE_LAMP_X - 2, LIGHTHOUSE_LAMP_Y - 2, 4, 4);
  }
  const direction = Math.sign(reach);
  for (let distance = LIGHTHOUSE_BEAM_START; distance < Math.abs(reach); distance++) {
    const x = LIGHTHOUSE_LAMP_X + direction * distance;
    const halfHeight = 2 + Math.floor(distance * LIGHTHOUSE_BEAM_SPREAD);
    for (let y = LIGHTHOUSE_LAMP_Y - halfHeight; y <= LIGHTHOUSE_LAMP_Y + halfHeight; y++) {
      if (x % 2 === 0 && y % 2 === 0) fillRect(context, "#5a6988", x, y, 1, 1);
    }
  }
}
function drawGantryCrane(context, color, leftX, span, topY, density) {
  const bottomY = 300;
  fillDither(context, color, leftX, topY, 6, bottomY - topY, density);
  fillDither(context, color, leftX + span - 6, topY, 6, bottomY - topY, density);
  fillDither(context, color, leftX - 10, topY, span + 20, 8, density);
  fillDither(context, color, leftX + Math.floor(span / 3), topY + 8, 10, 6, density);
  fillRect(context, color, leftX + Math.floor(span / 3) + 4, topY + 14, 1, 40);
}
function drawShipyard(context, random2) {
  fillRect(context, "#5a6988", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#8b9bb4", 0, 180, SCREEN_WIDTH, 120, "quarter");
  drawGantryCrane(context, "#8b9bb4", 40, 220, 50, "quarter");
  drawGantryCrane(context, "#8b9bb4", 400, 200, 70, "quarter");
  drawMistBand(context, 220, "#5a6988");
  for (let x = 120; x < 520; x++) {
    const offset = (x - 320) / 200;
    const top = 200 + Math.round(16 * offset * offset);
    fillDither(context, "#3a4466", x, top, 1, 300 - top);
  }
  for (let x = 110; x < 540; x += 24) fillRect(context, "#3a4466", x, 150, 2, 150);
  for (const y of [150, 180]) fillRect(context, "#3a4466", 104, y, 442, 2);
  drawGantryCrane(context, "#262b44", 250, 150, 110, "half");
  drawMistBand(context, 262, "#5a6988");
  fillRect(context, "#181425", 0, 300, SCREEN_WIDTH, SCREEN_HEIGHT - 300);
  for (let x = 12; x < SCREEN_WIDTH; x += 64 + Math.floor(random2.next() * 20)) {
    fillRect(context, "#181425", x, 284, 18, 16);
    if (random2.next() < 0.5) fillRect(context, "#feae34", x + 7, 289, 2, 2);
  }
}
function drawWeldingSparks(context, tick) {
  for (const { x, y, offsetTicks } of WELDING_SPOTS) {
    const cycleTick = (tick + offsetTicks) % WELDING_CYCLE_TICKS;
    if (cycleTick >= WELDING_SPARK_TICKS) continue;
    fillRect(context, cycleTick % 4 < 2 ? "#ffffff" : "#fee761", x, y, 2, 2);
    for (let spark = 0; spark < WELDING_SPARKS_PER_SHOWER; spark++) {
      const speedX = (spark - (WELDING_SPARKS_PER_SHOWER - 1) / 2) * 0.6;
      const sparkX = Math.round(x + speedX * cycleTick);
      const sparkY = Math.round(y - 1.2 * cycleTick + 0.12 * cycleTick * cycleTick);
      fillRect(context, spark % 2 === 0 ? "#fee761" : "#feae34", sparkX, sparkY, 1, 1);
    }
  }
}
function drawCloud(context, x, y, width) {
  fillDither(context, "#ffffff", x, y, width, 6);
  fillDither(context, "#ffffff", x + Math.floor(width / 4), y - 4, Math.floor(width / 2), 4, "quarter");
}
function drawPier(context, random2) {
  fillRect(context, "#c0cbdc", 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  fillDither(context, "#8b9bb4", 0, 0, SCREEN_WIDTH, 40, "quarter");
  for (let index = 0; index < 6; index++) {
    drawCloud(
      context,
      Math.floor(random2.next() * SCREEN_WIDTH),
      20 + Math.floor(random2.next() * 70),
      40 + Math.floor(random2.next() * 40)
    );
  }
  drawHill(context, "#8b9bb4", 120, 220, 200, 270, "half");
  drawHill(context, "#8b9bb4", 560, 160, 215, 270, "half");
  for (let x = 0; x < 330; x += 22 + Math.floor(random2.next() * 12)) {
    const top = 220 + Math.floor(random2.next() * 30);
    fillRect(context, "#5a6988", x, top, 18, 270 - top);
    fillRect(context, "#feae34", x + 6, top + 6, 2, 2);
  }
  for (let step = 0; step < FERRIS_WHEEL_CENTER_Y; step++) {
    const y = FERRIS_WHEEL_CENTER_Y + step;
    if (y > 270) break;
    fillRect(context, "#5a6988", FERRIS_WHEEL_CENTER_X - Math.floor(step * 0.4) - 2, y, 3, 1);
    fillRect(context, "#5a6988", FERRIS_WHEEL_CENTER_X + Math.floor(step * 0.4), y, 3, 1);
  }
  fillRect(context, "#5a6988", 0, 270, SCREEN_WIDTH, 30);
  fillRect(context, "#8b9bb4", 0, 270, SCREEN_WIDTH, 1);
  for (const postX of [236, 400]) fillRect(context, "#5a6988", postX, 160, 4, 64);
  fillRect(context, "#5a6988", 240, 200, 160, 24);
  for (let x = 242; x < 398; x += 8) fillRect(context, "#e43b44", x, 202, 4, 4);
  fillRect(context, "#3a4466", 0, 300, SCREEN_WIDTH, SCREEN_HEIGHT - 300);
}
function drawFerrisWheel(context, tick) {
  const turn = tick / FERRIS_WHEEL_TURN_TICKS * 2 * Math.PI;
  for (let degree = 0; degree < 360; degree += 2) {
    const angle = degree * Math.PI / 180;
    fillRect(
      context,
      "#5a6988",
      Math.round(FERRIS_WHEEL_CENTER_X + Math.cos(angle) * FERRIS_WHEEL_RADIUS),
      Math.round(FERRIS_WHEEL_CENTER_Y + Math.sin(angle) * FERRIS_WHEEL_RADIUS),
      1,
      1
    );
  }
  for (let spoke = 0; spoke < FERRIS_WHEEL_CARS; spoke++) {
    const angle = turn + spoke / FERRIS_WHEEL_CARS * 2 * Math.PI;
    for (let distance = 0; distance < FERRIS_WHEEL_RADIUS; distance += 2) {
      const x = Math.round(FERRIS_WHEEL_CENTER_X + Math.cos(angle) * distance);
      const y = Math.round(FERRIS_WHEEL_CENTER_Y + Math.sin(angle) * distance);
      fillRect(context, "#5a6988", x, y, 1, 1);
    }
    const carX = Math.round(FERRIS_WHEEL_CENTER_X + Math.cos(angle) * FERRIS_WHEEL_RADIUS);
    const carY = Math.round(FERRIS_WHEEL_CENTER_Y + Math.sin(angle) * FERRIS_WHEEL_RADIUS);
    fillRect(context, "#5a6988", carX - 3, carY, 7, 6);
    fillRect(context, spoke % 2 === 0 ? "#e43b44" : "#0099db", carX - 2, carY + 1, 5, 2);
  }
  fillRect(context, "#3a4466", FERRIS_WHEEL_CENTER_X - 2, FERRIS_WHEEL_CENTER_Y - 2, 5, 5);
}
var DRAW_BY_BACKGROUND_NAME = {
  harbor: drawHarbor,
  cave: drawCave,
  rooftops: drawRooftops,
  "server-farm": drawServerFarm,
  bridge: drawBridge,
  "cooling-towers": drawCoolingTowers,
  quarry: drawQuarry,
  lighthouse: drawLighthouse,
  shipyard: drawShipyard,
  pier: drawPier
};
var DRAW_MOTION_BY_BACKGROUND_NAME = {
  lighthouse: drawLighthouseBeam,
  shipyard: drawWeldingSparks,
  pier: drawFerrisWheel
};
function drawArenaBackground(context, backgroundName) {
  const draw = DRAW_BY_BACKGROUND_NAME[backgroundName];
  if (!draw) throw new Error(`No background named ${backgroundName}`);
  draw(context, new SeededRandom(backgroundName.length * 97));
}
function drawArenaMotion(context, backgroundName, tick) {
  DRAW_MOTION_BY_BACKGROUND_NAME[backgroundName]?.(context, tick);
}

// levels/level-thumbnail.js
var THUMBNAIL_SCALE_DOWN = 5;
var THUMBNAIL_WIDTH = SCREEN_WIDTH / THUMBNAIL_SCALE_DOWN;
var THUMBNAIL_HEIGHT = SCREEN_HEIGHT / THUMBNAIL_SCALE_DOWN;
var SEA_COLOR = "#124e89";
var SEA_SURFACE_COLOR = "#0099db";
var SEA_SURFACE_HEIGHT = THUMBNAIL_SCALE_DOWN;
var THUMBNAIL_MOTION_TICK = 40;
function createCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
function createLevelThumbnail(level) {
  const fullSizeCanvas = createCanvas(SCREEN_WIDTH, SCREEN_HEIGHT);
  const fullSizeContext = fullSizeCanvas.getContext("2d");
  drawArenaBackground(fullSizeContext, level.background);
  drawArenaMotion(fullSizeContext, level.background, THUMBNAIL_MOTION_TICK);
  for (const tile of level.tiles) fullSizeContext.drawImage(level.tileSprites[tile.name], tile.x, tile.y);
  fullSizeContext.fillStyle = SEA_SURFACE_COLOR;
  fullSizeContext.fillRect(0, level.waterLineY, SCREEN_WIDTH, SEA_SURFACE_HEIGHT);
  fullSizeContext.fillStyle = SEA_COLOR;
  fullSizeContext.fillRect(0, level.waterLineY + SEA_SURFACE_HEIGHT, SCREEN_WIDTH, SCREEN_HEIGHT);
  const thumbnail = createCanvas(THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT);
  const thumbnailContext = thumbnail.getContext("2d");
  thumbnailContext.imageSmoothingEnabled = false;
  thumbnailContext.drawImage(fullSizeCanvas, 0, 0, THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT);
  return thumbnail;
}

// levels/versus-arena.js
var PLAYERS = [
  { id: "red", color: "#e43b44" },
  { id: "blue", color: "#0099db" },
  { id: "green", color: "#63c74d" },
  { id: "yellow", color: "#fee761" }
];

// engine/screen-fit.js
function pickScale({ width, height, devicePixelRatio, insets = { left: 0, right: 0, top: 0, bottom: 0 } }) {
  const freeWidth = width - insets.left - insets.right;
  const freeHeight = height - insets.top - insets.bottom;
  return Math.max(
    1,
    Math.floor(
      Math.min(freeWidth * devicePixelRatio / SCREEN_WIDTH, freeHeight * devicePixelRatio / SCREEN_HEIGHT)
    )
  );
}
function fitScreen({ width, height, devicePixelRatio, insets = { left: 0, right: 0, top: 0, bottom: 0 } }) {
  const scale = pickScale({ width, height, devicePixelRatio, insets });
  const deviceWidth = SCREEN_WIDTH * scale;
  const deviceHeight = SCREEN_HEIGHT * scale;
  const freeDeviceWidth = (width - insets.left - insets.right) * devicePixelRatio;
  const freeDeviceHeight = (height - insets.top - insets.bottom) * devicePixelRatio;
  const deviceLeft = Math.round(insets.left * devicePixelRatio + Math.max(0, freeDeviceWidth - deviceWidth) / 2);
  const deviceTop = Math.round(insets.top * devicePixelRatio + Math.max(0, freeDeviceHeight - deviceHeight) / 2);
  return {
    scale,
    deviceWidth,
    deviceHeight,
    cssWidth: deviceWidth / devicePixelRatio,
    cssHeight: deviceHeight / devicePixelRatio,
    cssLeft: deviceLeft / devicePixelRatio,
    cssTop: deviceTop / devicePixelRatio
  };
}
function isPortraitOnTouchDevice({ width, height, hasCoarsePointer }) {
  return hasCoarsePointer && height > width;
}

// engine/window.js
var TEXTURE_UNIT_BY_LAYER_NAME = { background: 0, game: 1, ui: 2 };
var SEA_TEXTURE_UNIT = 3;
var GLOW_TEXTURE_UNIT = 4;
function compileShader(webglContext, type, source) {
  const shader = webglContext.createShader(type);
  webglContext.shaderSource(shader, source);
  webglContext.compileShader(shader);
  if (!webglContext.getShaderParameter(shader, webglContext.COMPILE_STATUS)) {
    throw new Error(webglContext.getShaderInfoLog(shader));
  }
  return shader;
}
function createProgram(webglContext, vertexShaderSource, fragmentShaderSource) {
  const program = webglContext.createProgram();
  webglContext.attachShader(program, compileShader(webglContext, webglContext.VERTEX_SHADER, vertexShaderSource));
  webglContext.attachShader(program, compileShader(webglContext, webglContext.FRAGMENT_SHADER, fragmentShaderSource));
  webglContext.linkProgram(program);
  webglContext.useProgram(program);
  return program;
}
function readSafeAreaInsets() {
  const style = getComputedStyle(document.body);
  return {
    left: parseFloat(style.paddingLeft),
    right: parseFloat(style.paddingRight),
    top: parseFloat(style.paddingTop),
    bottom: parseFloat(style.paddingBottom)
  };
}
function placeCanvas(canvas, { deviceWidth, deviceHeight, cssWidth, cssHeight, cssLeft, cssTop }) {
  canvas.width = deviceWidth;
  canvas.height = deviceHeight;
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;
  canvas.style.left = `${cssLeft}px`;
  canvas.style.top = `${cssTop}px`;
}
function resizeToFitWindow(canvas, webglContext, { controlsCanvas, coarsePointerQuery }) {
  const devicePixelRatio = window.devicePixelRatio || 1;
  const insets = document.fullscreenElement ? void 0 : readSafeAreaInsets();
  const isPortrait = isPortraitOnTouchDevice({
    width: innerWidth,
    height: innerHeight,
    hasCoarsePointer: coarsePointerQuery.matches
  });
  document.documentElement.classList.toggle("portrait", isPortrait);
  let portraitLayout = null;
  let gameFit;
  if (isPortrait) {
    portraitLayout = fitPortraitLayout({
      width: innerWidth,
      height: innerHeight,
      devicePixelRatio,
      insets
    });
    gameFit = portraitLayout.game;
    const { controls } = portraitLayout;
    controlsCanvas.width = controls.logicalWidth;
    controlsCanvas.height = controls.logicalHeight;
    controlsCanvas.style.width = `${controls.cssWidth}px`;
    controlsCanvas.style.height = `${controls.cssHeight}px`;
    controlsCanvas.style.left = `${controls.cssLeft}px`;
    controlsCanvas.style.top = `${controls.cssTop}px`;
  } else {
    gameFit = fitScreen({ width: innerWidth, height: innerHeight, devicePixelRatio, insets });
  }
  placeCanvas(canvas, gameFit);
  document.documentElement.style.setProperty("--game-pixel", `${gameFit.cssWidth / SCREEN_WIDTH}px`);
  webglContext.viewport(0, 0, canvas.width, canvas.height);
  return portraitLayout;
}
function createWindow(canvas, vertexShaderSource, fragmentShaderSource, { controlsCanvas }) {
  const webglContext = canvas.getContext("webgl", { antialias: false });
  if (!webglContext) return null;
  const program = createProgram(webglContext, vertexShaderSource, fragmentShaderSource);
  webglContext.bindBuffer(webglContext.ARRAY_BUFFER, webglContext.createBuffer());
  webglContext.bufferData(
    webglContext.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    webglContext.STATIC_DRAW
  );
  const positionAttributeLocation = webglContext.getAttribLocation(program, "a_position");
  webglContext.enableVertexAttribArray(positionAttributeLocation);
  webglContext.vertexAttribPointer(positionAttributeLocation, 2, webglContext.FLOAT, false, 0, 0);
  for (const [layerName, textureUnit] of Object.entries(TEXTURE_UNIT_BY_LAYER_NAME)) {
    webglContext.activeTexture(webglContext.TEXTURE0 + textureUnit);
    webglContext.bindTexture(webglContext.TEXTURE_2D, webglContext.createTexture());
    webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MIN_FILTER, webglContext.NEAREST);
    webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MAG_FILTER, webglContext.NEAREST);
    webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_S, webglContext.CLAMP_TO_EDGE);
    webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_T, webglContext.CLAMP_TO_EDGE);
    webglContext.uniform1i(webglContext.getUniformLocation(program, `u_${layerName}Layer`), textureUnit);
  }
  const flatSea = new Uint8Array(SEA_COLUMN_COUNT * 4).fill(128);
  webglContext.activeTexture(webglContext.TEXTURE0 + SEA_TEXTURE_UNIT);
  webglContext.bindTexture(webglContext.TEXTURE_2D, webglContext.createTexture());
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MIN_FILTER, webglContext.NEAREST);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MAG_FILTER, webglContext.NEAREST);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_S, webglContext.CLAMP_TO_EDGE);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_T, webglContext.CLAMP_TO_EDGE);
  webglContext.uniform1i(webglContext.getUniformLocation(program, "u_seaHeights"), SEA_TEXTURE_UNIT);
  webglContext.activeTexture(webglContext.TEXTURE0 + GLOW_TEXTURE_UNIT);
  webglContext.bindTexture(webglContext.TEXTURE_2D, webglContext.createTexture());
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MIN_FILTER, webglContext.LINEAR);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_MAG_FILTER, webglContext.LINEAR);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_S, webglContext.CLAMP_TO_EDGE);
  webglContext.texParameteri(webglContext.TEXTURE_2D, webglContext.TEXTURE_WRAP_T, webglContext.CLAMP_TO_EDGE);
  webglContext.uniform1i(webglContext.getUniformLocation(program, "u_glowLayer"), GLOW_TEXTURE_UNIT);
  webglContext.uniform2f(webglContext.getUniformLocation(program, "u_resolution"), SCREEN_WIDTH, SCREEN_HEIGHT);
  const waterLineUniformLocation = webglContext.getUniformLocation(program, "u_waterLine");
  const shakeOffsetUniformLocation = webglContext.getUniformLocation(program, "u_shakeOffset");
  const zoomFactorUniformLocation = webglContext.getUniformLocation(program, "u_zoomFactor");
  const zoomOriginUniformLocation = webglContext.getUniformLocation(program, "u_zoomOrigin");
  const timeUniformLocation = webglContext.getUniformLocation(program, "u_time");
  const coarsePointerQuery = matchMedia("(pointer: coarse)");
  let portraitLayout = null;
  function resize() {
    portraitLayout = resizeToFitWindow(canvas, webglContext, { controlsCanvas, coarsePointerQuery });
  }
  addEventListener("resize", resize);
  document.addEventListener("fullscreenchange", resize);
  resize();
  function uploadLayer(layerName, layerCanvas) {
    webglContext.activeTexture(webglContext.TEXTURE0 + TEXTURE_UNIT_BY_LAYER_NAME[layerName]);
    webglContext.texImage2D(
      webglContext.TEXTURE_2D,
      0,
      webglContext.RGBA,
      webglContext.RGBA,
      webglContext.UNSIGNED_BYTE,
      layerCanvas
    );
  }
  return {
    // The portrait layout while a touch device is held upright, otherwise null.
    get portraitLayout() {
      return portraitLayout;
    },
    render({
      backgroundCanvas,
      gameCanvas,
      glowCanvas,
      uiCanvas,
      shakeOffset,
      zoom,
      seaRippleBytes,
      waterLineY,
      timeSeconds
    }) {
      if (backgroundCanvas) uploadLayer("background", backgroundCanvas);
      uploadLayer("game", gameCanvas);
      uploadLayer("ui", uiCanvas);
      webglContext.activeTexture(webglContext.TEXTURE0 + GLOW_TEXTURE_UNIT);
      webglContext.texImage2D(
        webglContext.TEXTURE_2D,
        0,
        webglContext.RGBA,
        webglContext.RGBA,
        webglContext.UNSIGNED_BYTE,
        glowCanvas
      );
      webglContext.activeTexture(webglContext.TEXTURE0 + SEA_TEXTURE_UNIT);
      webglContext.texImage2D(
        webglContext.TEXTURE_2D,
        0,
        webglContext.RGBA,
        SEA_COLUMN_COUNT,
        1,
        0,
        webglContext.RGBA,
        webglContext.UNSIGNED_BYTE,
        seaRippleBytes ?? flatSea
      );
      webglContext.uniform2f(shakeOffsetUniformLocation, shakeOffset.x, shakeOffset.y);
      webglContext.uniform1f(zoomFactorUniformLocation, zoom.factor);
      webglContext.uniform2f(zoomOriginUniformLocation, zoom.originX, zoom.originY);
      webglContext.uniform1f(waterLineUniformLocation, waterLineY);
      webglContext.uniform1f(timeUniformLocation, timeSeconds);
      webglContext.drawArrays(webglContext.TRIANGLE_STRIP, 0, 4);
    }
  };
}

// ui/award-reveal.js
var AwardReveal = class {
  constructor(awards, events) {
    this.awards = awards;
    this.events = events;
    this.ticks = 0;
    this.revealedCount = 0;
  }
  update() {
    this.ticks++;
    if (this.revealedCount >= this.awards.length) return;
    const nextTick = AWARD_FIRST_DELAY_TICKS + this.revealedCount * AWARD_INTERVAL_TICKS;
    if (this.ticks < nextTick) return;
    this.revealedCount++;
    this.events.emit("award-shown", this.awards[this.revealedCount - 1]);
  }
  // Ticks since this player's award appeared, or -1 while it is still hidden or the player has none.
  ticksSinceShown(playerId) {
    const index = this.awards.findIndex((award) => award.playerId === playerId);
    if (index < 0 || index >= this.revealedCount) return -1;
    return this.ticks - (AWARD_FIRST_DELAY_TICKS + index * AWARD_INTERVAL_TICKS);
  }
  awardFor(playerId) {
    return this.awards.find((award) => award.playerId === playerId);
  }
};

// ui/match-stats.js
function rankPlayers(playerIds, wins) {
  const ordered = [...playerIds].sort((first, second) => wins[second] - wins[first]);
  return ordered.map((playerId) => ({
    playerId,
    rank: 1 + ordered.filter((otherId) => wins[otherId] > wins[playerId]).length
  }));
}
var AWARDS = [
  { id: "clutch", label: "Clutch survivor", stat: "clutchWins" },
  { id: "shoves", label: "Most shoves", stat: "shoves" },
  { id: "cards", label: "Card shark", stat: "cardsPlayed" },
  { id: "splashes", label: "Most splashes", stat: "fallsIn" },
  { id: "jumps", label: "Bunny hopper", stat: "jumps" }
];
function pickAwards(stats, playerIds) {
  const awarded = [];
  for (const { id, label, stat } of AWARDS) {
    let best = null;
    for (const playerId of playerIds) {
      if (awarded.some((award) => award.playerId === playerId)) continue;
      if (stats[stat][playerId] > 0 && (best === null || stats[stat][playerId] > stats[stat][best])) best = playerId;
    }
    if (best !== null) awarded.push({ playerId: best, awardId: id, label });
  }
  return awarded;
}
var MatchStats = class {
  constructor(playerIds) {
    this.playerIds = playerIds;
    this.reset();
  }
  reset() {
    this.fallsIn = this.zeroCounts();
    this.shoves = this.zeroCounts();
    this.cardsPlayed = this.zeroCounts();
    this.jumps = this.zeroCounts();
    this.clutchWins = this.zeroCounts();
    this.timeWasShort = false;
  }
  zeroCounts() {
    return Object.fromEntries(this.playerIds.map((playerId) => [playerId, 0]));
  }
  // isFight is checked at the moment each event fires: a fall after the round is already
  // decided (a late rocket knocking the winner in, for example) must not count.
  attach(events, isFight) {
    events.on("player-fell-in-water", ({ playerId }) => {
      if (isFight()) this.fallsIn[playerId]++;
    });
    events.on("player-shoved", ({ shoverId }) => {
      if (isFight()) this.shoves[shoverId]++;
    });
    events.on("card-played", ({ playerId }) => {
      if (isFight()) this.cardsPlayed[playerId]++;
    });
    events.on("player-jumped", ({ playerId }) => {
      if (isFight()) this.jumps[playerId]++;
    });
    events.on("round-started", () => {
      this.timeWasShort = false;
    });
    events.on("timer-ticked", ({ secondsRemaining }) => {
      if (secondsRemaining <= CLUTCH_SECONDS) this.timeWasShort = true;
    });
    events.on("round-won", ({ playerId }) => {
      if (this.timeWasShort) this.clutchWins[playerId]++;
    });
  }
};

// ui/hint-glyphs.js
var GLYPH_SIZE = 11;
var INACTIVE_COLOR = "#5a6988";
var ACTIVE_COLOR = "#feae34";
var RING_COLOR = "#8b9bb4";
var CENTER_COLOR = "#c0cbdc";
var DOT_CENTERS = { north: [5, 1], west: [1, 5], east: [9, 5], south: [5, 9] };
var DOT_OFFSETS = [
  [0, 0],
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];
function faceButtonGlyph(activePosition) {
  const rows = Array.from({ length: GLYPH_SIZE }, () => Array(GLYPH_SIZE).fill("."));
  for (const [position, [centerX3, centerY]] of Object.entries(DOT_CENTERS)) {
    const mark = position === activePosition ? "x" : "o";
    for (const [offsetX, offsetY] of DOT_OFFSETS) rows[centerY + offsetY][centerX3 + offsetX] = mark;
  }
  return rows.map((row) => row.join(""));
}
var BUTTON_FILL_COLOR = "#262b44";
var SYMBOLS = {
  "letters-south": [".ggg.", "g...g", "ggggg", "g...g", "g...g"],
  "letters-east": ["eeee.", "e...e", "eeee.", "e...e", "eeee."],
  "letters-west": ["b...b", ".b.b.", "..b..", ".b.b.", "b...b"],
  "letters-north": ["y...y", ".y.y.", "..y..", "..y..", "..y.."],
  "shapes-south": ["b...b", ".b.b.", "..b..", ".b.b.", "b...b"],
  "shapes-east": [".eee.", "e...e", "e...e", "e...e", ".eee."],
  "shapes-west": ["ppppp", "p...p", "p...p", "p...p", "ppppp"],
  "shapes-north": ["..g..", ".g.g.", ".g.g.", "g...g", "ggggg"]
};
var BUTTON_ROWS = [
  "...rrrrr...",
  ".rrfffffrr.",
  ".rfffffffr.",
  "rfffffffffr",
  "rfffffffffr",
  "rfffffffffr",
  "rfffffffffr",
  "rfffffffffr",
  ".rfffffffr.",
  ".rrfffffrr.",
  "...rrrrr..."
];
var SYMBOL_OFFSET = 3;
function symbolButtonGlyph(symbol) {
  return BUTTON_ROWS.map((row, rowIndex) => {
    const symbolRow = symbol[rowIndex - SYMBOL_OFFSET];
    if (!symbolRow) return row;
    return row.slice(0, SYMBOL_OFFSET) + symbolRow.replaceAll(".", "f") + row.slice(SYMBOL_OFFSET + symbolRow.length);
  });
}
var COLORS = {
  o: INACTIVE_COLOR,
  x: ACTIVE_COLOR,
  r: RING_COLOR,
  c: CENTER_COLOR,
  f: BUTTON_FILL_COLOR,
  g: "#63c74d",
  e: "#e43b44",
  b: "#0099db",
  y: "#feae34",
  p: "#b55088"
};
function padGlyphName(glyphName, padType) {
  if (padType === "generic" || !(glyphName in DOT_CENTERS)) return glyphName;
  return `${padType}-${glyphName}`;
}
var HINT_GLYPHS = {
  south: faceButtonGlyph("south"),
  east: faceButtonGlyph("east"),
  west: faceButtonGlyph("west"),
  north: faceButtonGlyph("north"),
  ...Object.fromEntries(Object.entries(SYMBOLS).map(([name, symbol]) => [name, symbolButtonGlyph(symbol)])),
  stick: [
    "...rrrrr...",
    "..r.....r..",
    ".r.......r.",
    "r.........r",
    "r...ccc...r",
    "r...ccc...r",
    "r...ccc...r",
    "r.........r",
    ".r.......r.",
    "..r.....r..",
    "...rrrrr..."
  ],
  start: [
    "...........",
    "...........",
    "...........",
    ".rrrrrrrrr.",
    "rrrrrrrrrrr",
    "rrrrrrrrrrr",
    "rrrrrrrrrrr",
    ".rrrrrrrrr.",
    "...........",
    "...........",
    "..........."
  ]
};
function drawGlyph(context, glyphName, x, y) {
  HINT_GLYPHS[glyphName].forEach((row, rowIndex) => {
    for (let column = 0; column < row.length; column++) {
      const color = COLORS[row[column]];
      if (!color) continue;
      context.fillStyle = color;
      context.fillRect(x + column, y + rowIndex, 1, 1);
    }
  });
}

// ui/text.js
var GLYPHS = {
  A: ".###. #...# ##### #...# #...#",
  B: "####. #...# ####. #...# ####.",
  C: ".#### #.... #.... #.... .####",
  D: "####. #...# #...# #...# ####.",
  E: "##### #.... ####. #.... #####",
  F: "##### #.... ####. #.... #....",
  G: ".#### #.... #.### #...# .####",
  H: "#...# #...# ##### #...# #...#",
  I: "### .#. .#. .#. ###",
  J: "..### ...#. ...#. #..#. .##..",
  K: "#...# #..#. ###.. #..#. #...#",
  L: "#.... #.... #.... #.... #####",
  M: "#...# ##.## #.#.# #...# #...#",
  N: "#...# ##..# #.#.# #..## #...#",
  O: ".###. #...# #...# #...# .###.",
  P: "####. #...# ####. #.... #....",
  Q: ".###. #...# #.#.# #..#. .##.#",
  R: "####. #...# ####. #..#. #...#",
  S: ".#### #.... .###. ....# ####.",
  T: "##### ..#.. ..#.. ..#.. ..#..",
  U: "#...# #...# #...# #...# .###.",
  V: "#...# #...# #...# .#.#. ..#..",
  W: "#...# #...# #.#.# ##.## #...#",
  X: "#...# .#.#. ..#.. .#.#. #...#",
  Y: "#...# .#.#. ..#.. ..#.. ..#..",
  Z: "##### ...#. ..#.. .#... #####",
  0: ".###. #..## #.#.# ##..# .###.",
  1: ".#. ##. .#. .#. ###",
  2: "####. ....# .###. #.... #####",
  3: "####. ....# .###. ....# ####.",
  4: "#...# #...# ##### ....# ....#",
  5: "##### #.... ####. ....# ####.",
  6: ".###. #.... ####. #...# .###.",
  7: "##### ....# ...#. ..#.. ..#..",
  8: ".###. #...# .###. #...# .###.",
  9: ".###. #...# .#### ....# .###.",
  "!": "# # # . #",
  ".": ". . . . #",
  ":": ". # . # .",
  "?": ".###. #...# ..##. ..... ..#.."
};
var SPACE_WIDTH = 3;
var GLYPH_GAP = 1;
var TEXT_GLYPH_HEIGHT = 10;
function textOutlineMargin(scale) {
  return scale === 1 ? 1 : 2;
}
var TEXT_OUTLINE_MARGIN = textOutlineMargin(2);
var glyphCanvasCache = /* @__PURE__ */ new Map();
function glyphCanvas(character, color) {
  const cacheKey = character + color;
  if (glyphCanvasCache.has(cacheKey)) return glyphCanvasCache.get(cacheKey);
  const rows = GLYPHS[character].split(" ");
  const canvas = document.createElement("canvas");
  canvas.width = rows[0].length;
  canvas.height = rows.length;
  const context = canvas.getContext("2d");
  context.fillStyle = color;
  rows.forEach((row, y) => [...row].forEach((cell, x) => cell === "#" && context.fillRect(x, y, 1, 1)));
  glyphCanvasCache.set(cacheKey, canvas);
  return canvas;
}
function measureText(text) {
  let width = 0;
  for (const character of text.toUpperCase())
    width += (character in GLYPHS ? GLYPHS[character].split(" ")[0].length : SPACE_WIDTH) + GLYPH_GAP;
  return Math.max(0, width - GLYPH_GAP);
}
function drawRun(context, text, x, y, scale, color) {
  for (const character of text) {
    if (!(character in GLYPHS)) {
      x += (SPACE_WIDTH + GLYPH_GAP) * scale;
      continue;
    }
    const canvas = glyphCanvas(character, color);
    context.drawImage(canvas, x, y, canvas.width * scale, canvas.height * scale);
    x += (canvas.width + GLYPH_GAP) * scale;
  }
}
function drawText(context, text, x, y, { scale = 2, align = "left", color = "#fff", outlineColor = "#141428" } = {}) {
  text = text.toUpperCase();
  context.imageSmoothingEnabled = false;
  const width = measureText(text) * scale;
  if (align === "center") x -= Math.floor(width / 2);
  if (align === "right") x -= width;
  if (outlineColor) {
    const margin = textOutlineMargin(scale);
    for (const [directionX, directionY] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1]
    ]) {
      drawRun(context, text, x + directionX * margin, y + directionY * margin, scale, outlineColor);
    }
  }
  drawRun(context, text, x, y, scale, color);
}

// ui/menu-kit.js
var TITLE_SCALE = 3;
var BODY_SCALE = 1;
var GLYPH_HEIGHT = 5;
var OPTION_SCALE = 2;
var SELECTED_OPTION_SCALE = 3;
var MENU_ROW_HEIGHT = 24;
var POINTER_GAP = 6;
var SCROLL_MARK_SIZE = 3;
var SELECTED_COLOR = "#feae34";
var UNSELECTED_COLOR = "#c0cbdc";
var OPTION_OUTLINE_COLOR = "#3e2731";
var MENU_SLIDE_TICKS = 10;
var MENU_SLIDE_DISTANCE = 32;
var MENU_BOB_HALF_PERIOD_TICKS = 24;
var MENU_PRESS_SQUASH_PIXELS = [2, 2, 1, 1, 1, 1];
var KEYCAP_PADDING_X = 3;
var KEYCAP_PADDING_Y = 2;
var KEYCAP_BORDER_COLOR = "#181425";
var KEYCAP_FILL_COLOR = "#3a4466";
var KEYCAP_HIGHLIGHT_COLOR = "#5a6988";
var KEY_GAP = 2;
var KEY_LABEL_GAP = 4;
var HINT_GAP = 12;
var HINT_ROW_HEIGHT = 14;
var TITLE_HEIGHT = GLYPH_HEIGHT * TITLE_SCALE;
var MOVE_HINT = { keys: ["Arrows"], pad: ["stick"], label: "Move" };
var SELECT_HINT = { keys: ["Enter"], pad: ["south"], label: "Select" };
var BACK_HINT = { keys: ["Esc"], pad: ["east"], label: "Back" };
var MENU_HINTS = [MOVE_HINT, SELECT_HINT, BACK_HINT];
function seatHintRows(confirmLabel, pickLabel = "Pick") {
  const keyboardRow2 = (playerId) => ({
    label: `${playerId[0].toUpperCase()}${playerId.slice(1)}`,
    device: "keyboard",
    color: PLAYERS.find((spawn) => spawn.id === playerId).color,
    hints: [
      {
        keys: [
          { player: playerId, control: "left" },
          { player: playerId, control: "right" }
        ],
        label: pickLabel
      },
      { keys: [{ player: playerId, control: "jump" }], label: confirmLabel },
      { keys: [{ player: playerId, control: "action" }], label: "Back" }
    ]
  });
  return [
    keyboardRow2("red"),
    keyboardRow2("blue"),
    {
      label: "Pads",
      device: "pad",
      color: UNSELECTED_COLOR,
      hints: [
        { keys: [], pad: ["stick"], label: pickLabel },
        { keys: [], pad: ["south"], label: confirmLabel },
        { keys: [], pad: ["east"], label: "Back" }
      ]
    }
  ];
}
var KEYCAP_HEIGHT = GLYPH_HEIGHT + 2 * KEYCAP_PADDING_Y + 2;
function menuListHeight(optionCount, maxRows = optionCount) {
  return Math.min(optionCount, maxRows) * MENU_ROW_HEIGHT;
}
function slideInOffset(ticksSinceOpen) {
  const remaining = 1 - Math.min(Math.max(ticksSinceOpen, 0), MENU_SLIDE_TICKS) / MENU_SLIDE_TICKS;
  return Math.round(MENU_SLIDE_DISTANCE * remaining * remaining);
}
function slideOutOffset(ticksSinceClose) {
  const elapsed = Math.min(Math.max(ticksSinceClose, 0), MENU_SLIDE_TICKS) / MENU_SLIDE_TICKS;
  return Math.round(MENU_SLIDE_DISTANCE * elapsed * elapsed);
}
function bobOffset(tick) {
  return Math.floor(tick / MENU_BOB_HALF_PERIOD_TICKS) % 2 === 0 ? 0 : -1;
}
function pressSquashPixels(ticksSincePress) {
  return MENU_PRESS_SQUASH_PIXELS[ticksSincePress] ?? 0;
}
var MenuMotion = class {
  // Pass `{ closed: true }` for a menu that starts hidden and opens later with a new MenuMotion.
  constructor({ closed = false } = {}) {
    this.tick = 0;
    this.ticksSincePress = null;
    this.ticksSinceClose = closed ? MENU_SLIDE_TICKS : null;
  }
  update() {
    this.tick++;
    if (this.ticksSincePress !== null) this.ticksSincePress++;
    if (this.ticksSinceClose !== null) this.ticksSinceClose++;
  }
  press() {
    this.ticksSincePress = 0;
  }
  close() {
    if (this.ticksSinceClose === null) this.ticksSinceClose = 0;
  }
  get offsetY() {
    return this.ticksSinceClose === null ? slideInOffset(this.tick) : slideOutOffset(this.ticksSinceClose);
  }
  get isClosed() {
    return this.ticksSinceClose !== null && this.ticksSinceClose >= MENU_SLIDE_TICKS;
  }
  get squashPixels() {
    return this.ticksSincePress === null ? 0 : pressSquashPixels(this.ticksSincePress);
  }
};
function drawWithMenuMotion(context, motion, draw) {
  context.save();
  context.translate(0, motion.offsetY);
  draw();
  context.restore();
}
function wrapMenuIndex(index, step, count) {
  return ((index + step) % count + count) % count;
}
function drawMenuTitle(context, title, y) {
  drawText(context, title, SCREEN_WIDTH / 2, y, { scale: TITLE_SCALE, align: "center" });
}
function drawPointer(context, x, y, scale, color) {
  const height = GLYPH_HEIGHT * scale;
  const width = Math.ceil(height / 2);
  for (const [fillColor, grow] of [
    [OPTION_OUTLINE_COLOR, 1],
    [color, 0]
  ]) {
    context.fillStyle = fillColor;
    for (let column = 0; column < width; column++) {
      context.fillRect(x + column - grow, y + column - grow, 1 + 2 * grow, height - 2 * column + 2 * grow);
    }
  }
  return width;
}
function drawScrollMark(context, centerX3, y, pointingUp) {
  context.fillStyle = UNSELECTED_COLOR;
  for (let row = 0; row < SCROLL_MARK_SIZE; row++) {
    const halfWidth = pointingUp ? row : SCROLL_MARK_SIZE - 1 - row;
    context.fillRect(centerX3 - halfWidth - 1, y + row, halfWidth * 2 + 2, 1);
  }
}
function drawMenuList(context, { options, selectedIndex, topY, motion, maxRows = options.length }) {
  const rowCount = Math.min(options.length, maxRows);
  const firstIndex = Math.max(0, Math.min(selectedIndex - Math.floor(rowCount / 2), options.length - rowCount));
  for (let row = 0; row < rowCount; row++) {
    const index = firstIndex + row;
    const isSelected = index === selectedIndex;
    const scale = isSelected ? SELECTED_OPTION_SCALE : OPTION_SCALE;
    const color = isSelected ? SELECTED_COLOR : UNSELECTED_COLOR;
    const label = options[index].label;
    const textWidth = measureText(label) * scale;
    const textX = Math.floor((SCREEN_WIDTH - textWidth) / 2);
    const bob = isSelected ? bobOffset(motion.tick) : 0;
    const textY = topY + row * MENU_ROW_HEIGHT + Math.floor((MENU_ROW_HEIGHT - GLYPH_HEIGHT * scale) / 2) + bob;
    drawText(context, label, textX, textY, { scale, color, outlineColor: OPTION_OUTLINE_COLOR });
    if (isSelected) {
      const pointerWidth = Math.ceil(GLYPH_HEIGHT * scale / 2);
      drawPointer(context, textX - POINTER_GAP - pointerWidth + motion.squashPixels, textY, scale, color);
    }
  }
  if (firstIndex > 0) drawScrollMark(context, SCREEN_WIDTH / 2, topY - SCROLL_MARK_SIZE - 1, true);
  if (firstIndex + rowCount < options.length) {
    drawScrollMark(context, SCREEN_WIDTH / 2, topY + rowCount * MENU_ROW_HEIGHT + 1, false);
  }
  return topY + rowCount * MENU_ROW_HEIGHT;
}
function keycapWidth(keyName2) {
  return measureText(keyName2) + 2 * KEYCAP_PADDING_X + 2;
}
function drawKeycap(context, keyName2, x, y) {
  const width = keycapWidth(keyName2);
  context.fillStyle = KEYCAP_BORDER_COLOR;
  context.fillRect(x, y, width, KEYCAP_HEIGHT);
  context.fillStyle = KEYCAP_FILL_COLOR;
  context.fillRect(x + 1, y + 1, width - 2, KEYCAP_HEIGHT - 2);
  context.fillStyle = KEYCAP_HIGHLIGHT_COLOR;
  context.fillRect(x + 1, y + 1, width - 2, 1);
  drawText(context, keyName2, x + 1 + KEYCAP_PADDING_X, y + 1 + KEYCAP_PADDING_Y, {
    scale: BODY_SCALE,
    color: UNSELECTED_COLOR,
    outlineColor: null
  });
  return width;
}
function hintItems(hint, device, padType = "generic") {
  if (device === "touch") return [];
  if (device === "pad" && hint.pad) return hint.pad.map((glyph) => ({ glyph: padGlyphName(glyph, padType) }));
  return hint.keys.map((key) => ({
    text: typeof key === "string" ? key : keyName(boundCode(key.player, key.control))
  }));
}
function rowsForDevice(rows, device) {
  return rows.filter((row) => !row.device || row.device === device);
}
function itemWidth(item) {
  return item.glyph ? GLYPH_SIZE : keycapWidth(item.text);
}
function hintWidth(items, label) {
  const itemsWidth = items.reduce((total, item) => total + itemWidth(item), 0) + (items.length - 1) * KEY_GAP;
  return itemsWidth + KEY_LABEL_GAP + measureText(label) * BODY_SCALE;
}
function drawKeyHints(context, hints, y) {
  const device = getInputDevice();
  if (device === "touch") return;
  const shown = hints.map((hint) => ({ items: hintItems(hint, device, getPadType()), label: hint.label }));
  const totalWidth = shown.reduce((total, { items, label }) => total + hintWidth(items, label), 0) + (shown.length - 1) * HINT_GAP;
  let x = Math.floor((SCREEN_WIDTH - totalWidth) / 2);
  for (const { items, label } of shown) {
    items.forEach((item, index) => {
      if (index > 0) x += KEY_GAP;
      if (item.glyph) {
        drawGlyph(context, item.glyph, x, y + Math.floor((KEYCAP_HEIGHT - GLYPH_SIZE) / 2));
        x += GLYPH_SIZE;
      } else {
        x += drawKeycap(context, item.text, x, y);
      }
    });
    x += KEY_LABEL_GAP;
    drawText(context, label, x, y + 1 + KEYCAP_PADDING_Y, {
      scale: BODY_SCALE,
      color: UNSELECTED_COLOR,
      outlineColor: OPTION_OUTLINE_COLOR
    });
    x += measureText(label) * BODY_SCALE + HINT_GAP;
  }
}
function drawKeyHintRows(context, rows, { topY, width }) {
  const device = getInputDevice();
  const shownRows = device === "touch" ? [] : rowsForDevice(rows, device);
  const left = (SCREEN_WIDTH - width) / 2;
  shownRows.forEach(({ label, color, hints }, index) => {
    const y = topY + index * HINT_ROW_HEIGHT;
    drawText(context, label, left, y + 1 + KEYCAP_PADDING_Y, {
      scale: BODY_SCALE,
      color,
      outlineColor: OPTION_OUTLINE_COLOR
    });
    drawKeyHints(context, hints, y);
  });
}

// ui/menu-input.js
var CONTROLS2 = ["left", "right", "up", "down", "jump", "action", "confirm", "back", "pause"];
var MenuInput = class {
  // initialInput is what is held as the menu opens, so a press held over from the screen before does not count here.
  constructor(initialInput = {}) {
    this.heldByPlayerId = {};
    this.hold(initialInput);
  }
  // Treats everything held right now as already pressed, so it only counts again after a release.
  hold(inputByPlayerId) {
    for (const playerId in inputByPlayerId) {
      const input = inputByPlayerId[playerId] ?? {};
      this.heldByPlayerId[playerId] = Object.fromEntries(CONTROLS2.map((control) => [control, !!input[control]]));
    }
  }
  // Each player's fresh controls this tick, as { control: true }. Call once per tick.
  freshByPlayerId(inputByPlayerId) {
    const freshByPlayerId = {};
    for (const playerId in inputByPlayerId) {
      const input = inputByPlayerId[playerId] ?? {};
      const held = this.heldByPlayerId[playerId] ?? {};
      freshByPlayerId[playerId] = Object.fromEntries(
        CONTROLS2.map((control) => [control, !!input[control] && !held[control]])
      );
    }
    this.heldByPlayerId = {};
    this.hold(inputByPlayerId);
    return freshByPlayerId;
  }
  // Each seated player's presses this tick: { left, right, confirm, back }. Call once per tick.
  pressesByPlayerId(inputByPlayerId) {
    const pressesByPlayerId = {};
    for (const [playerId, fresh] of Object.entries(this.freshByPlayerId(inputByPlayerId))) {
      pressesByPlayerId[playerId] = {
        left: fresh.left,
        right: fresh.right,
        confirm: fresh.jump || fresh.confirm,
        back: fresh.action || fresh.back
      };
    }
    return pressesByPlayerId;
  }
  // Everyone's presses this tick for a shared menu: { previous, next, left, right, up, down, confirm, back }. Call once
  // per tick.
  presses(inputByPlayerId) {
    const merged = {
      left: false,
      right: false,
      up: false,
      down: false,
      confirm: false,
      back: false
    };
    for (const fresh of Object.values(this.freshByPlayerId(inputByPlayerId))) {
      for (const name in merged) merged[name] ||= fresh[name];
      merged.back ||= fresh.pause;
    }
    return { ...merged, previous: merged.left || merged.up, next: merged.right || merged.down };
  }
};
function menuStep(presses) {
  return (presses.next ? 1 : 0) - (presses.previous ? 1 : 0);
}

// ui/menu-options.js
var BACKDROP_COLOR = "rgba(20, 20, 40, 0.7)";
function drawMenuBackdrop(context) {
  context.fillStyle = BACKDROP_COLOR;
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}

// ui/pause-menu.js
var TITLE_GAP = 14;
var HINT_GAP2 = 14;
var HINTS = [MOVE_HINT, SELECT_HINT, { ...BACK_HINT, label: "Resume" }];
function pauseLayout(options) {
  const panelHeight = menuListHeight(options.length);
  const stackHeight = TITLE_HEIGHT + TITLE_GAP + panelHeight + HINT_GAP2 + KEYCAP_HEIGHT;
  const titleY = Math.floor((SCREEN_HEIGHT - stackHeight) / 2);
  return { titleY, menuTopY: titleY + TITLE_HEIGHT + TITLE_GAP };
}
function drawPauseMenu(context, { options, selectedIndex, motion }) {
  drawMenuBackdrop(context);
  const { titleY, menuTopY } = pauseLayout(options);
  drawWithMenuMotion(context, motion, () => {
    drawMenuTitle(context, "Paused", titleY);
    const panelBottomY = drawMenuList(context, { options, selectedIndex, topY: menuTopY, motion });
    drawKeyHints(context, HINTS, panelBottomY + HINT_GAP2);
  });
}

// ui/controls-menu.js
var TITLE_GAP2 = 10;
var MESSAGE_GAP = 6;
var MESSAGE_HEIGHT = 5;
var HINT_GAP3 = 6;
var REFUSED_COLOR = "#e43b44";
var TEXT_OUTLINE_COLOR = "#3e2731";
var WAITING_HINTS = [{ ...BACK_HINT, keys: ["Esc"], label: "Cancel" }];
var VISIBLE_ROWS = 7;
var KEYBOARD_PLAYER_IDS = ["red", "blue"];
function capitalized(word) {
  return word[0].toUpperCase() + word.slice(1);
}
function controlsMenuOptions(waiting = null) {
  const options = [];
  for (const playerId of KEYBOARD_PLAYER_IDS) {
    for (const control of REMAPPABLE_CONTROLS) {
      const isWaiting = waiting?.playerId === playerId && waiting.control === control;
      const value = isWaiting ? "Press a key" : keyName(boundCode(playerId, control));
      options.push({ id: "key", playerId, control, label: `${capitalized(playerId)} ${control}: ${value}` });
    }
  }
  options.push({ id: "reset", label: "Reset to defaults" });
  options.push({ id: "back", label: "Back" });
  return options;
}
function controlsLayout(options) {
  const panelHeight = menuListHeight(options.length, VISIBLE_ROWS);
  const stackHeight = TITLE_HEIGHT + TITLE_GAP2 + panelHeight + MESSAGE_GAP + MESSAGE_HEIGHT + HINT_GAP3 + KEYCAP_HEIGHT;
  const titleY = Math.floor((SCREEN_HEIGHT - stackHeight) / 2);
  return { titleY, menuTopY: titleY + TITLE_HEIGHT + TITLE_GAP2 };
}
var ControlsMenu = class {
  constructor({ events, onChange, initialInput = {} }) {
    this.events = events;
    this.onChange = onChange;
    this.selectedIndex = 0;
    this.waiting = null;
    this.message = "";
    this.motion = new MenuMotion();
    this.menuInput = new MenuInput(initialInput);
  }
  get options() {
    return controlsMenuOptions(this.waiting);
  }
  // Returns true on the tick the screen closes.
  update(inputByPlayerId) {
    this.motion.update();
    const presses = this.menuInput.presses(inputByPlayerId);
    if (this.waiting) {
      this.updateWaiting(presses);
      return false;
    }
    const options = this.options;
    const step = menuStep(presses);
    if (step !== 0) {
      this.selectedIndex = wrapMenuIndex(this.selectedIndex, step, options.length);
      this.events?.emit("menu-moved", {});
    }
    if (presses.back) return true;
    if (!presses.confirm) return false;
    const option = options[this.selectedIndex];
    if (option.id === "back") return true;
    this.events?.emit("menu-selected", {});
    this.motion.press();
    this.message = "";
    if (option.id === "reset") {
      resetKeyBindings();
      this.onChange?.();
    } else {
      this.waiting = { playerId: option.playerId, control: option.control };
      keyCapture.start();
    }
    return false;
  }
  updateWaiting(presses) {
    const code = keyCapture.take();
    if (presses.back || code === "Escape") {
      this.stopWaiting();
      return;
    }
    if (code === null) return;
    const result = assignKey(this.waiting.playerId, this.waiting.control, code);
    this.message = result.ok ? "" : result.message;
    if (result.ok) this.onChange?.();
    this.stopWaiting();
  }
  stopWaiting() {
    this.waiting = null;
    keyCapture.stop();
  }
  render(context) {
    drawMenuBackdrop(context);
    const options = this.options;
    const { titleY, menuTopY } = controlsLayout(options);
    drawWithMenuMotion(context, this.motion, () => {
      drawMenuTitle(context, "Controls", titleY);
      const panelBottomY = drawMenuList(context, {
        options,
        selectedIndex: this.selectedIndex,
        topY: menuTopY,
        motion: this.motion,
        maxRows: VISIBLE_ROWS
      });
      const messageY = panelBottomY + MESSAGE_GAP;
      drawText(context, this.message, SCREEN_WIDTH / 2, messageY, {
        scale: 1,
        align: "center",
        color: REFUSED_COLOR,
        outlineColor: TEXT_OUTLINE_COLOR
      });
      drawKeyHints(context, this.waiting ? WAITING_HINTS : MENU_HINTS, messageY + MESSAGE_HEIGHT + HINT_GAP3);
    });
  }
};

// ui/settings-menu.js
var TITLE_GAP3 = 14;
var HINT_GAP4 = 14;
function capitalized2(word) {
  return word[0].toUpperCase() + word.slice(1);
}
function settingsMenuOptions(settings2) {
  return [
    { id: "effectsVolume", label: `Effects: ${settings2.effectsVolume}` },
    { id: "screenShake", label: `Screen shake: ${capitalized2(settings2.screenShake)}` },
    { id: "reduceFlashes", label: `Reduce flashes: ${settings2.reduceFlashes ? "On" : "Off"}` },
    { id: "controls", label: "Controls" },
    { id: "back", label: "Back" }
  ];
}
function changeSetting(settings2, settingId, step) {
  if (settingId === "effectsVolume") {
    settings2[settingId] = wrapMenuIndex(settings2[settingId], step, VOLUME_STEPS + 1);
  } else if (settingId === "screenShake") {
    const index = SCREEN_SHAKE_LEVELS.indexOf(settings2.screenShake);
    settings2.screenShake = SCREEN_SHAKE_LEVELS[wrapMenuIndex(index, step, SCREEN_SHAKE_LEVELS.length)];
  } else if (settingId === "reduceFlashes") {
    settings2.reduceFlashes = !settings2.reduceFlashes;
  }
}
function settingsLayout(options) {
  const panelHeight = menuListHeight(options.length);
  const stackHeight = TITLE_HEIGHT + TITLE_GAP3 + panelHeight + HINT_GAP4 + KEYCAP_HEIGHT;
  const titleY = Math.floor((SCREEN_HEIGHT - stackHeight) / 2);
  return { titleY, menuTopY: titleY + TITLE_HEIGHT + TITLE_GAP3 };
}
var SettingsMenu = class {
  constructor({ settings: settings2, events, onChange, initialInput = {} }) {
    this.settings = settings2;
    this.events = events;
    this.onChange = onChange;
    this.selectedIndex = 0;
    this.controlsMenu = null;
    this.motion = new MenuMotion();
    this.menuInput = new MenuInput(initialInput);
  }
  get options() {
    return settingsMenuOptions(this.settings);
  }
  // Returns true on the tick the screen closes.
  update(inputByPlayerId) {
    this.motion.update();
    if (this.controlsMenu) {
      if (this.controlsMenu.update(inputByPlayerId)) {
        this.controlsMenu = null;
        this.menuInput.hold(inputByPlayerId);
      }
      return false;
    }
    const presses = this.menuInput.presses(inputByPlayerId);
    const options = this.options;
    const step = menuStep(presses);
    if (step !== 0) {
      this.selectedIndex = wrapMenuIndex(this.selectedIndex, step, options.length);
      this.events?.emit("menu-moved", {});
    }
    if (presses.back) return true;
    if (!presses.confirm) return false;
    const settingId = options[this.selectedIndex].id;
    if (settingId === "back") return true;
    this.events?.emit("menu-selected", {});
    this.motion.press();
    if (settingId === "controls") {
      this.controlsMenu = new ControlsMenu({
        events: this.events,
        onChange: this.onChange,
        initialInput: inputByPlayerId
      });
      return false;
    }
    changeSetting(this.settings, settingId, 1);
    this.onChange?.();
    return false;
  }
  render(context) {
    if (this.controlsMenu) {
      this.controlsMenu.render(context);
      return;
    }
    drawMenuBackdrop(context);
    const options = this.options;
    const { titleY, menuTopY } = settingsLayout(options);
    drawWithMenuMotion(context, this.motion, () => {
      drawMenuTitle(context, "Settings", titleY);
      const panelBottomY = drawMenuList(context, {
        options,
        selectedIndex: this.selectedIndex,
        topY: menuTopY,
        motion: this.motion
      });
      drawKeyHints(context, MENU_HINTS, panelBottomY + HINT_GAP4);
    });
  }
};

// vfx/googly-eyes.js
var WHITE_DIAMETER = 7;
var PUPIL_DIAMETER = 3;
var MAX_PUPIL_OFFSET = (WHITE_DIAMETER - PUPIL_DIAMETER) / 2;
var LAG_PER_VELOCITY = 1.3;
var DAMPING = 0.1;
var RIM_BOUNCE = 0.7;
var JUMP_KICK = 3;
var HIT_KICK = 4;
var RIM_COLOR = "#3e2731";
var WHITE_COLOR = "#ffffff";
var SHADE_COLOR = "#c0cbdc";
var PUPIL_COLOR = "#181425";
var EYE_STIFFNESSES = [0.16, 0.12];
var EYE_SIZE = WHITE_DIAMETER + 2;
function discSpans(diameter) {
  const radius = diameter / 2;
  const spans = [];
  for (let y = 0; y < diameter; y++) {
    const offsetY = y + 0.5 - radius;
    const halfWidth = Math.sqrt(radius * radius - offsetY * offsetY);
    const start = Math.ceil(radius - 0.5 - halfWidth);
    spans.push([start, diameter - 1 - start]);
  }
  return spans;
}
var EYE_WHITE_SPANS = discSpans(WHITE_DIAMETER);
var PUPIL_SPANS = discSpans(PUPIL_DIAMETER);
function isWhite(x, y) {
  const span = EYE_WHITE_SPANS[y];
  return span !== void 0 && x >= span[0] && x <= span[1];
}
function pupilPixelsAt(offsetX, offsetY) {
  const left = MAX_PUPIL_OFFSET + offsetX;
  const top = MAX_PUPIL_OFFSET + offsetY;
  return PUPIL_SPANS.flatMap(([start, end], row) => {
    const pixels = [];
    for (let column = start; column <= end; column++) pixels.push([left + column, top + row]);
    return pixels;
  });
}
var eyeCanvas = null;
function eyeImage() {
  if (eyeCanvas) return eyeCanvas;
  eyeCanvas = document.createElement("canvas");
  eyeCanvas.width = EYE_SIZE;
  eyeCanvas.height = EYE_SIZE;
  const context = eyeCanvas.getContext("2d");
  for (let y = -1; y <= WHITE_DIAMETER; y++) {
    for (let x = -1; x <= WHITE_DIAMETER; x++) {
      let color = null;
      if (isWhite(x, y)) color = isWhite(x + 1, y + 1) ? WHITE_COLOR : SHADE_COLOR;
      else if (isWhite(x + 1, y) || isWhite(x - 1, y) || isWhite(x, y + 1) || isWhite(x, y - 1)) color = RIM_COLOR;
      if (!color) continue;
      context.fillStyle = color;
      context.fillRect(x + 1, y + 1, 1, 1);
    }
  }
  return eyeCanvas;
}
var GooglyEye = class {
  constructor(stiffness) {
    this.stiffness = stiffness;
    this.offsetX = 0;
    this.offsetY = 0;
    this.velocityX = 0;
    this.velocityY = 0;
  }
  update(bodyVelocityX, bodyVelocityY) {
    const restX = -bodyVelocityX * LAG_PER_VELOCITY;
    const restY = -bodyVelocityY * LAG_PER_VELOCITY;
    this.velocityX += (restX - this.offsetX) * this.stiffness - this.velocityX * DAMPING;
    this.velocityY += (restY - this.offsetY) * this.stiffness - this.velocityY * DAMPING;
    this.offsetX += this.velocityX;
    this.offsetY += this.velocityY;
    const distance = Math.hypot(this.offsetX, this.offsetY);
    if (distance <= MAX_PUPIL_OFFSET) return;
    const normalX = this.offsetX / distance;
    const normalY = this.offsetY / distance;
    this.offsetX = normalX * MAX_PUPIL_OFFSET;
    this.offsetY = normalY * MAX_PUPIL_OFFSET;
    const outwardSpeed = this.velocityX * normalX + this.velocityY * normalY;
    if (outwardSpeed > 0) {
      this.velocityX -= (1 + RIM_BOUNCE) * outwardSpeed * normalX;
      this.velocityY -= (1 + RIM_BOUNCE) * outwardSpeed * normalY;
    }
  }
  jump() {
    this.velocityY -= JUMP_KICK;
  }
  // directionX is the way the hit pushes the body: -1 for left, 1 for right. The pupil stays behind and rattles.
  hit(directionX) {
    this.velocityX -= directionX * HIT_KICK;
    this.velocityY -= HIT_KICK / 2;
  }
  // The pupil's pixels, relative to the top left of the eye white. Rounding can push a diagonal pupil past the rim,
  // so it then falls back to truncating, which always fits.
  pupilPixels() {
    const rounded = pupilPixelsAt(Math.round(this.offsetX), Math.round(this.offsetY));
    if (rounded.every(([x, y]) => isWhite(x, y))) return rounded;
    return pupilPixelsAt(Math.trunc(this.offsetX), Math.trunc(this.offsetY));
  }
};
function drawGooglyEye(context, eye, x, y, closed = false) {
  context.drawImage(eyeImage(), x, y);
  if (closed) {
    EYE_WHITE_SPANS.forEach(([start, end], row) => {
      context.fillStyle = row === Math.floor(WHITE_DIAMETER / 2) ? RIM_COLOR : SHADE_COLOR;
      context.fillRect(x + 1 + start, y + 1 + row, end - start + 1, 1);
    });
    return;
  }
  context.fillStyle = PUPIL_COLOR;
  for (const [pupilX, pupilY] of eye.pupilPixels()) context.fillRect(x + 1 + pupilX, y + 1 + pupilY, 1, 1);
}

// vfx/character-body.js
var FRAME_SIZE = 32;
var OUTLINE_OFFSETS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];
var GLOW_OFFSETS = [...OUTLINE_OFFSETS, [-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]];
function drawCharacterBody(context, {
  sprite,
  outlineSprite = null,
  glowSprite = null,
  eyeFramePositions,
  eyes,
  eyesClosed = false,
  centerX: centerX3,
  bottomY,
  width,
  height
}) {
  context.imageSmoothingEnabled = false;
  const left = centerX3 - Math.floor(width / 2);
  const top = bottomY - height;
  if (glowSprite) {
    for (const [offsetX, offsetY] of GLOW_OFFSETS)
      context.drawImage(glowSprite, left + offsetX, top + offsetY, width, height);
  }
  if (outlineSprite) {
    for (const [offsetX, offsetY] of OUTLINE_OFFSETS)
      context.drawImage(outlineSprite, left + offsetX, top + offsetY, width, height);
  }
  context.drawImage(sprite, left, top, width, height);
  const scaleX = width / FRAME_SIZE;
  const scaleY = height / FRAME_SIZE;
  eyeFramePositions.forEach(([frameX, frameY], index) => {
    const eyeCenterX = centerX3 + (frameX + EYE_SIZE / 2 - FRAME_SIZE / 2) * scaleX;
    const eyeCenterY = bottomY + (frameY + EYE_SIZE / 2 - FRAME_SIZE) * scaleY;
    drawGooglyEye(
      context,
      eyes[index],
      Math.round(eyeCenterX - EYE_SIZE / 2),
      Math.round(eyeCenterY - EYE_SIZE / 2),
      eyesClosed
    );
  });
}

// ui/results-menu.js
var BANNER_TEXT = "Winner";
var BANNER_TEXT_SCALE = 3;
var BANNER_TEXT_HEIGHT = 15;
var BANNER_TOP_Y = 20;
var OUTLINE_COLOR = "#3e2731";
var PEDESTAL_BLOCK_SIZE = 32;
var PEDESTAL_BLOCKS = 2;
var PEDESTAL_WIDTH = PEDESTAL_BLOCK_SIZE * PEDESTAL_BLOCKS;
var CHARACTER_SINK_PIXELS = 1;
var LOSER_GAP = 12;
var FAR_LOSER_GAP = 4;
var STAGE_WIDTH_BY_PLAYER_COUNT = { 2: 192, 3: 192, 4: 256 };
var STAGE_TOP_Y = 48;
var STAGE_HEIGHT = 92;
var FLOOR_HEIGHT = 4;
var FLOOR_COLOR = "#3a4466";
var FLOOR_EDGE_COLOR = "#5a6988";
var STATS_PANEL_WIDTH = 128;
var STATS_PANEL_HEIGHT = 76;
var STATS_PANEL_MARGIN_X = 48;
var STATS_PANEL_TOP_Y = 64;
var STATS_GRID_TOP_Y = 48;
var STATS_GRID_GAP = 8;
var STATS_NAME_HEIGHT = 18;
var STATS_ROW_HEIGHT = 12;
var STATS_LABEL_COLOR = "#c0cbdc";
var AWARD_COLOR = "#feae34";
var AWARD_FLASH_COLOR = "#ffffff";
var AWARD_FLASH_TICKS = 4;
var MENU_TOP_Y = 172;
var HINT_GAP5 = 14;
var HINTS2 = [MOVE_HINT, SELECT_HINT];
function statsPanelBoxes(playerCount) {
  const columnXs = [STATS_PANEL_MARGIN_X, SCREEN_WIDTH - STATS_PANEL_MARGIN_X - STATS_PANEL_WIDTH];
  return Array.from({ length: playerCount }, (_, index) => {
    const row = playerCount === 2 ? 0 : Math.floor(index / 2);
    const topY = playerCount === 2 ? STATS_PANEL_TOP_Y : STATS_GRID_TOP_Y;
    return {
      x: columnXs[index % 2],
      y: topY + row * (STATS_PANEL_HEIGHT + STATS_GRID_GAP),
      width: STATS_PANEL_WIDTH,
      height: STATS_PANEL_HEIGHT
    };
  });
}
function resultsLayout({ winnerIndex, playerCount, menuHeight }) {
  const stageWidth = STAGE_WIDTH_BY_PLAYER_COUNT[playerCount];
  const stage = { x: (SCREEN_WIDTH - stageWidth) / 2, y: STAGE_TOP_Y, width: stageWidth, height: STAGE_HEIGHT };
  const floorY = stage.y + stage.height - 2 - FLOOR_HEIGHT;
  const pedestalTopY = floorY - PEDESTAL_BLOCK_SIZE;
  const pedestalX = (SCREEN_WIDTH - PEDESTAL_WIDTH) / 2;
  const sides = winnerIndex === 0 ? ["right", "left", "right"] : ["left", "right", "left"];
  const placedBySide = { left: 0, right: 0 };
  const losers = sides.slice(0, playerCount - 1).map((side) => {
    const step = placedBySide[side]++ * (FRAME_SIZE + FAR_LOSER_GAP);
    const x = side === "right" ? pedestalX + PEDESTAL_WIDTH + LOSER_GAP + step : pedestalX - LOSER_GAP - FRAME_SIZE - step;
    return { x, y: floorY - FRAME_SIZE, width: FRAME_SIZE, height: FRAME_SIZE };
  });
  const bannerWidth = measureText(BANNER_TEXT) * BANNER_TEXT_SCALE;
  const menuBottomY = MENU_TOP_Y + menuHeight;
  return {
    stage,
    floorY,
    banner: {
      x: Math.floor((SCREEN_WIDTH - bannerWidth) / 2),
      y: BANNER_TOP_Y,
      width: bannerWidth,
      height: BANNER_TEXT_HEIGHT
    },
    winner: {
      x: (SCREEN_WIDTH - FRAME_SIZE) / 2,
      y: pedestalTopY - FRAME_SIZE,
      width: FRAME_SIZE,
      height: FRAME_SIZE
    },
    pedestal: { x: pedestalX, y: pedestalTopY, width: PEDESTAL_WIDTH, height: PEDESTAL_BLOCK_SIZE },
    losers,
    statsPanels: statsPanelBoxes(playerCount),
    menuTopY: MENU_TOP_Y,
    hintY: menuBottomY + HINT_GAP5,
    hintBottomY: menuBottomY + HINT_GAP5 + KEYCAP_HEIGHT
  };
}
function drawBanner(context, banner, color) {
  drawText(context, BANNER_TEXT, banner.x, banner.y, { scale: BANNER_TEXT_SCALE, color, outlineColor: OUTLINE_COLOR });
}
function drawFloor(context, { stage, floorY }) {
  context.fillStyle = FLOOR_COLOR;
  context.fillRect(stage.x, floorY, stage.width, FLOOR_HEIGHT);
  context.fillStyle = FLOOR_EDGE_COLOR;
  context.fillRect(stage.x, floorY, stage.width, 1);
}
function drawPedestal(context, pedestal, blockSprites) {
  for (let block = 0; block < PEDESTAL_BLOCKS; block++)
    context.drawImage(blockSprites[`block-big-${block % 2}`], pedestal.x + block * PEDESTAL_BLOCK_SIZE, pedestal.y);
}
function drawCharacter(context, { player, box, matchScene, pose = {} }) {
  drawCharacterBody(context, {
    sprite: matchScene.sprites[player.character.spriteName].body,
    eyeFramePositions: player.character.eyeFramePositions,
    eyes: matchScene.playerEyes.eyesFor(player.id),
    eyesClosed: pose.eyes === "closed",
    centerX: box.x + box.width / 2 + (pose.x ?? 0),
    bottomY: box.y + box.height + CHARACTER_SINK_PIXELS + (pose.y ?? 0),
    width: box.width + (pose.width ?? 0),
    height: box.height + (pose.height ?? 0)
  });
}
var ORDINALS = ["1st", "2nd", "3rd", "4th"];
function drawStats(context, column, player, rank, matchScene, awardReveal) {
  const centerX3 = column.x + column.width / 2;
  drawText(context, player.character.displayName, centerX3, column.y, {
    scale: 2,
    align: "center",
    color: player.color,
    outlineColor: OUTLINE_COLOR
  });
  const rows = [`Rounds won ${matchScene.wins[player.id]}`, `Falls ${matchScene.matchStats.fallsIn[player.id]}`];
  if (rank) rows.unshift(`${ORDINALS[rank - 1]} place`);
  const firstRowY = column.y + STATS_NAME_HEIGHT;
  rows.forEach((text, index) => {
    drawText(context, text, centerX3, firstRowY + index * STATS_ROW_HEIGHT, {
      scale: 1,
      align: "center",
      color: STATS_LABEL_COLOR,
      outlineColor: OUTLINE_COLOR
    });
  });
  const ticksSinceShown = awardReveal?.ticksSinceShown(player.id) ?? -1;
  if (ticksSinceShown < 0) return;
  const hop = Math.max(0, Math.floor((AWARD_POP_TICKS - ticksSinceShown) / 2));
  drawText(context, awardReveal.awardFor(player.id).label, centerX3, firstRowY + rows.length * STATS_ROW_HEIGHT - hop, {
    scale: 1,
    align: "center",
    color: ticksSinceShown < AWARD_FLASH_TICKS ? AWARD_FLASH_COLOR : AWARD_COLOR,
    outlineColor: OUTLINE_COLOR
  });
}
function drawResultsMenu(context, { matchScene, options, selectedIndex, motion, awardReveal }) {
  const winnerIndex = matchScene.players.findIndex((player) => player.id === matchScene.winnerId);
  const winner = matchScene.players[winnerIndex];
  const playerCount = matchScene.players.length;
  const ranked = rankPlayers(
    matchScene.players.map((player) => player.id),
    matchScene.wins
  ).map(({ playerId, rank }) => ({ player: matchScene.players.find((player) => player.id === playerId), rank }));
  const losers = ranked.filter(({ player }) => player !== winner);
  const menuHeight = menuListHeight(options.length);
  const layout = resultsLayout({ winnerIndex, playerCount, menuHeight });
  drawMenuBackdrop(context);
  drawWithMenuMotion(context, motion, () => {
    drawBanner(context, layout.banner, winner.color);
    drawFloor(context, layout);
    drawPedestal(context, layout.pedestal, matchScene.level.tileSprites);
    losers.forEach(({ player }, index) => drawCharacter(context, { player, box: layout.losers[index], matchScene }));
    const winnerPose = matchScene.characterAnimations?.poseFor(winner);
    drawCharacter(context, { player: winner, box: layout.winner, matchScene, pose: winnerPose });
    if (playerCount === 2) {
      matchScene.players.forEach(
        (player, index) => drawStats(context, layout.statsPanels[index], player, null, matchScene, awardReveal)
      );
    } else {
      ranked.forEach(
        ({ player, rank }, index) => drawStats(context, layout.statsPanels[index], player, rank, matchScene, awardReveal)
      );
    }
    drawMenuList(context, { options, selectedIndex, topY: layout.menuTopY, motion });
    drawKeyHints(context, HINTS2, layout.hintY);
  });
  matchScene.confetti?.render(context);
}

// engine/events.js
var EventEmitter = class {
  constructor() {
    this.listenersByEventName = /* @__PURE__ */ new Map();
  }
  on(eventName, listener) {
    if (!this.listenersByEventName.has(eventName)) this.listenersByEventName.set(eventName, []);
    this.listenersByEventName.get(eventName).push(listener);
  }
  emit(eventName, eventData) {
    for (const listener of this.listenersByEventName.get(eventName) ?? []) listener(eventData);
  }
};

// ui/menu-screen.js
var MENU_BACKGROUND_COLOR = "#141428";
var NO_WATER_LINE_Y = SCREEN_HEIGHT + 4;

// ui/card-icons.js
var CARD_ICON_WIDTH = 10;
var CARD_ICON_HEIGHT = 10;
var CARD_ICON_OUTLINE_MARGIN = 2;
var ICON_PIXEL_SCALE = 2;
var ICON_PIXELS = {
  dash: ["#.#..", ".#.#.", "..#.#", ".#.#.", "#.#.."],
  rocket: ["..#..", ".###.", ".###.", "#####", "#.#.#"],
  bouncePad: ["..#..", ".###.", "..#..", ".....", "#####"],
  bomb: ["...#.", "..#..", ".###.", "#####", ".###."],
  banana: ["...##", "..##.", ".##..", "##...", "#...."],
  magnet: [".###.", "#...#", "#...#", "#...#", "##.##"],
  springShoes: ["#####", "#....", "#####", "....#", "#####"],
  freeze: ["#.#.#", ".###.", "#####", ".###.", "#.#.#"]
};
var ICON_OUTLINE_OFFSETS = [
  [-ICON_PIXEL_SCALE, 0],
  [ICON_PIXEL_SCALE, 0],
  [0, -ICON_PIXEL_SCALE],
  [0, ICON_PIXEL_SCALE],
  [-ICON_PIXEL_SCALE, -ICON_PIXEL_SCALE],
  [ICON_PIXEL_SCALE, -ICON_PIXEL_SCALE],
  [-ICON_PIXEL_SCALE, ICON_PIXEL_SCALE],
  [ICON_PIXEL_SCALE, ICON_PIXEL_SCALE]
];
function fillPixels(context, rows, x, y, color) {
  context.fillStyle = color;
  rows.forEach(
    (row, rowIndex) => [...row].forEach((cell, columnIndex) => {
      if (cell === "#")
        context.fillRect(
          x + columnIndex * ICON_PIXEL_SCALE,
          y + rowIndex * ICON_PIXEL_SCALE,
          ICON_PIXEL_SCALE,
          ICON_PIXEL_SCALE
        );
    })
  );
}
function drawOutlined(context, rows, x, y, outlineColor) {
  for (const [offsetX, offsetY] of ICON_OUTLINE_OFFSETS)
    fillPixels(context, rows, x + offsetX, y + offsetY, outlineColor);
  fillPixels(context, rows, x, y, "#fff");
}
function drawFlashing(context, rows, x, y, outlineColor) {
  context.fillStyle = outlineColor;
  context.fillRect(
    x - CARD_ICON_OUTLINE_MARGIN,
    y - CARD_ICON_OUTLINE_MARGIN,
    CARD_ICON_WIDTH + CARD_ICON_OUTLINE_MARGIN * 2,
    CARD_ICON_HEIGHT + CARD_ICON_OUTLINE_MARGIN * 2
  );
  fillPixels(context, rows, x, y, "#fff");
}
function drawCardIcon(context, cardName, x, y, outlineColor, { flashing = false } = {}) {
  const rows = ICON_PIXELS[cardName];
  if (!rows) return;
  if (flashing) drawFlashing(context, rows, x, y, outlineColor);
  else drawOutlined(context, rows, x, y, outlineColor);
}

// ui/held-card-flash.js
var FLASH_TICKS = 12;
var HeldCardFlashTracker = class {
  constructor() {
    this.playedByPlayerId = {};
  }
  notePlayed(playerId, cardName, tick) {
    this.playedByPlayerId[playerId] = { cardName, tick };
  }
  // Returns the played card's name while its flash is still running at currentTick, or null
  // once FLASH_TICKS have passed (or nothing was ever played).
  flashingCardName(playerId, currentTick) {
    const played = this.playedByPlayerId[playerId];
    if (!played) return null;
    return currentTick - played.tick < FLASH_TICKS ? played.cardName : null;
  }
};

// ui/screen-wrap.js
function drawFollowingWrap(context, player, x, y, draw) {
  draw(context, x, y);
  if (player.x < 0) draw(context, x + SCREEN_WIDTH, y);
  else if (player.x + player.width > SCREEN_WIDTH) draw(context, x - SCREEN_WIDTH, y);
}

// ui/held-card-icons.js
var ICON_GAP_ABOVE_HEAD = 6;
var USES_GAP = 2;
var USES_TEXT_HEIGHT = TEXT_GLYPH_HEIGHT;
var USES_COLOR = "#fee761";
var flashTrackersByScene = /* @__PURE__ */ new WeakMap();
function heldCardFlashTracker(scene) {
  let tracker = flashTrackersByScene.get(scene);
  if (!tracker) {
    tracker = new HeldCardFlashTracker();
    scene.events.on("card-played", ({ playerId, cardName }) => tracker.notePlayed(playerId, cardName, scene.tickCount));
    flashTrackersByScene.set(scene, tracker);
  }
  return tracker;
}
function heldCardIconSlotY(player) {
  return Math.round(player.y) - CARD_ICON_HEIGHT - ICON_GAP_ABOVE_HEAD;
}
function drawHeldCardIcons(context, scene) {
  const tracker = heldCardFlashTracker(scene);
  for (const player of scene.players) {
    const flashedCardName = tracker.flashingCardName(player.id, scene.tickCount);
    const cardName = player.heldCardName ?? flashedCardName;
    if (!cardName || player.blownUp) continue;
    const x = Math.round(player.x + player.width / 2 - CARD_ICON_WIDTH / 2);
    const y = heldCardIconSlotY(player);
    const flashing = !player.heldCardName && Boolean(flashedCardName);
    drawFollowingWrap(context, player, x, y, (context2, x2, y2) => {
      drawCardIcon(context2, cardName, x2, y2, player.color, { flashing });
      if (player.heldCardUsesRemaining > 1) {
        drawText(
          context2,
          `x${player.heldCardUsesRemaining}`,
          x2 + CARD_ICON_WIDTH + USES_GAP,
          y2 + CARD_ICON_HEIGHT - USES_TEXT_HEIGHT,
          {
            scale: 1,
            color: USES_COLOR
          }
        );
      }
    });
  }
}

// ui/player-shapes.js
var SHAPE_ROWS_BY_PLAYER_ID = {
  red: [".###.", "#####", "#####", "#####", ".###."],
  blue: ["#####", "#####", "#####", "#####", "#####"],
  green: ["..#..", "..#..", ".###.", ".###.", "#####"],
  yellow: ["..#..", ".###.", "#####", ".###.", "..#.."]
};
var PLAYER_SHAPE_SIZE = 5;
var OUTLINE_OFFSETS2 = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1]
];
function playerShapeRows(playerId) {
  return SHAPE_ROWS_BY_PLAYER_ID[playerId];
}
function fillShape(context, rows, x, y, scale, color) {
  context.fillStyle = color;
  rows.forEach(
    (row, rowIndex) => [...row].forEach((cell, columnIndex) => {
      if (cell === "#") context.fillRect(x + columnIndex * scale, y + rowIndex * scale, scale, scale);
    })
  );
}
function drawPlayerShape(context, playerId, x, y, { scale = 1, color, outlineColor = "#181425" }) {
  const rows = playerShapeRows(playerId);
  if (!rows) return;
  for (const [offsetX, offsetY] of OUTLINE_OFFSETS2)
    fillShape(context, rows, x + offsetX * scale, y + offsetY * scale, scale, outlineColor);
  fillShape(context, rows, x, y, scale, color);
}

// ui/player-tags.js
var GAP_ABOVE_ICON = 4;
var TOP_EDGE_MARGIN = 2;
var TAG_SCALE = 2;
var SHAPE_GAP = 4;
var TAG_LABEL_BY_PLAYER_ID = { red: "P1", blue: "P2", green: "P3", yellow: "P4" };
function playerTagPosition(player) {
  const x = Math.round(player.x + player.width / 2);
  const iconOutlinedTopY = heldCardIconSlotY(player) - CARD_ICON_OUTLINE_MARGIN;
  const fittedY = iconOutlinedTopY - GAP_ABOVE_ICON - TEXT_GLYPH_HEIGHT - TEXT_OUTLINE_MARGIN;
  const y = Math.max(TOP_EDGE_MARGIN + TEXT_OUTLINE_MARGIN, fittedY);
  return { x, y };
}
function drawPlayerTags(context, scene) {
  for (const player of scene.players) {
    const label = TAG_LABEL_BY_PLAYER_ID[player.id];
    if (!label || player.blownUp) continue;
    const { x, y } = playerTagPosition(player);
    const shapeWidth = PLAYER_SHAPE_SIZE * TAG_SCALE;
    const tagWidth = shapeWidth + SHAPE_GAP + measureText(label) * TAG_SCALE;
    drawFollowingWrap(context, player, x, y, (context2, x2, y2) => {
      const left = x2 - Math.floor(tagWidth / 2);
      drawPlayerShape(context2, player.id, left, y2, { scale: TAG_SCALE, color: player.outlineColor ?? player.color });
      drawText(context2, label, left + shapeWidth + SHAPE_GAP, y2, { scale: TAG_SCALE, color: player.color });
    });
  }
}

// ui/select-card.js
var SELECT_CARD_WIDTH = 148;
var SELECT_CARD_HEIGHT = 120;
var CARD_GAP = 8;
var LABEL_OFFSET_Y = 6;
var LABEL_SCALE = 2;
var NAME_SCALE = 2;
var OUTLINE_COLOR2 = "#3e2731";
var BADGE_INSET = 8;
var PEDESTAL_BLOCK_SIZE2 = 32;
var PEDESTAL_BLOCKS2 = 2;
var CHARACTER_SINK_PIXELS2 = 1;
var MESSAGE_OFFSET_Y = 50;
var MESSAGE_LINE_HEIGHT_BY_TEXT_SCALE = { 1: 12, 2: 16 };
var MESSAGE_GAP_BELOW_LABEL = 2;
var LAYOUT_BY_TEXT_SCALE = {
  1: { pedestalOffsetY: 60, nameOffsetY: 94, statusOffsetY: 110 },
  2: { pedestalOffsetY: 52, nameOffsetY: 88, statusOffsetY: 104 }
};
var MESSAGE_MAX_WIDTH = SELECT_CARD_WIDTH - 2 * BADGE_INSET;
var PICK_ARROW_DEPTH = 5;
var PICK_ARROW_OFFSET_X = 48;
var PICK_ARROW_HEIGHT_ABOVE_PEDESTAL = 20;
var EMPTY_COLOR = "#8b9bb4";
var PORTRAIT_EYES = EYE_STIFFNESSES.map((stiffness) => new GooglyEye(stiffness));
function selectCardBox(seatIndex, topY) {
  const totalWidth = PLAYERS.length * SELECT_CARD_WIDTH + (PLAYERS.length - 1) * CARD_GAP;
  return {
    x: (SCREEN_WIDTH - totalWidth) / 2 + seatIndex * (SELECT_CARD_WIDTH + CARD_GAP),
    y: topY,
    width: SELECT_CARD_WIDTH,
    height: SELECT_CARD_HEIGHT
  };
}
function textRows(y, scale) {
  const margin = textOutlineMargin(scale);
  return { top: y - margin, bottom: y + TEXT_GLYPH_HEIGHT / 2 * scale + margin };
}
function drawCenteredLine(context, text, centerX3, y, color, scale = 1) {
  drawText(context, text, centerX3, y, { scale, align: "center", color, outlineColor: OUTLINE_COLOR2 });
}
function selectCardMessageLines(text, textScale) {
  const lines = [];
  for (const word of text.split(" ")) {
    const candidate = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && measureText(candidate) * textScale <= MESSAGE_MAX_WIDTH) lines[lines.length - 1] = candidate;
    else lines.push(word);
  }
  return lines;
}
function drawPickArrows(context, centerX3, topY, color) {
  context.fillStyle = color;
  for (let row = 0; row < PICK_ARROW_DEPTH * 2 - 1; row++) {
    const width = PICK_ARROW_DEPTH - Math.abs(row - (PICK_ARROW_DEPTH - 1));
    context.fillRect(centerX3 - PICK_ARROW_OFFSET_X - width, topY + row, width, 1);
    context.fillRect(centerX3 + PICK_ARROW_OFFSET_X, topY + row, width, 1);
  }
}
function drawSeatLabel(context, box, spawn) {
  const text = `${spawn.id[0].toUpperCase()}${spawn.id.slice(1)}`;
  drawCenteredLine(context, text, box.x + box.width / 2, box.y + LABEL_OFFSET_Y, spawn.color, LABEL_SCALE);
}
function drawEmptySelectCard(context, box, spawn, lines, textScale = 1) {
  drawSeatLabel(context, box, spawn);
  const centerX3 = box.x + box.width / 2;
  for (const line of emptySelectCardLines(lines, textScale)) {
    drawCenteredLine(context, line.text, centerX3, box.y + line.offsetY, EMPTY_COLOR, textScale);
  }
}
function emptySelectCardLines(lines, textScale = 1) {
  const shownLines = textScale === 1 ? lines : lines.flatMap((line) => selectCardMessageLines(line, textScale));
  const lineHeight = MESSAGE_LINE_HEIGHT_BY_TEXT_SCALE[textScale];
  const lowestTopY = textRows(LABEL_OFFSET_Y, LABEL_SCALE).bottom + MESSAGE_GAP_BELOW_LABEL + textOutlineMargin(textScale);
  const topY = Math.max(lowestTopY, MESSAGE_OFFSET_Y - Math.floor((shownLines.length - 1) * lineHeight / 2));
  return shownLines.map((text, index) => ({ text, offsetY: topY + index * lineHeight }));
}
function drawSelectCard(context, card) {
  const { box, spawn, character, sprites, pose, canPick, status, textScale = 1 } = card;
  const layout = LAYOUT_BY_TEXT_SCALE[textScale];
  const centerX3 = box.x + box.width / 2;
  drawSeatLabel(context, box, spawn);
  const labelY2 = box.y + LABEL_OFFSET_Y + LABEL_SCALE * 2;
  if (card.leftBadge) {
    drawText(context, card.leftBadge.text, box.x + BADGE_INSET, labelY2, {
      scale: 1,
      color: card.leftBadge.color,
      outlineColor: OUTLINE_COLOR2
    });
  }
  if (card.rightBadge) {
    drawText(context, card.rightBadge.text, box.x + box.width - BADGE_INSET, labelY2, {
      scale: 1,
      align: "right",
      color: card.rightBadge.color,
      outlineColor: OUTLINE_COLOR2
    });
  }
  const pedestalY = box.y + layout.pedestalOffsetY;
  for (let block = 0; block < PEDESTAL_BLOCKS2; block++) {
    const blockX = centerX3 - PEDESTAL_BLOCKS2 * PEDESTAL_BLOCK_SIZE2 / 2 + block * PEDESTAL_BLOCK_SIZE2;
    context.drawImage(sprites.stoneBlocks[`block-big-${block % 2}`], blockX, pedestalY);
  }
  drawCharacterBody(context, {
    sprite: sprites[character.spriteName].body,
    eyeFramePositions: character.eyeFramePositions,
    eyes: PORTRAIT_EYES,
    centerX: centerX3,
    bottomY: pedestalY + CHARACTER_SINK_PIXELS2 - pose.offsetY,
    width: pose.width,
    height: pose.height
  });
  if (canPick) drawPickArrows(context, centerX3, pedestalY - PICK_ARROW_HEIGHT_ABOVE_PEDESTAL, character.tagColor);
  const nameY = box.y + layout.nameOffsetY;
  drawCenteredLine(context, character.displayName, centerX3, nameY, character.tagColor, NAME_SCALE);
  drawCenteredLine(context, status.text, centerX3, box.y + layout.statusOffsetY, status.color, textScale);
}

// ui/select-card-motion.js
var HOP_TICKS = 24;
var HOP_HEIGHT = 10;
var SEAT_SLIDE_TICKS = 16;
var CHEER_HOP_TICKS = 16;
var CHEER_HOP_HEIGHT = 8;
var LANDING_SQUASH_PIXELS = [4, 3, 2, 1];
var STRETCH_MIN_HEIGHT = 5;
var STRETCH_PIXELS = 2;
var CHEER_TICKS = 2 * CHEER_HOP_TICKS + LANDING_SQUASH_PIXELS.length;
var RESTING_POSE = { offsetY: 0, width: FRAME_SIZE, height: FRAME_SIZE };
function arcHeight(ticks, duration, height) {
  return Math.round(height * 4 * ticks * (duration - ticks) / (duration * duration));
}
function poseFor(offsetY, squashPixels) {
  const stretchPixels = offsetY >= STRETCH_MIN_HEIGHT ? STRETCH_PIXELS : 0;
  return {
    offsetY,
    width: FRAME_SIZE + squashPixels - stretchPixels,
    height: FRAME_SIZE - squashPixels + stretchPixels
  };
}
function hopPose(ticksSinceHop) {
  if (ticksSinceHop < 0) return RESTING_POSE;
  if (ticksSinceHop < HOP_TICKS) return poseFor(arcHeight(ticksSinceHop, HOP_TICKS, HOP_HEIGHT), 0);
  return poseFor(0, LANDING_SQUASH_PIXELS[ticksSinceHop - HOP_TICKS] ?? 0);
}
function cheerPose(ticksSinceCheer) {
  if (ticksSinceCheer < 0) return RESTING_POSE;
  if (ticksSinceCheer < 2 * CHEER_HOP_TICKS) {
    const ticksIntoHop = ticksSinceCheer % CHEER_HOP_TICKS;
    const squash = ticksSinceCheer >= CHEER_HOP_TICKS ? LANDING_SQUASH_PIXELS[ticksIntoHop] ?? 0 : 0;
    return poseFor(arcHeight(ticksIntoHop, CHEER_HOP_TICKS, CHEER_HOP_HEIGHT), squash);
  }
  return poseFor(0, LANDING_SQUASH_PIXELS[ticksSinceCheer - 2 * CHEER_HOP_TICKS] ?? 0);
}
function seatSlideOffsetX(ticksSinceJoin, cardBox) {
  const remaining = 1 - Math.min(Math.max(ticksSinceJoin, 0), SEAT_SLIDE_TICKS) / SEAT_SLIDE_TICKS;
  const fromLeft = cardBox.x + cardBox.width / 2 < SCREEN_WIDTH / 2;
  const distance = fromLeft ? -(cardBox.x + cardBox.width) : SCREEN_WIDTH - cardBox.x;
  return Math.round(distance * remaining * remaining);
}
var SelectCardMotion = class {
  constructor() {
    this.tick = 0;
    this.joinTickBySeat = {};
    this.hopTickBySeat = {};
    this.cheerTickBySeat = {};
    this.seenSeats = null;
  }
  update() {
    this.tick++;
  }
  join(seat) {
    this.joinTickBySeat[seat] = this.tick;
  }
  hop(seat) {
    this.hopTickBySeat[seat] = this.tick;
  }
  cheer(seat) {
    this.cheerTickBySeat[seat] = this.tick;
  }
  slideOffsetX(seat, cardBox) {
    if (!(seat in this.joinTickBySeat)) return 0;
    return seatSlideOffsetX(this.tick - this.joinTickBySeat[seat], cardBox);
  }
  // The most recent of the hop and the cheer decides the pose.
  pose(seat) {
    const hopTick = this.hopTickBySeat[seat] ?? -Infinity;
    const cheerTick = this.cheerTickBySeat[seat] ?? -Infinity;
    if (cheerTick > hopTick) return cheerPose(this.tick - cheerTick);
    if (hopTick > -Infinity) return hopPose(this.tick - hopTick);
    return RESTING_POSE;
  }
  // For rooms whose seats come from the network: compares the seats with the ones seen last time, starts the
  // matching motion and returns what changed as [{ seat, kind: 'joined' | 'changed' | 'cheered' }].
  // A seat is { characterName, ready } or null.
  observeSeats(seats) {
    const changes = [];
    seats.forEach((seat, index) => {
      const seen = this.seenSeats?.[index] ?? null;
      if (seat && !seen) {
        this.join(index);
        changes.push({ seat: index, kind: "joined" });
      } else if (seat && seat.characterName !== seen.characterName) {
        this.hop(index);
        changes.push({ seat: index, kind: "changed" });
      }
      if (seat?.ready && !seen?.ready) {
        this.cheer(index);
        changes.push({ seat: index, kind: "cheered" });
      }
    });
    this.seenSeats = seats.map((seat) => seat ? { characterName: seat.characterName, ready: seat.ready } : null);
    return changes;
  }
};

// engine/blast.js
var BLAST_RADIUS = 48;
var BLAST_KNOCKBACK_VELOCITY_X = 8;
var BLAST_KNOCKBACK_VELOCITY_Y = -4;
var BLAST_STRENGTH = "heavy";
function playersInBlast(players, blastCenterX, blastCenterY) {
  return players.filter((player) => {
    if (player.inWater) return false;
    const distanceX = player.x + player.width / 2 - blastCenterX;
    const distanceY = player.y + player.height / 2 - blastCenterY;
    return Math.sqrt(distanceX * distanceX + distanceY * distanceY) <= BLAST_RADIUS;
  });
}
function crateSlideVelocity(crate, blastCenterX, blastCenterY, speed) {
  const distanceX = crate.x + crate.width / 2 - blastCenterX;
  const distanceY = crate.y + crate.height / 2 - blastCenterY;
  if (Math.sqrt(distanceX * distanceX + distanceY * distanceY) > BLAST_RADIUS) return 0;
  return distanceX < 0 ? -speed : speed;
}
function blastIsReady(projectile, players, shooterId) {
  if (projectile.hitstopTicksRemaining === null) {
    const centerX3 = projectile.x + projectile.width / 2;
    const centerY = projectile.y + projectile.height / 2;
    const hitPlayers = playersInBlast(players, centerX3, centerY);
    if (hitPlayers.length === 0) return true;
    projectile.hitstopTicksRemaining = HITSTOP_TICKS[BLAST_STRENGTH];
    const shooter = players.find((player) => player.id === shooterId);
    for (const player of new Set(shooter ? [...hitPlayers, shooter] : hitPlayers)) player.freeze(BLAST_STRENGTH);
    return false;
  }
  projectile.hitstopTicksRemaining--;
  return projectile.hitstopTicksRemaining === 0;
}
function knockBackPlayersInBlast(players, blastCenterX, blastCenterY) {
  const knockedPlayers = playersInBlast(players, blastCenterX, blastCenterY);
  for (const player of knockedPlayers) {
    const distanceX = player.x + player.width / 2 - blastCenterX;
    const distanceY = player.y + player.height / 2 - blastCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const knockbackDirectionX = distance === 0 ? 1 : distanceX / distance;
    const knockback = player.takeKnockbackHit(
      knockbackDirectionX * BLAST_KNOCKBACK_VELOCITY_X,
      BLAST_KNOCKBACK_VELOCITY_Y
    );
    player.applyKnockback(knockback.x, knockback.y);
  }
  return knockedPlayers.map((player) => player.id);
}
function blastReaches(rectangle, blastCenterX, blastCenterY) {
  const nearestX = Math.max(rectangle.x, Math.min(blastCenterX, rectangle.x + rectangle.width));
  const nearestY = Math.max(rectangle.y, Math.min(blastCenterY, rectangle.y + rectangle.height));
  const distanceX = nearestX - blastCenterX;
  const distanceY = nearestY - blastCenterY;
  return Math.sqrt(distanceX * distanceX + distanceY * distanceY) <= BLAST_RADIUS;
}

// engine/entity-groups.js
var EntityGroups = class {
  constructor() {
    this.entitiesByGroupName = /* @__PURE__ */ new Map();
  }
  add(groupName, entity) {
    if (!this.entitiesByGroupName.has(groupName)) this.entitiesByGroupName.set(groupName, []);
    this.entitiesByGroupName.get(groupName).push(entity);
  }
  get(groupName) {
    return this.entitiesByGroupName.get(groupName) ?? [];
  }
  clear(groupName) {
    this.entitiesByGroupName.set(groupName, []);
  }
  remove(groupName, entity) {
    const entities = this.get(groupName).filter((existing) => existing !== entity);
    this.entitiesByGroupName.set(groupName, entities);
  }
  renderAll(...args) {
    for (const entities of this.entitiesByGroupName.values()) {
      for (const entity of entities) entity.render(...args);
    }
  }
};

// engine/wrap-around-screen.js
function wrapAroundScreen(entity) {
  if (entity.x + entity.width < 0) entity.x += SCREEN_WIDTH;
  else if (entity.x > SCREEN_WIDTH) entity.x -= SCREEN_WIDTH;
  else return false;
  return true;
}

// engine/entity.js
var Entity = class {
  constructor({ x, y, width, height }) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }
  update() {
  }
  render() {
  }
};

// engine/physics-entity.js
var AIR_KNOCKBACK_DECAY = 0.5;
var GROUND_KNOCKBACK_DECAY = 1;
var PhysicsEntity = class extends Entity {
  constructor({ x, y, width, height }) {
    super({ x, y, width, height });
    this.velocityX = 0;
    this.velocityY = 0;
    this.knockbackVelocityX = 0;
    this.onGround = false;
    this.previousY = y;
  }
  get knockbackDecay() {
    return this.onGround ? GROUND_KNOCKBACK_DECAY : AIR_KNOCKBACK_DECAY;
  }
  applyGravity(gravity, maxFallSpeed) {
    this.velocityY = Math.min(this.velocityY + gravity, maxFallSpeed);
  }
  // Adds to velocity instead of replacing it, so a hit never cancels a fall or a jump.
  applyKnockback(velocityX, velocityY) {
    this.knockbackVelocityX += velocityX;
    this.velocityY += velocityY;
  }
  overlaps(rectangle) {
    return this.x < rectangle.x + rectangle.width && this.x + this.width > rectangle.x && this.y < rectangle.y + rectangle.height && this.y + this.height > rectangle.y;
  }
  // The screen loops left to right, so an entity over an edge also meets the platforms one screen width over.
  platformsAcrossSeam(platforms) {
    const shifts = [];
    if (this.x < 0) shifts.push(-SCREEN_WIDTH);
    if (this.x + this.width > SCREEN_WIDTH) shifts.push(SCREEN_WIDTH);
    if (shifts.length === 0) return platforms;
    const shiftedPlatforms = shifts.flatMap(
      (shift) => platforms.map(({ x, y, width, height, oneWay }) => ({ x: x + shift, y, width, height, oneWay }))
    );
    return [...platforms, ...shiftedPlatforms];
  }
  // Moves one axis at a time so a corner cannot be resolved diagonally into a wall.
  moveAndCollide(platforms) {
    const totalVelocityX = this.velocityX + this.knockbackVelocityX;
    this.x += totalVelocityX;
    for (const platform of this.platformsAcrossSeam(platforms)) {
      if (platform.oneWay || !this.overlaps(platform)) continue;
      if (totalVelocityX > 0) this.x = platform.x - this.width;
      else if (totalVelocityX < 0) this.x = platform.x + platform.width;
      this.velocityX = 0;
      this.knockbackVelocityX = 0;
    }
    const knockbackDecay = this.knockbackDecay;
    if (this.knockbackVelocityX > 0) this.knockbackVelocityX = Math.max(0, this.knockbackVelocityX - knockbackDecay);
    else if (this.knockbackVelocityX < 0)
      this.knockbackVelocityX = Math.min(0, this.knockbackVelocityX + knockbackDecay);
    this.previousY = this.y;
    this.y += this.velocityY;
    this.onGround = false;
    for (const platform of this.platformsAcrossSeam(platforms)) {
      if (!this.overlaps(platform)) continue;
      if (platform.oneWay && (this.velocityY <= 0 || this.previousY + this.height > platform.y)) continue;
      if (this.velocityY > 0) {
        this.y = platform.y - this.height;
        this.onGround = true;
      } else if (this.velocityY < 0) {
        this.y = platform.y + platform.height;
      }
      this.velocityY = 0;
    }
  }
};

// entities/banana.js
var BANANA_WIDTH = 12;
var BANANA_HEIGHT = 6;
var BANANA_SLIP_TICKS = 45;
var BANANA_THROW_SPEED_X = 2.5;
var BANANA_THROW_SPEED_Y = -4;
var BANANA_GRAVITY = 0.6;
var BANANA_MAX_FALL_SPEED = 12;
var BANANA_LIFETIME_TICKS = 600;
var BANANA_DROPPER_IMMUNITY_TICKS = 30;
var AIR_FRAMES = ["banana-air-0", "banana-air-1", "banana-air-2", "banana-air-3"];
var BANANA_SPIN_TICKS = 3;
var Banana = class extends PhysicsEntity {
  constructor({ x, y, dropperId, velocityX = 0, velocityY = 0 }) {
    super({ x, y, width: BANANA_WIDTH, height: BANANA_HEIGHT });
    this.dropperId = dropperId;
    this.velocityX = velocityX;
    this.velocityY = velocityY;
    this.ticksRemaining = BANANA_LIFETIME_TICKS;
    this.dropperImmunityTicksRemaining = BANANA_DROPPER_IMMUNITY_TICKS;
    this.expired = false;
  }
  canSlip(player) {
    if (player.inWater) return false;
    return player.id !== this.dropperId || this.dropperImmunityTicksRemaining <= 0;
  }
  update(platforms) {
    this.ticksRemaining--;
    if (this.ticksRemaining <= 0) this.expired = true;
    if (this.dropperImmunityTicksRemaining > 0) this.dropperImmunityTicksRemaining--;
    this.applyGravity(BANANA_GRAVITY, BANANA_MAX_FALL_SPEED);
    this.moveAndCollide(platforms);
    if (this.onGround) this.velocityX = 0;
  }
  render(context, { sprites } = {}) {
    const age = BANANA_LIFETIME_TICKS - this.ticksRemaining;
    const frameName = this.onGround ? "banana-peel" : AIR_FRAMES[Math.floor(age / BANANA_SPIN_TICKS) % AIR_FRAMES.length];
    const sprite = sprites?.props?.[frameName];
    if (!sprite) return;
    const drawX = Math.round(this.x + this.width / 2 - sprite.width / 2);
    const drawY = Math.round(this.y + this.height - sprite.height);
    context.drawImage(sprite, drawX, drawY);
  }
};

// entities/bounce-pad.js
var BOUNCE_PAD_WIDTH = 24;
var BOUNCE_PAD_HEIGHT = 6;
var BOUNCE_PAD_LIFETIME_TICKS = 300;
var BOUNCE_PAD_LAUNCH_VELOCITY = -12.5;
var BOUNCE_PAD_FLING_VELOCITY_X = 12.3;
var BOUNCE_PAD_FLING_VELOCITY_Y = -4;
var PAD_COLOR = "#3898c8";
var PAD_HIGHLIGHT_COLOR = "#78d8f0";
var BouncePad = class extends Entity {
  constructor({ x, y, lifetimeTicks = BOUNCE_PAD_LIFETIME_TICKS, ownerId = null }) {
    super({ x, y, width: BOUNCE_PAD_WIDTH, height: BOUNCE_PAD_HEIGHT });
    this.ownerId = ownerId;
    this.ticksRemaining = lifetimeTicks;
    this.expired = false;
  }
  update() {
    this.ticksRemaining--;
    if (this.ticksRemaining <= 0) this.expired = true;
  }
  // Only a fall that crosses the pad's top surface this tick counts as landing on it.
  // Walking into its side never crosses that surface, so it does nothing.
  isLandedOnBy(player) {
    if (player.velocityY <= 0) return false;
    const previousFeetY = player.previousY + player.height;
    const feetY2 = player.y + player.height;
    if (previousFeetY > this.y || feetY2 <= this.y) return false;
    return player.x + player.width > this.x && player.x < this.x + this.width;
  }
  render(context) {
    const drawX = Math.round(this.x);
    const drawY = Math.round(this.y);
    context.fillStyle = PAD_COLOR;
    context.fillRect(drawX, drawY, this.width, this.height);
    context.fillStyle = PAD_HIGHLIGHT_COLOR;
    context.fillRect(drawX + 2, drawY, this.width - 4, 2);
  }
};

// entities/crab.js
var CRAB_WIDTH = 20;
var CRAB_HEIGHT = 12;
var CRAB_SPEED = 0.6;
var COLORS2 = { o: "#3e2731", r: "#a22633", R: "#e43b44", w: "#ffffff" };
var SPRITE_ROWS = [
  ".oo..............oo.",
  "oRRo............oRRo",
  "oRRo..ww....ww..oRRo",
  ".oRo..ww....ww..oRo.",
  "..oooooooooooooooo..",
  ".oRRRRRRRRRRRRRRRRo.",
  ".oRRRRRRRRRRRRRRRRo.",
  ".orrrrrrrrrrrrrrrro.",
  ".orrrrrrrrrrrrrrrro.",
  "..oooooooooooooooo..",
  "...o..o......o..o...",
  "...o..o......o..o..."
];
var Crab = class extends PhysicsEntity {
  constructor({ x, y, minX, maxX, direction }) {
    super({ x, y, width: CRAB_WIDTH, height: CRAB_HEIGHT });
    this.minX = minX;
    this.maxX = maxX;
    this.velocityX = CRAB_SPEED * direction;
    this.hitstopTicksRemaining = 0;
  }
  freeze(strength) {
    this.hitstopTicksRemaining = Math.max(this.hitstopTicksRemaining, HITSTOP_TICKS[strength]);
  }
  update() {
    if (this.hitstopTicksRemaining > 0) {
      this.hitstopTicksRemaining--;
      return;
    }
    const nextX = this.x + this.velocityX;
    if (nextX < this.minX || nextX > this.maxX) {
      this.velocityX = -this.velocityX;
      return;
    }
    this.x = nextX;
  }
  render(context) {
    const drawX = Math.round(this.x);
    const drawY = Math.round(this.y);
    SPRITE_ROWS.forEach((row, rowIndex) => {
      for (let column = 0; column < row.length; column++) {
        const color = COLORS2[row[column]];
        if (!color) continue;
        context.fillStyle = color;
        context.fillRect(drawX + column, drawY + rowIndex, 1, 1);
      }
    });
  }
};

// entities/platform.js
var Platform = class extends Entity {
  constructor({ x, y, width, height, oneWay = false }) {
    super({ x, y, width, height });
    this.oneWay = oneWay;
  }
};

// cards/card-definitions.js
var CARD_DEFINITIONS = {
  dash: {
    name: "dash"
  },
  rocket: {
    name: "rocket"
  },
  bouncePad: {
    name: "bouncePad"
  },
  bomb: {
    name: "bomb"
  },
  banana: {
    name: "banana"
  },
  magnet: {
    name: "magnet"
  },
  springShoes: {
    name: "springShoes"
  },
  freeze: {
    name: "freeze"
  }
};
var PICKUP_USES = 1;
var GOLDEN_PICKUP_USES = 2;
var CARD_NAMES = Object.keys(CARD_DEFINITIONS);
function crateCardFor(roll) {
  const totalWeight = CARD_NAMES.reduce((total, cardName) => total + CARD_CRATE_WEIGHTS[cardName], 0);
  let remaining = roll * totalWeight;
  for (const cardName of CARD_NAMES) {
    remaining -= CARD_CRATE_WEIGHTS[cardName];
    if (remaining < 0) return cardName;
  }
  return CARD_NAMES[CARD_NAMES.length - 1];
}

// vfx/shovel.js
var GRIP = 24;
var BACK_CHARGE_PROGRESS = 0.5;
var CHARGE_HOLD_BACK_PIXELS = 4;
var CHARGE_LIFT_PIXELS = 8;
var MAX_EXTRA_CHARGE_LIFT_PIXELS = 3;
var SMEAR_TICKS = 2;
var IMPACT_TICKS = 6;
var FOLLOW_THROUGH_TICKS = 12;
var PULL_BACK_TICKS = 18;
var PULL_BACK_PIXELS = 4;
var BLADE_TIP_COLUMNS = { "shovel-smear": 45, "shovel-forward": 45, "shovel-down": 39 };
var MIN_BODY_OVERHANG = -1;
var MAX_BODY_OVERHANG = 4;
var CONTACT_PIXELS = 2;
var MISS_REACH_PIXELS = SHOVE_HIT_ZONE_WIDTH - MAX_BODY_OVERHANG;
var HIT_REACH_PIXELS = SHOVE_HIT_ZONE_WIDTH - 1 - MIN_BODY_OVERHANG + CONTACT_PIXELS;
var PUFF_COLORS = ["#c0cbdc", "#8b9bb4"];
var PUFF_STEPS = [
  { distance: 0, size: 4 },
  { distance: 3, size: 3 },
  { distance: 6, size: 2 },
  { distance: 8, size: 2 }
];
function swingPose(frame, reachPixels) {
  const offsetX = reachPixels - (BLADE_TIP_COLUMNS[frame] + 1 - GRIP);
  return { frame, offsetX, offsetY: 0, puffAge: null, layer: "front" };
}
function isConnecting(player) {
  return player.isFrozen && player.pendingKnockbackVelocityX === 0 && player.pendingKnockbackVelocityY === 0;
}
function shovelPose(player) {
  if (player.inWater) return null;
  if (player.shoveCharging) {
    const progress = chargeProgressOf(player);
    let frame = "shovel-raised";
    if (player.shoveChargeTicks < SHOVE_WINDUP_TICKS) frame = "shovel-up";
    else if (progress >= BACK_CHARGE_PROGRESS) frame = "shovel-back";
    const offsetY = -CHARGE_LIFT_PIXELS - Math.round(progress * MAX_EXTRA_CHARGE_LIFT_PIXELS);
    return { frame, offsetX: -CHARGE_HOLD_BACK_PIXELS, offsetY, puffAge: null, layer: "behind" };
  }
  if (player.shoveCooldownTicksRemaining <= 0) return null;
  const ticksSinceFire = SHOVE_COOLDOWN_TICKS - player.shoveCooldownTicksRemaining;
  if (ticksSinceFire < IMPACT_TICKS && isConnecting(player)) {
    const puffAge = Math.max(0, PUFF_STEPS.length - player.hitstopTicksRemaining);
    return { ...swingPose("shovel-forward", HIT_REACH_PIXELS), puffAge, layer: "over-players" };
  }
  if (ticksSinceFire < SMEAR_TICKS) return swingPose("shovel-smear", MISS_REACH_PIXELS);
  if (ticksSinceFire < IMPACT_TICKS) return swingPose("shovel-forward", MISS_REACH_PIXELS);
  if (ticksSinceFire < FOLLOW_THROUGH_TICKS) return swingPose("shovel-down", MISS_REACH_PIXELS);
  if (ticksSinceFire < PULL_BACK_TICKS) return swingPose("shovel-down", MISS_REACH_PIXELS - PULL_BACK_PIXELS);
  return null;
}
function drawPuff(context, age, centerX3) {
  const { distance, size } = PUFF_STEPS[age];
  context.fillStyle = PUFF_COLORS[age < 2 ? 0 : 1];
  const half = Math.floor(size / 2);
  for (const [directionX, directionY] of [
    [1, -1],
    [1, 1],
    [-1, -1],
    [-1, 1]
  ]) {
    context.fillRect(centerX3 + directionX * distance - half, directionY * distance - half, size, size);
  }
}
function drawShovel(context, player, drawX, drawY, props, layer) {
  const pose = shovelPose(player);
  if (!pose || pose.layer !== layer) return;
  const handX = player.facing > 0 ? drawX + player.width : drawX;
  const handY = drawY + Math.round(player.height / 2) + pose.offsetY;
  const image = props[pose.frame];
  context.save();
  context.translate(handX + player.facing * pose.offsetX, handY);
  context.scale(player.facing, 1);
  context.drawImage(image, -GRIP, -GRIP, image.width, image.height);
  if (pose.puffAge !== null) drawPuff(context, pose.puffAge, HIT_REACH_PIXELS - CONTACT_PIXELS - pose.offsetX);
  context.restore();
}

// vfx/spring-shoes.js
var OUTLINE_COLOR3 = "#3e2731";
var COIL_COLOR = "#feae34";
var COIL_WIDTH = 5;
var COIL_HEIGHT = 4;
var COIL_INSET = 3;
function drawCoil(context, x, y) {
  context.fillStyle = OUTLINE_COLOR3;
  context.fillRect(x, y, COIL_WIDTH, COIL_HEIGHT);
  context.fillStyle = COIL_COLOR;
  context.fillRect(x + 1, y + 1, COIL_WIDTH - 2, 1);
  context.fillRect(x + 1, y + 2, 1, 1);
  context.fillRect(x + COIL_WIDTH - 2, y + 2, 1, 1);
}
function drawSpringShoes(context, player, drawX, drawY) {
  if (player.springJumpsRemaining <= 0 || player.inWater) return;
  const y = drawY + player.height - COIL_HEIGHT;
  drawCoil(context, drawX + COIL_INSET, y);
  drawCoil(context, drawX + player.width - COIL_INSET - COIL_WIDTH, y);
}

// entities/player.js
var PLAYER_WIDTH = 24;
var PLAYER_HEIGHT = 28;
var GRAVITY = 0.6;
var MAX_FALL_SPEED = 12;
var RUN_SPEED = 3.6;
var GROUND_ACCELERATION = 0.7;
var AIR_ACCELERATION = 0.4;
var JUMP_VELOCITY = -10.4;
var JUMP_CUT_MULTIPLIER = 0.5;
var AIR_JUMP_MULTIPLIER = 0.85;
var COYOTE_TICKS = 6;
var JUMP_BUFFER_TICKS = 6;
var SINK_SPEED = 1;
var DASH_SPEED = 9;
var DASH_TICKS = 10;
var SLIP_SPEED = 5;
var SLIP_STEER_SPEED = 0.5;
var SPRING_JUMP_VELOCITY_MULTIPLIER = Math.sqrt(SPRING_SHOES_HEIGHT_MULTIPLIER);
var FROZEN_GLOW_COLOR = "#2ce8f5";
var SHOVE_ACTIVE_TICKS = 6;
var SHOVE_COOLDOWN_TICKS = 30;
var SHOVE_KNOCKBACK_VELOCITY_X = 7;
var SHOVE_KNOCKBACK_VELOCITY_Y = -4;
var FULL_CHARGE_SHAKE_TICKS = 2;
var FULL_CHARGE_SHAKE_PIXELS = 1;
var STRETCH_TICKS = 6;
var SLIP_SPIN_HALF_TURN_TICKS = 8;
var SLIP_SPIN_MIN_WIDTH = 10;
var STRETCH_PIXELS2 = 4;
var SQUASH_TICKS = 6;
var SQUASH_PIXELS = 4;
var silhouettesBySprite = /* @__PURE__ */ new WeakMap();
function silhouetteOf(sprite, color) {
  let silhouettesByColor = silhouettesBySprite.get(sprite);
  if (!silhouettesByColor) {
    silhouettesByColor = /* @__PURE__ */ new Map();
    silhouettesBySprite.set(sprite, silhouettesByColor);
  }
  let silhouette = silhouettesByColor.get(color);
  if (!silhouette) {
    silhouette = document.createElement("canvas");
    silhouette.width = sprite.width;
    silhouette.height = sprite.height;
    const silhouetteContext = silhouette.getContext("2d");
    silhouetteContext.drawImage(sprite, 0, 0);
    silhouetteContext.globalCompositeOperation = "source-in";
    silhouetteContext.fillStyle = color;
    silhouetteContext.fillRect(0, 0, sprite.width, sprite.height);
    silhouettesByColor.set(color, silhouette);
  }
  return silhouette;
}
function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}
var Player = class extends PhysicsEntity {
  constructor({
    id,
    character,
    spawnX,
    spawnY,
    facing,
    heatEnabled = false,
    gravityMultiplier = 1,
    groundAccelerationMultiplier = 1,
    outlineColor = null
  }) {
    super({ x: spawnX - PLAYER_WIDTH / 2, y: spawnY - PLAYER_HEIGHT, width: PLAYER_WIDTH, height: PLAYER_HEIGHT });
    this.id = id;
    this.gravityMultiplier = gravityMultiplier;
    this.groundAccelerationMultiplier = groundAccelerationMultiplier;
    this.character = character;
    this.color = character.tagColor;
    this.outlineColor = outlineColor;
    this.facing = facing;
    this.coyoteTicksRemaining = 0;
    this.jumpBufferTicksRemaining = 0;
    this.jumpHeld = true;
    this.inWater = false;
    this.blownUp = false;
    this.slipTicksRemaining = 0;
    this.slipDirection = 0;
    this.airJumpAvailable = false;
    this.heldCardName = null;
    this.heldCardUsesRemaining = 0;
    this.actionKeyHeldPrevious = false;
    this.playedCardName = null;
    this.dashTicksRemaining = 0;
    this.shoveActiveTicksRemaining = 0;
    this.shoveCooldownTicksRemaining = 0;
    this.shoveJustStarted = false;
    this.shoveCharging = false;
    this.shoveChargeTicks = 0;
    this.shoveFullChargeTicks = 0;
    this.shoveJustFullyCharged = false;
    this.shoveCharge = 0;
    this.magnetTicksRemaining = 0;
    this.springJumpsRemaining = 0;
    this.springJumped = false;
    this.frozenTicksRemaining = 0;
    this.heatEnabled = heatEnabled;
    this.heat = 0;
    this.hitstopTicksRemaining = 0;
    this.pendingKnockbackVelocityX = 0;
    this.pendingKnockbackVelocityY = 0;
    this.ticksSinceJump = STRETCH_TICKS;
    this.ticksSinceLanding = SQUASH_TICKS;
  }
  // Extra width and height to draw with, in whole pixels. The more recent of a jump and a landing wins.
  get squash() {
    const stretching = this.ticksSinceJump < STRETCH_TICKS;
    const squashing = this.ticksSinceLanding < SQUASH_TICKS;
    if (squashing && (!stretching || this.ticksSinceLanding <= this.ticksSinceJump)) {
      return { width: SQUASH_PIXELS, height: -SQUASH_PIXELS };
    }
    if (stretching) return { width: -STRETCH_PIXELS2, height: STRETCH_PIXELS2 };
    return { width: 0, height: 0 };
  }
  get isShoveActive() {
    return this.shoveActiveTicksRemaining > 0;
  }
  // How much of the way to a full charge the current or last shove got, from 0 to 1. A tap is 0.
  get shoveKnockbackMultiplier() {
    return 1 + (SHOVE_MAX_KNOCKBACK_MULTIPLIER - 1) * this.shoveCharge;
  }
  // Winding up or just fired. A shove held for a long charge is not in a clash until it fires.
  get isShoveClashable() {
    const windingUp = this.shoveCharging && this.shoveChargeTicks <= SHOVE_CLASH_WINDOW_TICKS;
    const justFired = this.isShoveActive && this.shoveActiveTicksRemaining > SHOVE_ACTIVE_TICKS - SHOVE_CLASH_WINDOW_TICKS;
    return windingUp || justFired;
  }
  // A shove still winding up has not been charged yet, whatever the last shove was.
  get shoveClashCharge() {
    return this.shoveCharging ? 0 : this.shoveCharge;
  }
  get isShoveFullyCharged() {
    return this.shoveCharging && this.shoveChargeTicks >= SHOVE_MAX_CHARGE_TICKS;
  }
  // Sits just in front of the player, facing the way they are facing, so an opponent behind them
  // is never inside it.
  get shoveHitZone() {
    const x = this.facing > 0 ? this.x + this.width : this.x - SHOVE_HIT_ZONE_WIDTH;
    const y = this.y + this.height / 2 - SHOVE_HIT_ZONE_HEIGHT / 2;
    return { x, y, width: SHOVE_HIT_ZONE_WIDTH, height: SHOVE_HIT_ZONE_HEIGHT };
  }
  get isFrozen() {
    return this.hitstopTicksRemaining > 0;
  }
  // Frozen solid by an ice shot, not the short freeze of a hit.
  get isIced() {
    return this.frozenTicksRemaining > 0;
  }
  get knockbackDecay() {
    return this.isIced ? FROZEN_KNOCKBACK_DECAY : super.knockbackDecay;
  }
  get heatKnockbackMultiplier() {
    return Math.min(HEAT_KNOCKBACK_MAX_MULTIPLIER, 1 + this.heat * HEAT_KNOCKBACK_STEP);
  }
  // Render only. Nothing until the first hit, then warmer with every step up to the cap.
  get heatGlowColor() {
    if (this.heat === 0) return null;
    const capReached = (this.heatKnockbackMultiplier - 1) / (HEAT_KNOCKBACK_MAX_MULTIPLIER - 1);
    return HEAT_GLOW_COLORS[Math.min(HEAT_GLOW_COLORS.length - 1, Math.floor(capReached * HEAT_GLOW_COLORS.length))];
  }
  // Render only. Ice shows over heat.
  get glowColor() {
    return this.isIced ? FROZEN_GLOW_COLOR : this.heatGlowColor;
  }
  // Every hit that knocks this player back goes through here. With heat on, the knockback grows with the heat built
  // up by earlier hits this round, and this hit adds a step.
  takeKnockbackHit(knockbackVelocityX, knockbackVelocityY) {
    const multiplier = this.heatEnabled ? this.heatKnockbackMultiplier : 1;
    if (this.heatEnabled) this.heat++;
    return { x: knockbackVelocityX * multiplier, y: knockbackVelocityY * multiplier };
  }
  // Holds the player still for the hit's freeze, then launches them with the given knockback. The hitter
  // freezes with no knockback. A second hit while frozen keeps the longer freeze and adds the knockbacks.
  freeze(strength, knockbackVelocityX = 0, knockbackVelocityY = 0) {
    this.hitstopTicksRemaining = Math.max(this.hitstopTicksRemaining, HITSTOP_TICKS[strength]);
    if (knockbackVelocityX === 0 && knockbackVelocityY === 0) return;
    const knockback = this.takeKnockbackHit(knockbackVelocityX, knockbackVelocityY);
    this.pendingKnockbackVelocityX += knockback.x;
    this.pendingKnockbackVelocityY += knockback.y;
  }
  // A frozen player ignores input, and a button held through the freeze does not fire when it ends.
  updateFrozen(input) {
    this.handleActionInput(input, false);
    this.jumpHeld = input ? input.jump : false;
    this.hitstopTicksRemaining--;
    if (this.hitstopTicksRemaining > 0) return;
    this.applyKnockback(this.pendingKnockbackVelocityX, this.pendingKnockbackVelocityY);
    this.pendingKnockbackVelocityX = 0;
    this.pendingKnockbackVelocityY = 0;
  }
  // Stops the player where they are. Knockback they already had keeps carrying them.
  freezeSolid() {
    this.frozenTicksRemaining = FREEZE_TICKS;
    this.velocityX = 0;
    this.dashTicksRemaining = 0;
    this.slipTicksRemaining = 0;
    this.shoveCharging = false;
  }
  // Frozen solid, the player still falls and slides but ignores input, and a button held through it does not fire.
  updateIced(input, platforms) {
    this.frozenTicksRemaining--;
    this.handleActionInput(input, false);
    this.jumpHeld = input ? input.jump : false;
    this.velocityX = 0;
    this.applyGravity(GRAVITY * this.gravityMultiplier, MAX_FALL_SPEED);
    this.moveAndCollide(platforms);
  }
  startSinking() {
    this.inWater = true;
  }
  // Out of the round like a player in the sea, but gone from sight in the blast.
  blowUp() {
    this.inWater = true;
    this.blownUp = true;
  }
  // Keeps sliding the way they were moving; a player standing still slides the way they face.
  makeSlip(tickCount) {
    this.slipTicksRemaining = tickCount;
    this.slipDirection = Math.sign(this.velocityX + this.knockbackVelocityX) || this.facing;
  }
  launchUpward(velocityY) {
    this.velocityY = velocityY;
    this.onGround = false;
  }
  // The action key is tracked even when the player cannot act, so a key already down does not fire the moment
  // it becomes able to again. A held pickup takes over the press; with nothing held, the press winds up a
  // shove, and the release fires it. Being unable to act cancels a charge.
  handleActionInput(input, canAct) {
    const pressed = input ? input.action : false;
    const justPressed = pressed && !this.actionKeyHeldPrevious;
    this.actionKeyHeldPrevious = pressed;
    if (!canAct) {
      this.shoveCharging = false;
      return;
    }
    if (this.shoveCharging) {
      this.chargeShove(pressed);
      return;
    }
    if (!justPressed) return;
    if (this.heldCardName) this.playCard();
    else this.startShoveCharge();
  }
  startShoveCharge() {
    if (this.shoveActiveTicksRemaining > 0 || this.shoveCooldownTicksRemaining > 0) return;
    this.shoveCharging = true;
    this.shoveChargeTicks = 0;
    this.shoveFullChargeTicks = 0;
  }
  // A release fires once the wind-up is done; until then the shove keeps winding up even with the button up.
  chargeShove(pressed) {
    if (!pressed && this.shoveChargeTicks >= SHOVE_WINDUP_TICKS) {
      this.startShove();
      return;
    }
    if (this.shoveChargeTicks < SHOVE_MAX_CHARGE_TICKS) {
      this.shoveChargeTicks++;
      this.shoveJustFullyCharged = this.shoveChargeTicks === SHOVE_MAX_CHARGE_TICKS;
    } else {
      this.shoveFullChargeTicks++;
    }
  }
  receiveCard(cardName, uses = PICKUP_USES) {
    if (this.heldCardName) return false;
    this.heldCardName = cardName;
    this.heldCardUsesRemaining = uses;
    return true;
  }
  playCard() {
    if (!this.heldCardName) return;
    this.playedCardName = this.heldCardName;
    this.heldCardUsesRemaining--;
    if (this.heldCardUsesRemaining <= 0) this.heldCardName = null;
    if (this.playedCardName === "dash") this.startDash();
    if (this.playedCardName === "magnet") this.magnetTicksRemaining = MAGNET_TICKS;
    if (this.playedCardName === "springShoes") this.springJumpsRemaining = SPRING_SHOES_JUMPS;
  }
  startDash() {
    this.dashTicksRemaining = DASH_TICKS;
    this.velocityX = DASH_SPEED * this.facing;
  }
  // The cooldown covers the active ticks too, so it is the whole gap between one shove and the next.
  startShove() {
    this.shoveCharge = clamp(
      (this.shoveChargeTicks - SHOVE_WINDUP_TICKS) / (SHOVE_MAX_CHARGE_TICKS - SHOVE_WINDUP_TICKS),
      0,
      1
    );
    this.shoveCharging = false;
    this.shoveActiveTicksRemaining = SHOVE_ACTIVE_TICKS;
    this.shoveCooldownTicksRemaining = SHOVE_COOLDOWN_TICKS;
    this.shoveJustStarted = true;
  }
  update(input, platforms) {
    this.playedCardName = null;
    this.shoveJustStarted = false;
    this.shoveJustFullyCharged = false;
    this.springJumped = false;
    this.ticksSinceJump = Math.min(this.ticksSinceJump + 1, STRETCH_TICKS);
    this.ticksSinceLanding = Math.min(this.ticksSinceLanding + 1, SQUASH_TICKS);
    const wasOnGround = this.onGround;
    if (this.inWater) {
      this.y += SINK_SPEED;
      return;
    }
    if (this.isFrozen) {
      this.updateFrozen(input);
      return;
    }
    if (this.isIced) {
      this.updateIced(input, platforms);
      return;
    }
    const slipping = this.slipTicksRemaining > 0;
    this.handleActionInput(input, !slipping);
    const moveDirection = input ? input.right - input.left : 0;
    const jumpPressed = input && !slipping ? input.jump : false;
    if (jumpPressed && !this.jumpHeld && !this.shoveCharging) this.jumpBufferTicksRemaining = JUMP_BUFFER_TICKS;
    const jumpReleased = !jumpPressed && this.jumpHeld;
    this.jumpHeld = jumpPressed;
    if (moveDirection && !slipping) this.facing = moveDirection;
    if (this.dashTicksRemaining > 0) {
      this.velocityX = DASH_SPEED * this.facing;
      this.dashTicksRemaining--;
    } else if (slipping) {
      this.velocityX = this.slipDirection * SLIP_SPEED + moveDirection * SLIP_STEER_SPEED;
      this.slipTicksRemaining--;
    } else {
      const acceleration = this.onGround ? GROUND_ACCELERATION * this.groundAccelerationMultiplier : AIR_ACCELERATION;
      const runSpeed = this.shoveCharging ? RUN_SPEED * SHOVE_CHARGE_WALK_MULTIPLIER : RUN_SPEED;
      this.velocityX += clamp(moveDirection * runSpeed - this.velocityX, -acceleration, acceleration);
    }
    if (this.shoveActiveTicksRemaining > 0) this.shoveActiveTicksRemaining--;
    if (this.shoveCooldownTicksRemaining > 0) this.shoveCooldownTicksRemaining--;
    if (this.onGround) this.airJumpAvailable = true;
    this.coyoteTicksRemaining = this.onGround ? COYOTE_TICKS : this.coyoteTicksRemaining - 1;
    this.jumpBufferTicksRemaining--;
    if (this.jumpBufferTicksRemaining > 0 && !this.shoveCharging) {
      if (this.coyoteTicksRemaining > 0) {
        this.jump(JUMP_VELOCITY);
        this.coyoteTicksRemaining = 0;
      } else if (this.airJumpAvailable) {
        this.jump(JUMP_VELOCITY * AIR_JUMP_MULTIPLIER);
        this.airJumpAvailable = false;
      }
    }
    if (jumpReleased && this.velocityY < 0) this.velocityY *= JUMP_CUT_MULTIPLIER;
    this.applyGravity(GRAVITY * this.gravityMultiplier, MAX_FALL_SPEED);
    this.moveAndCollide(platforms);
    if (this.onGround && !wasOnGround) this.ticksSinceLanding = 0;
  }
  // Spring shoes make the jump higher while they have jumps left.
  jump(velocityY) {
    this.springJumped = this.springJumpsRemaining > 0;
    if (this.springJumped) this.springJumpsRemaining--;
    this.velocityY = this.springJumped ? velocityY * SPRING_JUMP_VELOCITY_MULTIPLIER : velocityY;
    this.ticksSinceJump = 0;
    this.jumpBufferTicksRemaining = 0;
  }
  get slipSpinWidthPixels() {
    if (this.slipTicksRemaining <= 0 || this.inWater) return 0;
    const phase = this.slipTicksRemaining % SLIP_SPIN_HALF_TURN_TICKS / SLIP_SPIN_HALF_TURN_TICKS;
    const turn = Math.abs(1 - 2 * phase);
    return -Math.round((FRAME_SIZE - SLIP_SPIN_MIN_WIDTH) * (1 - turn));
  }
  get fullChargeShakePixels() {
    if (!this.isShoveFullyCharged) return 0;
    const towardFront = Math.floor(this.shoveFullChargeTicks / FULL_CHARGE_SHAKE_TICKS) % 2 === 0;
    return towardFront ? FULL_CHARGE_SHAKE_PIXELS : -FULL_CHARGE_SHAKE_PIXELS;
  }
  // Drawn a second time offset by a screen width while crossing an edge, so wrapping never shows a gap.
  // appearance is { sprites, playerEyes, characterAnimations }: the loaded sprite files by name, the display only eyes
  // and the display only poses. Without characterAnimations the body is drawn in its plain frame.
  render(context, appearance) {
    if (this.blownUp) return;
    for (const x of this.drawnXs) this.renderAt(context, x, appearance);
  }
  get drawnXs() {
    if (this.x < 0) return [this.x, this.x + SCREEN_WIDTH];
    if (this.x + this.width > SCREEN_WIDTH) return [this.x, this.x - SCREEN_WIDTH];
    return [this.x];
  }
  // A blade that lands in a target shows on top of it, so the scene calls this after drawing every player.
  renderLandedShovel(context, sprites) {
    if (this.blownUp) return;
    for (const x of this.drawnXs) {
      drawShovel(
        context,
        this,
        Math.round(x) + this.fullChargeShakePixels,
        Math.round(this.y),
        sprites.props,
        "over-players"
      );
    }
  }
  // The sprite frame sits bottom centered on the hitbox, one pixel lower so its white outline row overlaps the
  // top row of the platform underfoot.
  renderAt(context, x, { sprites, playerEyes, characterAnimations }) {
    const drawX = Math.round(x) + this.fullChargeShakePixels;
    const drawY = Math.round(this.y);
    const squash = this.inWater ? { width: 0, height: 0 } : this.squash;
    const pose = this.inWater || !characterAnimations ? {} : characterAnimations.poseFor(this);
    const sprite = sprites[this.character.spriteName].body;
    drawShovel(context, this, drawX, drawY, sprites.props, "behind");
    drawCharacterBody(context, {
      sprite,
      outlineSprite: this.outlineColor ? silhouetteOf(sprite, this.outlineColor) : null,
      glowSprite: this.glowColor && !this.inWater ? silhouetteOf(sprite, this.glowColor) : null,
      eyeFramePositions: this.character.eyeFramePositions,
      eyes: playerEyes.eyesFor(this.id),
      eyesClosed: pose.eyes === "closed",
      centerX: drawX + this.width / 2 + this.facing * (pose.x ?? 0),
      bottomY: drawY + this.height + 1 + (pose.y ?? 0),
      width: FRAME_SIZE + squash.width + (pose.width ?? 0) + this.slipSpinWidthPixels,
      height: FRAME_SIZE + squash.height + (pose.height ?? 0)
    });
    drawShovel(context, this, drawX, drawY, sprites.props, "front");
    drawSpringShoes(context, this, drawX, drawY);
  }
};

// entities/rocket.js
var ROCKET_WIDTH = 12;
var ROCKET_HEIGHT = 6;
var ROCKET_SPEED = 4.4;
var LIFETIME_TICKS = 240;
var BODY_COLOR = "#c85050";
var FLAME_COLOR = "#f0a028";
var GLOW_BODY_COLOR = "#f77622";
var GLOW_FLAME_COLOR = "#fee761";
var Rocket = class extends Entity {
  constructor({ x, y, facing, shooterId }) {
    super({ x, y, width: ROCKET_WIDTH, height: ROCKET_HEIGHT });
    this.shooterId = shooterId;
    this.velocityX = ROCKET_SPEED * facing;
    this.velocityY = 0;
    this.ticksRemaining = LIFETIME_TICKS;
    this.exploded = false;
    this.hitstopTicksRemaining = null;
  }
  explode() {
    this.exploded = true;
  }
  overlaps(rectangle) {
    return this.x < rectangle.x + rectangle.width && this.x + this.width > rectangle.x && this.y < rectangle.y + rectangle.height && this.y + this.height > rectangle.y;
  }
  update(players, platforms) {
    if (this.exploded) return;
    this.ticksRemaining--;
    if (this.ticksRemaining <= 0) {
      this.explode();
      return;
    }
    this.x += this.velocityX;
    this.y += this.velocityY;
    for (const platform of platforms) {
      if (this.overlaps(platform)) {
        this.explode();
        return;
      }
    }
    for (const player of players) {
      if (player.id === this.shooterId || player.inWater) continue;
      if (this.overlaps(player)) {
        this.explode();
        return;
      }
    }
  }
  // Drawn a second time offset by a screen width while crossing an edge, the way Player.render does,
  // so a rocket never appears unannounced from off screen.
  render(context, { glowContext } = {}) {
    this.renderAt(context, glowContext, this.x);
    if (this.x < 0) this.renderAt(context, glowContext, this.x + SCREEN_WIDTH);
    else if (this.x + this.width > SCREEN_WIDTH) this.renderAt(context, glowContext, this.x - SCREEN_WIDTH);
  }
  // The glow layer gets brighter colors than the body, so the rocket glows orange and yellow.
  renderAt(context, glowContext, x) {
    const drawX = Math.round(x);
    const drawY = Math.round(this.y);
    context.fillStyle = FLAME_COLOR;
    context.fillRect(drawX, drawY + 2, 2, 2);
    context.fillStyle = BODY_COLOR;
    context.fillRect(drawX + 2, drawY, this.width - 2, this.height);
    if (!glowContext) return;
    glowContext.fillStyle = GLOW_FLAME_COLOR;
    glowContext.fillRect(drawX, drawY + 2, 2, 2);
    glowContext.fillStyle = GLOW_BODY_COLOR;
    glowContext.fillRect(drawX + 2, drawY, this.width - 2, this.height);
  }
};

// ui/modifier-icons.js
var MODIFIER_ICON_SIZE = 12;
var OUTLINE_COLOR4 = "#181425";
var FEATHER_COLOR = "#c0cbdc";
var ICE_COLOR = "#8fd3ff";
var PEEL_COLOR = "#f0d028";
var TIP_COLOR = "#6a4a20";
var CRATE_COLOR = "#a0703c";
var CRATE_BAND_COLOR = "#5c3c1e";
var SPEED_COLOR = "#feae34";
var ICON_DRAWERS = {
  lowGravity(fill) {
    fill(FEATHER_COLOR, 5, 1, 2, 10);
    fill(FEATHER_COLOR, 3, 3, 6, 2);
    fill(FEATHER_COLOR, 1, 5, 10, 2);
  },
  slipperyFloors(fill) {
    fill(ICE_COLOR, 0, 2, 8, 2);
    fill(ICE_COLOR, 3, 5, 9, 2);
    fill(ICE_COLOR, 1, 8, 8, 2);
  },
  bananaRain(fill) {
    fill(PEEL_COLOR, 1, 5, 10, 4);
    fill(PEEL_COLOR, 3, 3, 6, 2);
    fill(TIP_COLOR, 1, 3, 2, 2);
    fill(TIP_COLOR, 9, 3, 2, 2);
  },
  fastCrates(fill) {
    fill(CRATE_COLOR, 3, 2, 8, 8);
    fill(CRATE_BAND_COLOR, 3, 5, 8, 2);
    fill(SPEED_COLOR, 0, 3, 2, 1);
    fill(SPEED_COLOR, 0, 8, 2, 1);
  }
};
function drawModifierIcon(context, modifierId, x, y, scale = 1) {
  const fill = (color, offsetX, offsetY, width, height) => {
    context.fillStyle = color;
    context.fillRect(x + offsetX * scale, y + offsetY * scale, width * scale, height * scale);
  };
  fill(OUTLINE_COLOR4, 0, 0, MODIFIER_ICON_SIZE, MODIFIER_ICON_SIZE);
  ICON_DRAWERS[modifierId](fill);
}

// ui/panel.js
var BORDER_COLOR = "#3e2731";
var FILL_COLOR = "#262b44";
var HIGHLIGHT_COLOR = "#3a4466";
function drawPanel(context, x, y, width, height) {
  context.fillStyle = BORDER_COLOR;
  context.fillRect(x + 1, y, width - 2, height);
  context.fillRect(x, y + 1, width, height - 2);
  context.fillStyle = FILL_COLOR;
  context.fillRect(x + 2, y + 2, width - 4, height - 4);
  context.fillStyle = HIGHLIGHT_COLOR;
  context.fillRect(x + 2, y + 2, width - 4, 1);
}

// ui/win-pips.js
var POP_SIZES = [8, 10, 8];
var POP_TICKS_PER_SIZE = 3;
var PIP_SIZE = 6;
function pipSize(ticksSinceWon) {
  return POP_SIZES[Math.floor(ticksSinceWon / POP_TICKS_PER_SIZE)] ?? PIP_SIZE;
}
var WinPips = class {
  constructor() {
    this.lastWinTickByPlayerId = {};
  }
  // getTickCount is read when the event fires, so the pop is timed in scene ticks.
  attach(events, getTickCount) {
    events.on("round-won", ({ playerId }) => {
      this.lastWinTickByPlayerId[playerId] = getTickCount();
    });
    events.on("match-started", () => {
      this.lastWinTickByPlayerId = {};
    });
  }
  // wins is the player's current win count. Only the pip for the latest win pops.
  pipSizeFor(playerId, pipIndex, wins, tickCount) {
    const lastWinTick = this.lastWinTickByPlayerId[playerId];
    if (lastWinTick === void 0 || pipIndex !== wins - 1) return PIP_SIZE;
    return pipSize(tickCount - lastWinTick);
  }
};

// ui/player-panel.js
var PANEL_MARGIN = 8;
var PANEL_GAP = 4;
var PANEL_WIDTH = 44;
var PANEL_HEIGHT = 34;
var PANEL_PADDING = 3;
var PORTRAIT_SIZE = 24;
var PORTRAIT_BORDER = 2;
var PORTRAIT_FILL_COLOR = "#3a4466";
var PORTRAIT_CROP_ROWS = 8;
var PIP_GAP = 3;
var SHAPE_INSET = 1;
var PIP_OUTLINE_COLOR = "#3e2731";
var EMPTY_PIP_OUTLINE_COLOR = "#5a6988";
var EMPTY_PIP_FILL_COLOR = "#262b44";
var PLAYER_PANEL_BOTTOM = PANEL_MARGIN + PANEL_HEIGHT;
var PORTRAIT_OUTER_SIZE = PORTRAIT_SIZE + 2 * PORTRAIT_BORDER;
var PIP_COLUMN_CENTER_OFFSET = PORTRAIT_OUTER_SIZE + 2 * PANEL_PADDING + PIP_SIZE / 2;
var portraitEyesByCharacterName = /* @__PURE__ */ new Map();
function portraitEyes(character) {
  if (!portraitEyesByCharacterName.has(character.name))
    portraitEyesByCharacterName.set(
      character.name,
      EYE_STIFFNESSES.map((stiffness) => new GooglyEye(stiffness))
    );
  return portraitEyesByCharacterName.get(character.name);
}
function drawPortrait(context, character, sprite, x, y, color) {
  context.fillStyle = color;
  context.fillRect(x, y, PORTRAIT_OUTER_SIZE, PORTRAIT_OUTER_SIZE);
  context.fillStyle = PORTRAIT_FILL_COLOR;
  context.fillRect(x + PORTRAIT_BORDER, y + PORTRAIT_BORDER, PORTRAIT_SIZE, PORTRAIT_SIZE);
  context.save();
  context.beginPath();
  context.rect(x + PORTRAIT_BORDER, y + PORTRAIT_BORDER, PORTRAIT_SIZE, PORTRAIT_SIZE);
  context.clip();
  drawCharacterBody(context, {
    sprite,
    eyeFramePositions: character.eyeFramePositions,
    eyes: portraitEyes(character),
    centerX: x + PORTRAIT_BORDER + PORTRAIT_SIZE / 2,
    bottomY: y + PORTRAIT_BORDER + PORTRAIT_SIZE + PORTRAIT_CROP_ROWS,
    width: sprite.width,
    height: sprite.height
  });
  context.restore();
}
function drawPip(context, centerX3, centerY, size, outlineColor, fillColor) {
  const left = centerX3 - size / 2;
  const top = centerY - size / 2;
  context.fillStyle = outlineColor;
  context.fillRect(left, top, size, size);
  context.fillStyle = fillColor;
  context.fillRect(left + 1, top + 1, size - 2, size - 2);
}
function playerPanelBoxes(playerCount) {
  const leftEdge = { x: PANEL_MARGIN, side: "left" };
  const leftInner = { x: PANEL_MARGIN + PANEL_WIDTH + PANEL_GAP, side: "left" };
  const rightInner = { x: SCREEN_WIDTH - PANEL_MARGIN - 2 * PANEL_WIDTH - PANEL_GAP, side: "right" };
  const rightEdge = { x: SCREEN_WIDTH - PANEL_MARGIN - PANEL_WIDTH, side: "right" };
  const slots = {
    2: [leftEdge, rightEdge],
    3: [leftEdge, leftInner, rightEdge],
    4: [leftEdge, leftInner, rightInner, rightEdge]
  }[playerCount];
  return slots.map((slot) => ({ ...slot, y: PANEL_MARGIN, width: PANEL_WIDTH, height: PANEL_HEIGHT }));
}
function drawPlayerPanel(context, scene, player, { x: panelX, side }) {
  const isLeft = side === "left";
  const portraitX = isLeft ? panelX + PANEL_PADDING : panelX + PANEL_WIDTH - PANEL_PADDING - PORTRAIT_OUTER_SIZE;
  const pipCenterX = isLeft ? panelX + PIP_COLUMN_CENTER_OFFSET : panelX + PANEL_WIDTH - PIP_COLUMN_CENTER_OFFSET;
  drawPanel(context, panelX, PANEL_MARGIN, PANEL_WIDTH, PANEL_HEIGHT);
  drawPortrait(
    context,
    player.character,
    scene.sprites[player.character.spriteName].body,
    portraitX,
    PANEL_MARGIN + PANEL_PADDING,
    player.color
  );
  const portraitInnerTop = PANEL_MARGIN + PANEL_PADDING + PORTRAIT_BORDER;
  const shapeX = isLeft ? portraitX + PORTRAIT_OUTER_SIZE - PORTRAIT_BORDER - SHAPE_INSET - PLAYER_SHAPE_SIZE : portraitX + PORTRAIT_BORDER + SHAPE_INSET;
  const shapeY = portraitInnerTop + PORTRAIT_SIZE - SHAPE_INSET - PLAYER_SHAPE_SIZE;
  drawPlayerShape(context, player.id, shapeX, shapeY, { color: player.outlineColor ?? player.color });
  const pipsHeight = scene.winsNeeded * PIP_SIZE + (scene.winsNeeded - 1) * PIP_GAP;
  const pipsTop = PANEL_MARGIN + Math.floor((PANEL_HEIGHT - pipsHeight) / 2);
  const wins = scene.wins[player.id];
  for (let index = 0; index < scene.winsNeeded; index++) {
    drawPip(
      context,
      pipCenterX,
      pipsTop + index * (PIP_SIZE + PIP_GAP) + PIP_SIZE / 2,
      scene.winPips.pipSizeFor(player.id, index, wins, scene.tickCount),
      index < wins ? PIP_OUTLINE_COLOR : EMPTY_PIP_OUTLINE_COLOR,
      index < wins ? player.color : EMPTY_PIP_FILL_COLOR
    );
  }
}

// ui/play-hints.js
var KEYBOARD_PLAYER_IDS2 = ["red", "blue"];
var PAD_LABEL_COLOR = "#c0cbdc";
var PANEL_WIDTH2 = 300;
function playerLabel2(playerId) {
  return playerId[0].toUpperCase() + playerId.slice(1);
}
function keyboardRow(playerId, shove) {
  const hints = [
    {
      keys: [
        { player: playerId, control: "left" },
        { player: playerId, control: "right" }
      ],
      label: "Move"
    },
    { keys: [{ player: playerId, control: "jump" }], label: "Jump" }
  ];
  if (shove) hints.push({ keys: [{ player: playerId, control: "action" }], label: "Shove" });
  return {
    label: playerLabel2(playerId),
    device: "keyboard",
    color: PLAYERS.find((spawn) => spawn.id === playerId).color,
    hints
  };
}
function padRow(shove) {
  const hints = [
    { keys: ["Stick"], pad: ["stick"], label: "Move" },
    { keys: ["A"], pad: ["south"], label: "Jump" }
  ];
  if (shove) hints.push({ keys: ["B"], pad: ["east"], label: "Shove" });
  return { label: "Pad", device: "pad", color: PAD_LABEL_COLOR, hints };
}
function playHintRows(playerIds, { shove }) {
  const keyboardRows = KEYBOARD_PLAYER_IDS2.filter((playerId) => playerIds.includes(playerId)).map(
    (playerId) => keyboardRow(playerId, shove)
  );
  return [...keyboardRows, padRow(shove)];
}
function drawPlayHints(context, rows, topY) {
  drawKeyHintRows(context, rows, { topY, width: PANEL_WIDTH2 });
}

// ui/hud.js
var WARNING_MARKER_FLASH_TICKS = 20;
var WARNING_MARKER_SIZE = 12;
var WARNING_MARKER_GAP = 32;
var WARNING_MARKER_COLOR = "#fee761";
var TIMER_PANEL_Y = 8;
var TIMER_PANEL_PADDING_X = 6;
var TIMER_TEXT_WIDEST = "00:00";
var TIMER_COLOR = "#ffffff";
var TIMER_URGENT_COLOR = "#e43b44";
var TIMER_CALM = { scale: 1, height: 16, textTop: 5 };
var TIMER_URGENT = { scale: 2, height: 24, textTop: 6 };
var SUDDEN_DEATH_BANNER_Y = 60;
var MODIFIER_ICON_Y = 36;
var HILL_POINTS_GAP = 3;
function timerPanelBox({ scale, height }) {
  const width = Math.ceil((measureText(TIMER_TEXT_WIDEST) * scale + 2 * TIMER_PANEL_PADDING_X) / 2) * 2;
  return { x: (SCREEN_WIDTH - width) / 2, y: TIMER_PANEL_Y, width, height };
}
var TIMER_PANEL = timerPanelBox(TIMER_CALM);
var TIMER_PANEL_URGENT = timerPanelBox(TIMER_URGENT);
var SCORE_PANEL_MARGIN = 8;
var SCORE_PANEL_HEIGHT = 26;
var SCORE_PANEL_MIN_WIDTH = 56;
var SCORE_PANEL_PADDING_X = 6;
var SCORE_LABEL_TOP = 4;
var SCORE_NUMBER_TOP = 11;
var SCORE_LABEL_COLOR = "#8b9bb4";
var SCORE_NUMBER_COLOR = "#ffffff";
var NEW_BEST_COLOR = "#feae34";
var NEW_BEST_FLASH_TICKS = 120;
var NEW_BEST_BLINK_TICKS = 10;
var METER_PANEL_WIDTH = 56;
var METER_PANEL_HEIGHT = 12;
var METER_PANEL_Y = SCORE_PANEL_MARGIN + SCORE_PANEL_HEIGHT + 4;
var METER_PADDING_X = 5;
var METER_BAR_HEIGHT = 4;
var METER_TICK_WIDTH = 2;
var METER_TICK_HEIGHT = 8;
var METER_TRACK_COLOR = "#3a4466";
var METER_MARKER_COLOR = "#feae34";
var OVER_TITLE_Y = 96;
var OVER_FIRST_ROW_Y = 128;
var OVER_ROW_HEIGHT = 18;
var OVER_ROW_COLOR = "#c0cbdc";
var OVER_OUTLINE_COLOR = "#3e2731";
var OVER_HINT_GAP = 8;
var SURVIVAL_HINT_TICKS = 180;
var SURVIVAL_HINT_Y = 48;
function displayName(scene, playerId) {
  return scene.players.find((player) => player.id === playerId).character.displayName;
}
function formatCountdown(ticksRemaining) {
  const totalSeconds = Math.max(0, Math.ceil(ticksRemaining / TICK_RATE));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
function phaseMessages(scene) {
  const winnerName = scene.winnerId && displayName(scene, scene.winnerId);
  switch (scene.phase) {
    case "point":
      return [winnerName ? `${winnerName} scores!` : "Draw!", ""];
    case "match":
      return [scene.ticksRemaining > 0 ? `${winnerName} wins!` : "", ""];
    default:
      return ["", ""];
  }
}
function drawSuddenDeathWarning(context, scene) {
  if (scene.suddenDeathPhase !== "warning") return;
  if (Math.floor(scene.fightTicks / WARNING_MARKER_FLASH_TICKS) % 2 !== 0) return;
  context.fillStyle = WARNING_MARKER_COLOR;
  for (let y = 0; y < SCREEN_HEIGHT; y += WARNING_MARKER_GAP) {
    if (y < PLAYER_PANEL_BOTTOM) continue;
    context.fillRect(0, y, WARNING_MARKER_SIZE, WARNING_MARKER_SIZE);
    context.fillRect(SCREEN_WIDTH - WARNING_MARKER_SIZE, y, WARNING_MARKER_SIZE, WARNING_MARKER_SIZE);
  }
}
function drawPhaseMessage(context, scene) {
  const [title, subtitle] = phaseMessages(scene);
  if (title) drawText(context, title, SCREEN_WIDTH / 2, 60, { scale: 3, align: "center" });
  if (subtitle) drawText(context, subtitle, SCREEN_WIDTH / 2, 96, { align: "center" });
}
function isTimerUrgent(scene) {
  return scene.suddenDeathPhase === "none" && scene.suddenDeathCountdownTicks <= TIMER_URGENT_SECONDS * TICK_RATE;
}
function drawTimerPanel(context, scene) {
  const urgent = isTimerUrgent(scene);
  const { scale, textTop } = urgent ? TIMER_URGENT : TIMER_CALM;
  const box = urgent ? TIMER_PANEL_URGENT : TIMER_PANEL;
  drawPanel(context, box.x, box.y, box.width, box.height);
  drawText(context, formatCountdown(scene.suddenDeathCountdownTicks), SCREEN_WIDTH / 2, box.y + textTop, {
    scale,
    align: "center",
    color: urgent || scene.suddenDeathPhase !== "none" ? TIMER_URGENT_COLOR : TIMER_COLOR,
    outlineColor: null
  });
}
function drawSuddenDeathBanner(context, scene) {
  if (scene.suddenDeathPhase !== "warning") return;
  drawText(context, "Sudden death!", SCREEN_WIDTH / 2, SUDDEN_DEATH_BANNER_Y, {
    scale: 3,
    align: "center",
    color: TIMER_URGENT_COLOR
  });
}
function drawHillPoints(context, scene, panelBoxes) {
  scene.players.forEach((player, index) => {
    const box = panelBoxes[index];
    const points = Math.floor(scene.modeRules.pointsByPlayerId[player.id] / TICK_RATE);
    const holding = scene.modeRules.holderId === player.id;
    drawText(context, `${points}s`, box.x + box.width / 2, box.y + box.height + HILL_POINTS_GAP, {
      scale: holding ? 2 : 1,
      align: "center",
      color: player.color
    });
  });
}
function drawHud(context, scene) {
  const panelBoxes = playerPanelBoxes(scene.players.length);
  scene.players.forEach((player, index) => drawPlayerPanel(context, scene, player, panelBoxes[index]));
  if (scene.mode === "hill" && scene.phase !== "modifier") drawHillPoints(context, scene, panelBoxes);
  if (scene.phase === "fight") drawTimerPanel(context, scene);
  if (scene.activeModifierId && (scene.phase === "fight" || scene.phase === "knockout")) {
    drawModifierIcon(context, scene.activeModifierId, (SCREEN_WIDTH - MODIFIER_ICON_SIZE) / 2, MODIFIER_ICON_Y);
  }
  drawPhaseMessage(context, scene);
  drawSuddenDeathBanner(context, scene);
  drawSuddenDeathWarning(context, scene);
}
function drawRocketWarnings(context, scene) {
  context.fillStyle = WARNING_MARKER_COLOR;
  for (const warning of scene.rocketWarnings) {
    if (Math.floor((scene.runTicks - warning.startTick) / WARNING_MARKER_FLASH_TICKS) % 2 !== 0) continue;
    const x = warning.side === "left" ? 0 : SCREEN_WIDTH - WARNING_MARKER_SIZE;
    const y = warning.y + ROCKET_HEIGHT / 2 - WARNING_MARKER_SIZE / 2 - scene.cameraTopY;
    context.fillRect(x, Math.round(y), WARNING_MARKER_SIZE, WARNING_MARKER_SIZE);
  }
}
function heightMeterFractions(score, best) {
  const top = Math.max(score, best);
  if (top === 0) return { fill: 0, marker: null };
  return { fill: score / top, marker: best > 0 ? best / top : null };
}
function isNewBestFlashing(scene) {
  return scene.newBestTick !== null && scene.runTicks - scene.newBestTick < NEW_BEST_FLASH_TICKS;
}
function drawScorePanel(context, { label, value, side, labelColor }) {
  const numberText = String(value);
  const numberWidth = measureText(numberText) * 2;
  const width = Math.max(SCORE_PANEL_MIN_WIDTH, Math.ceil((numberWidth + 2 * SCORE_PANEL_PADDING_X) / 2) * 2);
  const panelX = side === "left" ? SCORE_PANEL_MARGIN : SCREEN_WIDTH - SCORE_PANEL_MARGIN - width;
  drawPanel(context, panelX, SCORE_PANEL_MARGIN, width, SCORE_PANEL_HEIGHT);
  const textX = panelX + SCORE_PANEL_PADDING_X;
  drawText(context, label, textX, SCORE_PANEL_MARGIN + SCORE_LABEL_TOP, {
    scale: 1,
    color: labelColor,
    outlineColor: null
  });
  drawText(context, numberText, textX, SCORE_PANEL_MARGIN + SCORE_NUMBER_TOP, {
    scale: 2,
    color: SCORE_NUMBER_COLOR,
    outlineColor: null
  });
}
function drawHeightMeter(context, scene) {
  const panelX = SCREEN_WIDTH - SCORE_PANEL_MARGIN - METER_PANEL_WIDTH;
  drawPanel(context, panelX, METER_PANEL_Y, METER_PANEL_WIDTH, METER_PANEL_HEIGHT);
  const barX = panelX + METER_PADDING_X;
  const barY = METER_PANEL_Y + Math.floor((METER_PANEL_HEIGHT - METER_BAR_HEIGHT) / 2);
  const barWidth = METER_PANEL_WIDTH - 2 * METER_PADDING_X;
  context.fillStyle = METER_TRACK_COLOR;
  context.fillRect(barX, barY, barWidth, METER_BAR_HEIGHT);
  const { fill, marker } = heightMeterFractions(scene.score, scene.bestScore);
  context.fillStyle = scene.players[0].color;
  context.fillRect(barX, barY, Math.round(fill * barWidth), METER_BAR_HEIGHT);
  if (marker === null) return;
  const tickX = barX + Math.min(barWidth - METER_TICK_WIDTH, Math.round(marker * barWidth));
  const tickY = barY - Math.floor((METER_TICK_HEIGHT - METER_BAR_HEIGHT) / 2);
  context.fillStyle = METER_MARKER_COLOR;
  context.fillRect(tickX, tickY, METER_TICK_WIDTH, METER_TICK_HEIGHT);
}
function drawRunOver(context, scene) {
  drawMenuTitle(context, "Splash!", OVER_TITLE_Y);
  const rows = [`Score ${scene.score}`, `Best ${scene.bestScore}`];
  if (scene.newBestTick !== null) rows.push("New best!");
  rows.forEach((row, index) => {
    drawText(context, row, SCREEN_WIDTH / 2, OVER_FIRST_ROW_Y + index * OVER_ROW_HEIGHT, {
      scale: 2,
      align: "center",
      color: index === 2 ? NEW_BEST_COLOR : OVER_ROW_COLOR,
      outlineColor: OVER_OUTLINE_COLOR
    });
  });
  drawKeyHints(
    context,
    [{ keys: ["Enter"], pad: ["south"], label: "Retry" }, BACK_HINT],
    OVER_FIRST_ROW_Y + rows.length * OVER_ROW_HEIGHT + OVER_HINT_GAP
  );
}
function drawSurvivalHud(context, scene) {
  drawRocketWarnings(context, scene);
  if (scene.phase === "over") drawMenuBackdrop(context);
  const flashing = isNewBestFlashing(scene);
  const blinkOn = flashing && Math.floor(scene.runTicks / NEW_BEST_BLINK_TICKS) % 2 === 0;
  drawScorePanel(context, { label: "Score", value: scene.score, side: "left", labelColor: SCORE_LABEL_COLOR });
  drawScorePanel(context, {
    label: flashing ? "New best!" : "Best",
    value: Math.max(scene.bestScore, scene.score),
    side: "right",
    labelColor: blinkOn ? NEW_BEST_COLOR : SCORE_LABEL_COLOR
  });
  drawHeightMeter(context, scene);
  if (scene.phase === "playing" && scene.runTicks < SURVIVAL_HINT_TICKS) {
    drawPlayHints(context, playHintRows(["red"], { shove: false }), SURVIVAL_HINT_Y);
  }
  if (scene.phase === "over") drawRunOver(context, scene);
}

// vfx/particle-rules.js
var RAMPS = {
  dust: ["#c0cbdc", "#8b9bb4", "#5a6988"],
  fire: ["#fee761", "#feae34", "#f77622", "#be4a2f"],
  ice: ["#ffffff", "#2ce8f5", "#0099db", "#124e89"],
  water: ["#ffffff", "#2ce8f5", "#0099db"]
};
var DARKER_STEP = {
  "#e43b44": "#a22633",
  "#0099db": "#124e89",
  "#63c74d": "#3e8948",
  "#fee761": "#feae34",
  "#feae34": "#f77622",
  "#f77622": "#be4a2f",
  "#2ce8f5": "#0099db",
  "#b55088": "#68386c",
  "#f6757a": "#e43b44",
  "#c0cbdc": "#8b9bb4"
};
function sparkRamp(color) {
  return ["#ffffff", color, DARKER_STEP[color] ?? color];
}
function trailRamp(color) {
  return [color, DARKER_STEP[color] ?? color];
}
function varied(random2, value, share) {
  return value * (1 + (random2.next() * 2 - 1) * share);
}
function createParticle({
  x,
  y,
  velocityX = 0,
  velocityY = 0,
  gravity = 0,
  drag = 1,
  lifeTicks,
  sizes,
  colors,
  layer = "behind",
  glows = false
}) {
  return { x, y, velocityX, velocityY, gravity, drag, age: 0, lifeTicks, sizes, colors, layer, glows };
}
function stepParticle(particle) {
  particle.velocityX *= particle.drag;
  particle.velocityY = particle.velocityY * particle.drag + particle.gravity;
  particle.x += particle.velocityX;
  particle.y += particle.velocityY;
  particle.age++;
  return particle.age < particle.lifeTicks;
}
function stepOf(steps, particle) {
  return steps[Math.min(steps.length - 1, Math.floor(particle.age / particle.lifeTicks * steps.length))];
}
function particleLook(particle) {
  return { size: stepOf(particle.sizes, particle), color: stepOf(particle.colors, particle) };
}
function toPixel(value) {
  return Math.floor(value);
}
function drawParticle(context, particle) {
  const { size, color } = particleLook(particle);
  const left = toPixel(particle.x - size / 2);
  const top = toPixel(particle.y - size / 2);
  context.fillStyle = color;
  if (size < 3) {
    context.fillRect(left, top, size, size);
    return;
  }
  context.fillRect(left + 1, top, size - 2, size);
  context.fillRect(left, top + 1, size, size - 2);
}

// vfx/particles.js
var CRAB_COLOR = "#e43b44";
var SPRING_COLOR = "#feae34";
var SPARKLE_COLOR = "#fee761";
var PLAYER_HALF_WIDTH = 12;
var PLAYER_HALF_HEIGHT = 14;
var RANDOM_SEED = 11;
var SPEED_VARIATION = 0.25;
var LIFE_VARIATION = 0.2;
var ANGLE_VARIATION = 0.26;
var SPARK = { drag: 0.86, gravity: 0.05 };
var HIT_SPARKS = { count: 8, speed: 3, ticks: 10, sizes: [2, 2, 1], arcStart: 0, arcSize: 2 * Math.PI };
var FULL_CHARGE_SPARKLE = { count: 6, speed: 1.5, ticks: 12, sizes: [2, 1], arcStart: 0, arcSize: 2 * Math.PI };
var BLAST_SPARKS = { count: 16, speed: 4.5, ticks: 18, sizes: [3, 2, 1], arcStart: 0, arcSize: 2 * Math.PI };
var SPRING_BURST = { count: 6, speed: 1.6, ticks: 14, sizes: [2, 1], arcStart: Math.PI, arcSize: Math.PI };
var HIT_SPARK_CONE = Math.PI / 2;
var DUST = { sizes: [3, 2, 1], drag: 0.92, gravity: -0.01 };
var FOOT_EDGE_PIXELS = 11;
var DUST_FAN = { slowest: 0.4, highestRise: 2 };
var JUMP_DUST = { count: 4, speedX: 0.7, speedY: -0.25, ticks: 17 };
var LAND_DUST_MIN_FALL_SPEED = 2;
var LAND_DUST_FULL_FALL_SPEED = 12;
var RUN_DUST_MIN_SPEED = 1.5;
var RUN_DUST_INTERVAL_TICKS = 8;
var RUN_DUST = { speedX: 0.35, speedY: -0.2, ticks: 16 };
var TURN_DUST = { count: 3, speedX: 1.2, slowerPerPuff: 0.3, speedY: -0.3, ticks: 16 };
var SKID_DUST = { speedX: 0.4, speedY: -0.3, ticks: 14 };
var LAUNCH_TRAIL = { sizes: [8, 6, 4], ticks: 10 };
var HARD_LANDING_SPEED = 9;
function hitSparkStyle(strength, directionX, directionY, charge) {
  const { sparkCount, sparkSpeed } = IMPACT_EFFECTS[strength];
  const angle = Math.atan2(directionY, directionX);
  return {
    ...HIT_SPARKS,
    count: sparkCount + Math.round(charge * CHARGED_SHOVE_EXTRA_SPARKS),
    speed: sparkSpeed + charge * CHARGED_SHOVE_EXTRA_SPARK_SPEED,
    arcStart: angle - HIT_SPARK_CONE / 2,
    arcSize: HIT_SPARK_CONE
  };
}
function landDustStyle(fallSpeed) {
  const range = LAND_DUST_FULL_FALL_SPEED - LAND_DUST_MIN_FALL_SPEED;
  const hardness = Math.min(1, Math.max(0, (fallSpeed - LAND_DUST_MIN_FALL_SPEED) / range));
  return {
    count: 4 + 2 * Math.round(3 * hardness),
    speedX: 0.8 + hardness,
    speedY: -0.2 - 0.4 * hardness,
    ticks: 18 + Math.round(8 * hardness),
    sizes: hardness >= 0.5 ? [4, 3, 2, 1] : DUST.sizes
  };
}
var Particles = class {
  constructor() {
    this.list = [];
    this.launchedPlayerIds = /* @__PURE__ */ new Set();
    this.random = new SeededRandom(RANDOM_SEED);
    this.feetByPlayerId = /* @__PURE__ */ new Map();
    this.getPlayers = () => [];
  }
  attach(events, { getPlayers }) {
    this.getPlayers = getPlayers;
    const findPlayer = (playerId) => getPlayers().find((candidate) => candidate.id === playerId);
    const centerOf2 = (player) => ({ x: player.x + PLAYER_HALF_WIDTH, y: player.y + PLAYER_HALF_HEIGHT });
    const hitBurst = (x, y, color, { strength = "light", directionX = 0, directionY = -1, charge = 0 }) => this.burst(x, y, sparkRamp(color), hitSparkStyle(strength, directionX, directionY, charge));
    const sparksAt = (player, colors, style = HIT_SPARKS) => this.burst(centerOf2(player).x, centerOf2(player).y, colors, style);
    events.on("dash-hit", ({ playerIds, strength = "medium" }) => {
      const [playerA, playerB] = playerIds.map(findPlayer);
      if (!playerA || !playerB) return;
      const midpointX = (centerOf2(playerA).x + centerOf2(playerB).x) / 2;
      const midpointY = (centerOf2(playerA).y + centerOf2(playerB).y) / 2;
      const directionAToB = Math.sign(playerB.x - playerA.x) || 1;
      hitBurst(midpointX, midpointY, playerA.color, { strength, directionX: directionAToB, directionY: 0 });
      hitBurst(midpointX, midpointY, playerB.color, { strength, directionX: -directionAToB, directionY: 0 });
      this.markLaunched(playerIds, strength);
    });
    events.on("player-shoved", (hit) => {
      const shover = findPlayer(hit.shoverId);
      const target = findPlayer(hit.targetId);
      if (shover && target) hitBurst(centerOf2(target).x, centerOf2(target).y, shover.color, hit);
      this.markLaunched([hit.targetId], hit.strength);
    });
    events.on("shove-fully-charged", ({ playerId }) => {
      const player = findPlayer(playerId);
      if (player) sparksAt(player, sparkRamp(SPARKLE_COLOR), FULL_CHARGE_SPARKLE);
    });
    events.on("trap-sprung", (hit) => {
      const owner = findPlayer(hit.ownerId);
      const target = findPlayer(hit.targetId);
      if (owner && target) hitBurst(centerOf2(target).x, centerOf2(target).y, owner.color, hit);
      this.markLaunched([hit.targetId], hit.strength);
    });
    events.on("player-burned", ({ playerId }) => {
      const player = findPlayer(playerId);
      if (player) this.burst(centerOf2(player).x, player.y + player.height, RAMPS.fire, HIT_SPARKS);
    });
    events.on("card-played", ({ playerId }) => {
      const player = findPlayer(playerId);
      if (player) sparksAt(player, sparkRamp(player.color));
    });
    events.on("magnet-pulled", ({ playerId, targetIds }) => {
      const puller = findPlayer(playerId);
      if (!puller) return;
      for (const target of targetIds.map(findPlayer)) {
        if (target) sparksAt(target, sparkRamp(puller.color));
      }
    });
    events.on("spring-jumped", ({ x, y }) => this.burst(x, y, sparkRamp(SPRING_COLOR), SPRING_BURST));
    events.on("player-iced", ({ targetId, x, y }) => {
      const target = findPlayer(targetId);
      if (target) sparksAt(target, RAMPS.ice, BLAST_SPARKS);
      this.burst(x, y, RAMPS.ice, HIT_SPARKS);
    });
    events.on("ice-shattered", ({ x, y }) => this.burst(x, y, RAMPS.ice, HIT_SPARKS));
    events.on("bomb-passed", ({ fromId, toId }) => {
      const passer = findPlayer(fromId);
      const receiver = findPlayer(toId);
      if (passer && receiver) sparksAt(receiver, sparkRamp(passer.color));
    });
    events.on("player-respawned", ({ x, y }) => this.kickDust(x, y, landDustStyle(HARD_LANDING_SPEED)));
    events.on("crab-stomped", ({ x, y }) => this.burst(x, y, sparkRamp(CRAB_COLOR), HIT_SPARKS));
    events.on("player-pinched", (hit) => {
      const player = findPlayer(hit.playerId);
      if (player) hitBurst(centerOf2(player).x, centerOf2(player).y, CRAB_COLOR, hit);
      this.markLaunched([hit.playerId], hit.strength);
    });
    events.on(
      "block-broken",
      ({ x, y, size }) => this.kickDust(x + size / 2, y + size / 2, landDustStyle(HARD_LANDING_SPEED))
    );
    events.on("rocket-exploded", ({ x, y, playerIds = [], strength }) => {
      this.burst(x, y, RAMPS.fire, BLAST_SPARKS);
      this.markLaunched(playerIds, strength);
    });
    events.on("bomb-exploded", ({ x, y, playerIds = [], strength }) => {
      this.burst(x, y, RAMPS.fire, BLAST_SPARKS);
      this.markLaunched(playerIds, strength);
    });
  }
  // Sparks in front of the characters, spread across the style's arc.
  burst(x, y, colors, style) {
    for (let index = 0; index < style.count; index++) {
      const evenAngle = style.arcStart + (index + 0.5) / style.count * style.arcSize;
      const angle = evenAngle + (this.random.next() * 2 - 1) * ANGLE_VARIATION;
      const speed = varied(this.random, style.speed, SPEED_VARIATION);
      this.list.push(
        createParticle({
          x,
          y,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed,
          gravity: SPARK.gravity,
          drag: SPARK.drag,
          lifeTicks: Math.round(varied(this.random, style.ticks, LIFE_VARIATION)),
          sizes: style.sizes,
          colors,
          layer: "front",
          glows: colors === RAMPS.fire
        })
      );
    }
  }
  // Dust spreading sideways from under a body's middle on the ground, half of it each way. On each side the puffs fan
  // out from slow ones that rise to fast ones that skim the ground, so they spread instead of piling up.
  kickDust(x, y, style) {
    const perSide = Math.ceil(style.count / 2);
    for (let index = 0; index < style.count; index++) {
      const share = perSide > 1 ? Math.floor(index / 2) / (perSide - 1) : 1;
      this.addDust(x, y, index % 2 === 0 ? -1 : 1, {
        ...style,
        speedX: style.speedX * (DUST_FAN.slowest + (1 - DUST_FAN.slowest) * share),
        speedY: style.speedY * (DUST_FAN.highestRise - (DUST_FAN.highestRise - 1) * share)
      });
    }
  }
  // One puff of dust leaving the feet of a body centered on x, from its edge, the given way along the ground.
  addDust(x, y, directionX, { speedX, speedY, ticks, sizes = DUST.sizes }) {
    this.list.push(
      createParticle({
        x: x + directionX * FOOT_EDGE_PIXELS,
        y: y - 1,
        velocityX: directionX * varied(this.random, speedX, SPEED_VARIATION),
        velocityY: varied(this.random, speedY, SPEED_VARIATION),
        gravity: DUST.gravity,
        drag: DUST.drag,
        lifeTicks: Math.round(varied(this.random, ticks, LIFE_VARIATION)),
        sizes,
        colors: RAMPS.dust
      })
    );
  }
  markLaunched(playerIds, strength) {
    if (!LAUNCH_TRAIL_STRENGTHS.includes(strength)) return;
    for (const playerId of playerIds) this.launchedPlayerIds.add(playerId);
  }
  // A launched player trails from the end of the hit freeze until their knockback drops below the
  // minimum speed. Only the player is read, never changed.
  addLaunchTrails() {
    for (const playerId of [...this.launchedPlayerIds]) {
      const player = this.getPlayers().find((candidate) => candidate.id === playerId);
      const slowedDown = player && !player.isFrozen && Math.abs(player.knockbackVelocityX) < LAUNCH_TRAIL_MIN_SPEED;
      if (!player || player.inWater || slowedDown) {
        this.launchedPlayerIds.delete(playerId);
        continue;
      }
      if (player.isFrozen) continue;
      this.list.push(
        createParticle({
          x: player.x + PLAYER_HALF_WIDTH,
          y: player.y + PLAYER_HALF_HEIGHT,
          lifeTicks: LAUNCH_TRAIL.ticks,
          sizes: LAUNCH_TRAIL.sizes,
          colors: trailRamp(player.color)
        })
      );
    }
  }
  // Jump, landing, run, turn and skid dust, from what each player's feet did since last tick. Jump dust stays on the
  // ground the player left.
  addFootDust() {
    for (const player of this.getPlayers()) {
      const feetX = player.x + PLAYER_HALF_WIDTH;
      const feetY2 = player.y + player.height;
      const last = this.feetByPlayerId.get(player.id) ?? {
        onGround: true,
        feetY: feetY2,
        velocityY: 0,
        runDirection: 0,
        runTicks: 0
      };
      const direction = Math.sign(player.velocityX);
      const grounded = player.onGround && !player.inWater;
      const running = grounded && Math.abs(player.velocityX) >= RUN_DUST_MIN_SPEED;
      const runTicks = running ? last.runTicks + 1 : 0;
      if (!player.onGround && last.onGround && player.velocityY < 0) {
        this.kickDust(feetX, last.feetY, JUMP_DUST);
      } else if (grounded && !last.onGround) {
        if (last.velocityY >= LAND_DUST_MIN_FALL_SPEED) this.kickDust(feetX, feetY2, landDustStyle(last.velocityY));
      } else if (running && last.runDirection !== 0 && direction !== last.runDirection) {
        for (let puff = 0; puff < TURN_DUST.count; puff++) {
          const speedX = TURN_DUST.speedX * (1 - puff * TURN_DUST.slowerPerPuff);
          this.addDust(feetX, feetY2, -direction, { ...TURN_DUST, speedX });
        }
      } else if (running && runTicks % RUN_DUST_INTERVAL_TICKS === 1) {
        this.addDust(feetX, feetY2, -direction, RUN_DUST);
      }
      if (grounded && player.slipTicksRemaining > 0 && player.slipTicksRemaining % 2 === 0) {
        this.addDust(feetX, feetY2, -player.slipDirection, SKID_DUST);
      }
      this.feetByPlayerId.set(player.id, {
        onGround: player.onGround,
        feetY: feetY2,
        velocityY: player.velocityY,
        runDirection: grounded ? running ? direction : last.runDirection : 0,
        runTicks
      });
    }
  }
  update() {
    this.addLaunchTrails();
    this.addFootDust();
    this.list = this.list.filter(stepParticle);
  }
};
function drawParticles(context, scene, layer, glowContext) {
  for (const particle of scene.particles.list) {
    if (particle.layer !== layer) continue;
    drawParticle(context, particle);
    if (particle.glows && glowContext) drawParticle(glowContext, particle);
  }
}

// vfx/clouds.js
var OUTDOOR_BACKGROUND_NAMES = /* @__PURE__ */ new Set(["harbor", "rooftops", "pier", "lighthouse", "shipyard", "bridge", "quarry"]);
var CLOUD_SEED = 28;
var SKY_TOP_Y = 8;
var SKY_BOTTOM_Y = 200;
var SHAPES = {
  small: {
    width: 24,
    rects: [
      [6, 0, 12, 3],
      [0, 3, 24, 4]
    ],
    underside: [2, 6, 20, 1]
  },
  medium: {
    width: 40,
    rects: [
      [10, 0, 20, 4],
      [0, 4, 40, 6]
    ],
    underside: [3, 9, 34, 1]
  },
  large: {
    width: 56,
    rects: [
      [8, 4, 18, 5],
      [24, 0, 22, 9],
      [0, 9, 56, 7]
    ],
    underside: [4, 14, 48, 2]
  }
};
var DEPTHS = [
  { count: 3, shape: "small", color: "#8b9bb4", speed: 0.1 },
  { count: 3, shape: "medium", color: "#8b9bb4", speed: 0.2 },
  { count: 2, shape: "large", color: "#8b9bb4", speed: 0.3, undersideColor: "#5a6988" }
];
var random = new SeededRandom(CLOUD_SEED);
var CLOUDS = DEPTHS.flatMap(
  (depth) => Array.from({ length: depth.count }, () => ({
    depth,
    shape: SHAPES[depth.shape],
    startX: Math.floor(random.next() * SCREEN_WIDTH),
    y: SKY_TOP_Y + Math.floor(random.next() * (SKY_BOTTOM_Y - SKY_TOP_Y - 40))
  }))
);
function drawClouds(context, backgroundName, tick) {
  if (!OUTDOOR_BACKGROUND_NAMES.has(backgroundName)) return;
  for (const cloud of CLOUDS) {
    const { shape, depth } = cloud;
    const travel = SCREEN_WIDTH + shape.width;
    const x = (Math.floor(cloud.startX + depth.speed * tick) % travel + travel) % travel - shape.width;
    context.fillStyle = depth.color;
    for (const [rectX, rectY, width, height] of shape.rects) {
      context.fillRect(x + rectX, cloud.y + rectY, width, height);
    }
    if (depth.undersideColor) {
      const [rectX, rectY, width, height] = shape.underside;
      context.fillStyle = depth.undersideColor;
      context.fillRect(x + rectX, cloud.y + rectY, width, height);
    }
  }
}

// vfx/player-eyes.js
var PlayerEyes = class {
  constructor() {
    this.eyesByPlayerId = /* @__PURE__ */ new Map();
    this.getPlayers = () => [];
  }
  attach(events, getPlayers) {
    this.getPlayers = getPlayers;
    events.on("player-jumped", ({ playerId }) => this.jump(playerId));
    events.on("player-shoved", ({ targetId }) => this.hit(targetId));
    events.on("player-burned", ({ playerId }) => this.hit(playerId));
    events.on("player-pinched", ({ playerId }) => this.hit(playerId));
    events.on("trap-sprung", ({ targetId }) => this.hit(targetId));
    events.on("dash-hit", ({ playerIds = [] }) => playerIds.forEach((playerId) => this.hit(playerId)));
    events.on("rocket-exploded", ({ playerIds = [] }) => playerIds.forEach((playerId) => this.hit(playerId)));
    events.on("bomb-exploded", ({ playerIds = [] }) => playerIds.forEach((playerId) => this.hit(playerId)));
  }
  eyesFor(playerId) {
    if (!this.eyesByPlayerId.has(playerId)) {
      this.eyesByPlayerId.set(
        playerId,
        EYE_STIFFNESSES.map((stiffness) => new GooglyEye(stiffness))
      );
    }
    return this.eyesByPlayerId.get(playerId);
  }
  jump(playerId) {
    for (const eye of this.eyesFor(playerId)) eye.jump();
  }
  // The hit has already pushed the player, so the knockback shows which way the pupils get left behind.
  hit(playerId) {
    const player = this.getPlayers().find((candidate) => candidate.id === playerId);
    if (!player) return;
    for (const eye of this.eyesFor(playerId)) eye.hit(Math.sign(player.knockbackVelocityX));
  }
  update() {
    for (const player of this.getPlayers()) {
      const velocityX = player.velocityX + player.knockbackVelocityX;
      for (const eye of this.eyesFor(player.id)) eye.update(velocityX, player.velocityY);
    }
  }
};

// vfx/screen-shake.js
var FALL_SHAKE_PIXELS = 3;
var FALL_SHAKE_TICKS = 10;
var COUNT_SHAKE = { pixels: 2, ticks: 6 };
var GO_SHAKE = { pixels: 3, ticks: 10 };
var ScreenShake = class {
  constructor() {
    this.pixels = 0;
    this.totalTicks = 0;
    this.ticksRemaining = 0;
    this.directionX = 0;
    this.directionY = 0;
  }
  attach(events) {
    const startHit = ({ strength = "light", directionX = 0, directionY = 0 }) => {
      const { shakePixels, shakeTicks } = IMPACT_EFFECTS[strength];
      this.start(shakePixels, shakeTicks, directionX, directionY);
    };
    events.on("rocket-exploded", startHit);
    events.on("bomb-exploded", startHit);
    events.on("player-shoved", startHit);
    events.on("trap-sprung", startHit);
    events.on("player-pinched", startHit);
    events.on("dash-hit", startHit);
    events.on("player-fell-in-water", () => this.start(FALL_SHAKE_PIXELS, FALL_SHAKE_TICKS));
    events.on("countdown-beat", ({ count }) => {
      const { pixels, ticks } = count === 0 ? GO_SHAKE : COUNT_SHAKE;
      this.start(pixels, ticks);
    });
  }
  // A smaller shake never cuts short a bigger one that is still running.
  start(pixels, ticks, directionX = 0, directionY = 0) {
    if (this.ticksRemaining > 0 && this.currentPixels() > pixels) return;
    this.pixels = pixels;
    this.totalTicks = ticks;
    this.ticksRemaining = ticks;
    this.directionX = Math.sign(directionX);
    this.directionY = Math.sign(directionY);
  }
  update() {
    if (this.ticksRemaining > 0) this.ticksRemaining--;
  }
  currentPixels() {
    return Math.round(this.pixels * screenShakeScale() * this.ticksRemaining / this.totalTicks);
  }
  get offset() {
    if (this.ticksRemaining <= 0) return { x: 0, y: 0 };
    const pixels = this.currentPixels();
    if (this.directionX !== 0 || this.directionY !== 0) {
      return { x: this.directionX * pixels + 0, y: this.directionY * pixels + 0 };
    }
    const direction = this.ticksRemaining % 2 === 0 ? 1 : -1;
    return { x: direction * pixels + 0, y: -direction * Math.round(pixels / 2) + 0 };
  }
};

// vfx/sea-ripple.js
var SPLASH_SPREAD_COLUMNS = 2;
var WAVE_STIFFNESS = 0.4;
var WAVE_DAMPING = 0.99;
var FLATTEN_PULL = 0.02;
var SETTLE_THRESHOLD = 0.02;
var MAX_RIPPLE_HEIGHT = 12;
var SeaRipple = class {
  constructor() {
    this.heights = new Float32Array(SEA_COLUMN_COUNT);
    this.speeds = new Float32Array(SEA_COLUMN_COUNT);
  }
  attach(events, getPlayers) {
    events.on("player-fell-in-water", ({ playerId, splashTier = "small" }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (player) this.splash(player.x + player.width / 2, splashTier);
    });
  }
  attachCrates(events) {
    events.on("crate-fell-in-water", ({ x }) => this.splash(x));
  }
  // The surface dips at x, then the dip spreads out both ways as ripples.
  splash(x, splashTier = "small") {
    const impulse = SPLASH_TIERS[splashTier].rippleImpulse;
    const centerColumn = Math.min(SEA_COLUMN_COUNT - 1, Math.max(0, Math.floor(x / SEA_COLUMN_WIDTH)));
    for (let offset = -SPLASH_SPREAD_COLUMNS; offset <= SPLASH_SPREAD_COLUMNS; offset++) {
      const column = centerColumn + offset;
      if (column < 0 || column >= SEA_COLUMN_COUNT) continue;
      this.speeds[column] += impulse / (1 + Math.abs(offset));
    }
  }
  update() {
    const last = SEA_COLUMN_COUNT - 1;
    for (let column = 0; column <= last; column++) {
      const left = this.heights[Math.max(0, column - 1)];
      const right = this.heights[Math.min(last, column + 1)];
      this.speeds[column] = (this.speeds[column] + (left + right - 2 * this.heights[column]) * WAVE_STIFFNESS - this.heights[column] * FLATTEN_PULL) * WAVE_DAMPING;
    }
    for (let column = 0; column <= last; column++) {
      this.heights[column] = Math.max(
        -MAX_RIPPLE_HEIGHT,
        Math.min(MAX_RIPPLE_HEIGHT, this.heights[column] + this.speeds[column])
      );
      if (Math.abs(this.heights[column]) < SETTLE_THRESHOLD && Math.abs(this.speeds[column]) < SETTLE_THRESHOLD) {
        this.heights[column] = 0;
        this.speeds[column] = 0;
      }
    }
  }
  // Bytes for the shader texture: 128 is flat, each step is one pixel.
  toBytes() {
    const bytes = new Uint8Array(SEA_COLUMN_COUNT * 4);
    for (let column = 0; column < SEA_COLUMN_COUNT; column++) {
      const value = 128 + Math.round(this.heights[column]);
      bytes.fill(value, column * 4, column * 4 + 3);
      bytes[column * 4 + 3] = 255;
    }
    return bytes;
  }
};

// vfx/splash.js
var PLAYER_HALF_WIDTH2 = 12;
var LAUNCH_WIDTH = 14;
var ANGLE_SPREAD = 0.9;
var SPEED_PATTERN = [1, 0.62, 0.86, 0.45, 0.74, 0.93, 0.55];
var EDGE_SPEED_SHARE = 0.6;
var CREST_COLOR = "#b8e6ff";
var WATER_COLOR = "#295cd1";
var STRETCH_SPEED = 3;
function splashTierFor(fallSpeed, lastKnockout = false) {
  if (lastKnockout) return "large";
  return fallSpeed >= SPLASH_MEDIUM_FALL_SPEED ? "medium" : "small";
}
var Splashes = class {
  constructor() {
    this.list = [];
  }
  attach(events, { getPlayers, getWaterLineY }) {
    events.on("player-fell-in-water", ({ playerId, splashTier = "small" }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (player) this.burst(player.x + PLAYER_HALF_WIDTH2, getWaterLineY(), splashTier);
    });
  }
  // A crate lost to the sea makes a small splash where it went in.
  attachCrates(events) {
    events.on("crate-fell-in-water", ({ x, y }) => this.burst(x, y, "small"));
  }
  burst(x, waterLineY, tierName) {
    const { dropletCount, dropletSpeed } = SPLASH_TIERS[tierName];
    for (let index = 0; index < dropletCount; index++) {
      const spread = (index + 0.5) / dropletCount - 0.5;
      const angle = -Math.PI / 2 + spread * 2 * ANGLE_SPREAD;
      const centerShare = 1 - (1 - EDGE_SPEED_SHARE) * Math.abs(spread) * 2;
      const speed = dropletSpeed * SPEED_PATTERN[index % SPEED_PATTERN.length] * centerShare;
      const size = index % 3 === 0 ? 3 : 2;
      const droplet = createParticle({
        x: x + spread * LAUNCH_WIDTH,
        y: waterLineY - 1,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        gravity: SPLASH_DROPLET_GRAVITY,
        lifeTicks: Infinity,
        sizes: [size],
        colors: [WATER_COLOR]
      });
      this.list.push({ ...droplet, waterLineY, size });
    }
  }
  update() {
    for (const droplet of this.list) stepParticle(droplet);
    this.list = this.list.filter((droplet) => droplet.velocityY < 0 || droplet.y < droplet.waterLineY);
  }
};
function drawSplashes(context, scene) {
  for (const droplet of scene.splashes.list) {
    const x = toPixel(droplet.x);
    const y = toPixel(droplet.y);
    const length = droplet.size + (Math.abs(droplet.velocityY) > STRETCH_SPEED ? 1 : 0);
    context.fillStyle = WATER_COLOR;
    context.fillRect(x, y, droplet.size, length);
    context.fillStyle = CREST_COLOR;
    context.fillRect(x, y, droplet.size, 1);
    context.fillRect(x, y, 1, length - 1);
  }
}

// scenes/survival-difficulty.js
var DIFFICULTY_STEPS = [
  { heightClimbed: 0, rocketIntervalTicks: 420, crabChance: 0.05, specialPlatformChance: 0.1 },
  { heightClimbed: 3e3, rocketIntervalTicks: 240, crabChance: 0.15, specialPlatformChance: 0.3 },
  { heightClimbed: 8e3, rocketIntervalTicks: 120, crabChance: 0.3, specialPlatformChance: 0.5 }
];
function difficultyAt(heightClimbed) {
  const lastStep = DIFFICULTY_STEPS.at(-1);
  if (heightClimbed >= lastStep.heightClimbed) return interpolate(lastStep, lastStep, 0);
  const height = Math.max(heightClimbed, 0);
  const upperIndex = DIFFICULTY_STEPS.findIndex((step) => step.heightClimbed > height);
  const lower = DIFFICULTY_STEPS[upperIndex - 1];
  const upper = DIFFICULTY_STEPS[upperIndex];
  return interpolate(lower, upper, (height - lower.heightClimbed) / (upper.heightClimbed - lower.heightClimbed));
}
function interpolate(lower, upper, fraction) {
  const blend = (key) => lower[key] + (upper[key] - lower[key]) * fraction;
  return {
    rocketIntervalTicks: Math.round(blend("rocketIntervalTicks")),
    crabChance: blend("crabChance"),
    specialPlatformChance: blend("specialPlatformChance")
  };
}

// scenes/survival-scene.js
var PLAYER_ID = "red";
var START_FLOOR_Y = SCREEN_HEIGHT - 2 * TILE_SIZE;
var ROW_GAP_MIN_Y = 48;
var ROW_GAP_STEP_Y = 8;
var ROW_GAP_STEP_COUNT = 3;
var RUN_MIN_BLOCKS = 3;
var RUN_MAX_BLOCKS = 6;
var SECOND_RUN_CHANCE = 0.5;
var MAX_REACH_X = 96;
var SPECIAL_KINDS = ["ice", "bounce", "fire", "crumbling"];
var CRUMBLE_TICKS = 30;
var FIRE_FLICKER_TICKS = 12;
var FIRE_GLOW_COLOR = "#feae34";
var FIRE_GLOW_FLICKER_COLOR = "#fee761";
var FIRE_GLOW_HEIGHT = 2;
var CAMERA_LEAD_Y = 180;
var GENERATE_AHEAD_Y = SCREEN_HEIGHT;
var KEEP_BELOW_Y = 2 * SCREEN_HEIGHT;
var SEA_START_BELOW = 48;
var SEA_GRACE_TICKS = 180;
var SEA_RISE_PER_TICK = 0.25;
var SEA_MAX_TRAIL_Y = 48;
var ROCKET_WARNING_TICKS = 60;
var ROCKET_MAX_OFFSET_Y = 60;
var ROCKET_SEED_OFFSET = 1597463007;
var CRAB_SEED_OFFSET = 625341585;
var CRAB_MIN_RUN_BLOCKS = 4;
var CRAB_STOMP_VELOCITY_Y = -8;
var CRAB_KNOCKBACK_VELOCITY_X = 8;
var CRAB_KNOCKBACK_VELOCITY_Y = -4;
var BEST_SCORE_STORAGE_KEY = "claudejump.survival.best";
function nextBestScore(best, score) {
  return Math.max(best, score);
}
function loadBestScore() {
  try {
    const stored = Number(globalThis.localStorage.getItem(BEST_SCORE_STORAGE_KEY));
    return Number.isInteger(stored) && stored > 0 ? stored : 0;
  } catch {
    return 0;
  }
}
function saveBestScore(bestScore) {
  try {
    globalThis.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(bestScore));
  } catch {
  }
}
var SurvivalScene = class {
  constructor({ sprites = {}, seed = Date.now(), returnToTitle = null } = {}) {
    this.touchLayout = "onePlayer";
    this.returnToTitle = returnToTitle;
    this.menuInput = new MenuInput();
    this.sprites = sprites;
    this.seed = seed;
    this.events = new EventEmitter();
    this.musicTrackName = "match";
    this.entityGroups = new EntityGroups();
    this.playerEyes = new PlayerEyes();
    this.playerEyes.attach(this.events, () => this.players);
    this.characterAnimations = new CharacterAnimations(sprites?.characterPoses);
    this.characterAnimations.attach(() => this.players);
    this.particles = new Particles();
    this.particles.attach(this.events, {
      getPlayers: () => this.players
    });
    this.splashes = new Splashes();
    this.splashes.attach(this.events, { getPlayers: () => this.players, getWaterLineY: () => this.waterLineY });
    this.screenShake = new ScreenShake();
    this.screenShake.attach(this.events);
    this.seaRipple = new SeaRipple();
    this.seaRipple.attach(this.events, () => this.players);
    this.bestScore = loadBestScore();
    this.events.on("run-ended", ({ score }) => {
      this.bestScore = nextBestScore(this.bestScore, score);
      saveBestScore(this.bestScore);
    });
    this.backgroundDrawn = false;
    this.startRun();
  }
  // Screen space, which is where the water shader draws the surface.
  get waterLineY() {
    return this.seaY - this.cameraTopY;
  }
  // Pixels climbed since the run started.
  get score() {
    return this.startPlayerY - this.lowestPlayerY;
  }
  get players() {
    return this.entityGroups.get("players");
  }
  startRun() {
    this.random = new SeededRandom(this.seed);
    this.rocketRandom = new SeededRandom(this.seed + ROCKET_SEED_OFFSET);
    this.crabRandom = new SeededRandom(this.seed + CRAB_SEED_OFFSET);
    this.rocketWarnings = [];
    this.nextRocketTick = difficultyAt(0).rocketIntervalTicks;
    this.entityGroups.clear("rockets");
    this.entityGroups.clear("crabs");
    this.phase = "playing";
    this.runTicks = 0;
    this.newBestTick = null;
    this.seaY = START_FLOOR_Y + SEA_START_BELOW;
    this.entityGroups.clear("platforms");
    this.entityGroups.clear("bouncePads");
    this.entityGroups.clear("players");
    this.rows = [];
    this.rowCount = 0;
    this.cameraTopY = 0;
    this.addRow({ y: START_FLOOR_Y, runs: [{ x: 0, width: SCREEN_WIDTH }] });
    this.entityGroups.add(
      "players",
      new Player({
        id: PLAYER_ID,
        character: DEFAULT_CHARACTER_BY_PLAYER_ID[PLAYER_ID],
        spawnX: SCREEN_WIDTH / 2,
        spawnY: START_FLOOR_Y,
        facing: 1,
        outlineColor: PLAYERS.find((spawn) => spawn.id === PLAYER_ID).color
      })
    );
    this.startPlayerY = Math.round(this.players[0].y);
    this.lowestPlayerY = this.startPlayerY;
    this.generateRows();
  }
  // A run without a kind is stone. Each run keeps its platform, and a bounce run its pad.
  addRow({ y, runs }) {
    for (const run of runs) {
      run.kind ??= "stone";
      run.platform = new Platform({ x: run.x, y, width: run.width, height: TILE_SIZE, oneWay: true });
      this.entityGroups.add("platforms", run.platform);
      if (run.kind === "bounce") {
        const x = run.x + (run.width - BOUNCE_PAD_WIDTH) / 2;
        run.pad = new BouncePad({ x, y: y - BOUNCE_PAD_HEIGHT, lifetimeTicks: Infinity });
        this.entityGroups.add("bouncePads", run.pad);
      }
    }
    this.rows.push({ index: this.rowCount++, y, runs });
  }
  randomInteger(minimum, maximum) {
    return minimum + Math.floor(this.random.next() * (maximum - minimum + 1));
  }
  randomRun(x) {
    return { x, width: this.randomInteger(RUN_MIN_BLOCKS, RUN_MAX_BLOCKS) * TILE_SIZE };
  }
  // The first run always sits within reach of a run on the row below, so every row can be climbed to.
  // A second run lands anywhere the first one leaves room for.
  generateRow(rowBelow) {
    const gapY = ROW_GAP_MIN_Y + this.randomInteger(0, ROW_GAP_STEP_COUNT - 1) * ROW_GAP_STEP_Y;
    const { specialPlatformChance } = difficultyAt(START_FLOOR_Y - (rowBelow.y - gapY));
    const anchor = rowBelow.runs[this.randomInteger(0, rowBelow.runs.length - 1)];
    const first = this.randomRun(0);
    const firstBlock = Math.ceil((anchor.x - MAX_REACH_X - first.width) / TILE_SIZE);
    const lastBlock = (anchor.x + anchor.width + MAX_REACH_X) / TILE_SIZE;
    first.x = Math.max(0, Math.min(SCREEN_WIDTH - first.width, this.randomInteger(firstBlock, lastBlock) * TILE_SIZE));
    const runs = [first];
    if (this.random.next() < SECOND_RUN_CHANCE) {
      const second = this.randomRun(0);
      const leftRoom = first.x - TILE_SIZE - second.width;
      const rightStart = first.x + first.width + TILE_SIZE;
      const rightRoom = SCREEN_WIDTH - second.width - rightStart;
      if (leftRoom >= 0 || rightRoom >= 0) {
        const useRight = rightRoom >= 0 && (leftRoom < 0 || this.random.next() < 0.5);
        second.x = useRight ? rightStart + this.randomInteger(0, rightRoom / TILE_SIZE) * TILE_SIZE : this.randomInteger(0, leftRoom / TILE_SIZE) * TILE_SIZE;
        runs.push(second);
      }
    }
    runs.forEach((run, index) => {
      if (this.random.next() >= specialPlatformChance) return;
      const kinds = index === 0 ? SPECIAL_KINDS.filter((kind) => kind !== "fire") : SPECIAL_KINDS;
      run.kind = kinds[this.randomInteger(0, kinds.length - 1)];
    });
    return { y: rowBelow.y - gapY, runs: runs.sort((runA, runB) => runA.x - runB.x) };
  }
  generateRows() {
    while (this.rows.at(-1).y > this.cameraTopY - GENERATE_AHEAD_Y) {
      const row = this.generateRow(this.rows.at(-1));
      this.addRow(row);
      this.spawnCrabs(row);
    }
  }
  spawnCrabs(row) {
    const { crabChance } = difficultyAt(START_FLOOR_Y - row.y);
    for (const run of row.runs) {
      if (run.width < CRAB_MIN_RUN_BLOCKS * TILE_SIZE || this.crabRandom.next() >= crabChance) continue;
      const maxX = run.x + run.width - CRAB_WIDTH;
      const x = run.x + Math.floor(this.crabRandom.next() * (maxX - run.x + 1));
      const direction = this.crabRandom.next() < 0.5 ? -1 : 1;
      run.crab = new Crab({ x, y: row.y - CRAB_HEIGHT, minX: run.x, maxX, direction });
      this.entityGroups.add("crabs", run.crab);
    }
  }
  dropRowsBelowCamera() {
    const survivingRows = this.rows.filter((row) => row.y <= this.cameraTopY + KEEP_BELOW_Y);
    if (survivingRows.length === this.rows.length) return;
    for (const row of this.rows) {
      if (survivingRows.includes(row)) continue;
      for (const run of row.runs) this.removeRun(run);
    }
    this.rows = survivingRows;
  }
  removeRun(run) {
    this.entityGroups.remove("platforms", run.platform);
    if (run.pad) this.entityGroups.remove("bouncePads", run.pad);
    if (run.crab) this.entityGroups.remove("crabs", run.crab);
  }
  runUnderfoot(player) {
    const feetY2 = player.y + player.height;
    for (const row of this.rows) {
      if (row.y !== feetY2) continue;
      const run = row.runs.find(
        (candidate) => !candidate.broken && player.x < candidate.x + candidate.width && player.x + player.width > candidate.x
      );
      if (run) return run;
    }
    return null;
  }
  // A landing on ice slips, on fire burns, and on crumbling starts the countdown.
  applyLanding(player) {
    const run = this.runUnderfoot(player);
    if (run?.kind === "ice") player.makeSlip(BANANA_SLIP_TICKS);
    if (run?.kind === "crumbling" && run.crumbleTicksRemaining === void 0) run.crumbleTicksRemaining = CRUMBLE_TICKS;
    if (run?.kind === "fire") {
      const backDirection = -(Math.sign(player.velocityX + player.knockbackVelocityX) || player.facing);
      player.applyKnockback(SHOVE_KNOCKBACK_VELOCITY_X * backDirection, SHOVE_KNOCKBACK_VELOCITY_Y);
      this.events.emit("player-burned", { playerId: player.id });
    }
  }
  launchFromBouncePads(player) {
    for (const pad of this.entityGroups.get("bouncePads")) {
      if (pad.isLandedOnBy(player)) player.launchUpward(BOUNCE_PAD_LAUNCH_VELOCITY);
    }
  }
  // Runs before the landing check, so the tick a countdown starts on is not counted.
  crumbleRuns() {
    for (const row of this.rows) {
      for (const run of row.runs) {
        if (run.crumbleTicksRemaining === void 0 || run.broken) continue;
        run.crumbleTicksRemaining--;
        if (run.crumbleTicksRemaining > 0) continue;
        run.broken = true;
        this.removeRun(run);
        for (let block = 0; block < run.width / TILE_SIZE; block++) {
          this.events.emit("block-broken", { x: run.x + block * TILE_SIZE, y: row.y, size: TILE_SIZE });
        }
      }
    }
  }
  // A stomp is the player's feet crossing the crab's top this tick. Any other touch pinches, unless a hit is
  // already knocking the player away.
  updateCrabs(player) {
    for (const crab of this.entityGroups.get("crabs")) {
      crab.update();
      if (player.inWater || player.isFrozen || !player.overlaps(crab)) continue;
      const feetY2 = player.y + player.height;
      if (player.previousY + player.height <= crab.y && feetY2 >= crab.y) {
        player.launchUpward(CRAB_STOMP_VELOCITY_Y);
        this.removeCrab(crab);
        this.events.emit("crab-stomped", { x: crab.x + crab.width / 2, y: crab.y });
      } else if (player.knockbackVelocityX === 0) {
        const awayDirection = Math.sign(player.x + player.width / 2 - (crab.x + crab.width / 2)) || -player.facing;
        player.freeze("light", CRAB_KNOCKBACK_VELOCITY_X * awayDirection, CRAB_KNOCKBACK_VELOCITY_Y);
        crab.freeze("light");
        this.events.emit("player-pinched", {
          playerId: player.id,
          directionX: awayDirection,
          directionY: 0,
          strength: "light"
        });
      }
    }
  }
  removeCrab(crab) {
    this.entityGroups.remove("crabs", crab);
    for (const row of this.rows) {
      for (const run of row.runs) if (run.crab === crab) delete run.crab;
    }
  }
  // Every rocket is announced ROCKET_WARNING_TICKS before it spawns, and spawns only from that warning.
  updateRockets(player) {
    if (this.runTicks >= this.nextRocketTick) this.scheduleRocket(player);
    for (const warning of this.rocketWarnings.filter((candidate) => candidate.spawnTick <= this.runTicks)) {
      const facing = warning.side === "left" ? 1 : -1;
      const x = warning.side === "left" ? -ROCKET_WIDTH : SCREEN_WIDTH;
      this.entityGroups.add("rockets", new Rocket({ x, y: warning.y, facing, shooterId: null }));
    }
    this.rocketWarnings = this.rocketWarnings.filter((warning) => warning.spawnTick > this.runTicks);
    for (const rocket of this.entityGroups.get("rockets")) {
      rocket.update(this.players, []);
      if (rocket.exploded) {
        if (!blastIsReady(rocket, this.players, rocket.shooterId)) continue;
        const blastCenterX = rocket.x + rocket.width / 2;
        const blastCenterY = rocket.y + rocket.height / 2;
        const playerIds = knockBackPlayersInBlast(this.players, blastCenterX, blastCenterY);
        this.events.emit("rocket-exploded", { x: blastCenterX, y: blastCenterY, playerIds, strength: BLAST_STRENGTH });
        this.entityGroups.remove("rockets", rocket);
      } else if (rocket.x > SCREEN_WIDTH || rocket.x + rocket.width < 0) {
        this.entityGroups.remove("rockets", rocket);
      }
    }
  }
  scheduleRocket(player) {
    const side = this.rocketRandom.next() < 0.5 ? "left" : "right";
    const offsetY = this.rocketRandom.next() * (2 * ROCKET_MAX_OFFSET_Y + 1);
    const y = Math.round(player.y + player.height / 2 - ROCKET_HEIGHT / 2) + Math.floor(offsetY) - ROCKET_MAX_OFFSET_Y;
    this.nextRocketTick = this.runTicks + difficultyAt(this.score).rocketIntervalTicks;
    this.rocketWarnings.push({ side, y, startTick: this.runTicks, spawnTick: this.runTicks + ROCKET_WARNING_TICKS });
  }
  update(inputByPlayerId) {
    const presses = this.menuInput.presses({ [PLAYER_ID]: inputByPlayerId[PLAYER_ID] });
    this.seaRipple.update();
    this.particles.update();
    this.splashes.update();
    this.screenShake.update();
    if (this.phase === "over") {
      if (presses.back && this.returnToTitle) {
        this.returnToTitle(inputByPlayerId);
      } else if (presses.confirm) {
        this.seed++;
        this.startRun();
      }
      return;
    }
    const player = this.players[0];
    this.crumbleRuns();
    player.update(inputByPlayerId[PLAYER_ID] ?? null, this.entityGroups.get("platforms"));
    if (player.ticksSinceLanding === 0) this.applyLanding(player);
    this.launchFromBouncePads(player);
    this.updateCrabs(player);
    this.updateRockets(player);
    if (player.ticksSinceJump === 0) {
      this.events.emit("player-jumped", {
        playerId: player.id,
        x: player.x + player.width / 2,
        y: player.y + player.height
      });
    }
    if (wrapAroundScreen(player)) this.events.emit("player-wrapped", { playerId: player.id, x: player.x, y: player.y });
    this.playerEyes.update();
    this.characterAnimations.update();
    this.cameraTopY = Math.min(this.cameraTopY, Math.round(player.y) - CAMERA_LEAD_Y);
    this.generateRows();
    this.dropRowsBelowCamera();
    this.lowestPlayerY = Math.min(this.lowestPlayerY, Math.round(player.y));
    if (this.newBestTick === null && this.bestScore > 0 && this.score > this.bestScore) {
      this.newBestTick = this.runTicks;
      this.events.emit("new-best", { score: this.score });
    }
    this.runTicks++;
    if (this.runTicks > SEA_GRACE_TICKS) this.seaY -= SEA_RISE_PER_TICK;
    this.seaY = Math.min(this.seaY, this.cameraTopY + SCREEN_HEIGHT + SEA_MAX_TRAIL_Y);
    if (player.y + player.height >= this.seaY) {
      this.phase = "over";
      const fallSpeed = player.velocityY;
      this.events.emit("player-fell-in-water", {
        playerId: player.id,
        fallSpeed,
        splashTier: splashTierFor(fallSpeed)
      });
      this.events.emit("run-ended", { score: this.score });
    }
  }
  // stoneBlocksByKind holds one sprite set per look, built once at load. Bounce runs are stone.
  blockSpritesFor(run) {
    const { stoneBlocks, stoneBlocksByKind = {} } = this.sprites;
    if (run.kind === "fire") {
      const flickerFrame = Math.floor(this.runTicks / FIRE_FLICKER_TICKS) % 2;
      return stoneBlocksByKind[flickerFrame ? "fire-flicker" : "fire"] ?? stoneBlocks;
    }
    return stoneBlocksByKind[run.kind] ?? stoneBlocks;
  }
  // The bright top edge of a fire run glows, flickering with the sprite.
  drawFireGlow(glowContext, run, rowY) {
    const flickerFrame = Math.floor(this.runTicks / FIRE_FLICKER_TICKS) % 2;
    glowContext.fillStyle = flickerFrame ? FIRE_GLOW_FLICKER_COLOR : FIRE_GLOW_COLOR;
    glowContext.fillRect(run.x, rowY, run.width, FIRE_GLOW_HEIGHT);
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context2) => drawArenaBackground(context2, "rooftops"));
      this.backgroundDrawn = true;
    }
    renderer.shakeOffset = this.screenShake.offset;
    renderer.seaRippleBytes = this.seaRipple.toBytes();
    renderer.clearGameLayer();
    renderer.clearUiLayer();
    const context = renderer.gameContext;
    drawClouds(context, "rooftops", this.runTicks);
    const glowContext = renderer.glowContext;
    context.save();
    context.translate(0, -this.cameraTopY);
    glowContext.save();
    glowContext.translate(0, -this.cameraTopY);
    for (const row of this.rows) {
      for (const run of row.runs) {
        if (run.broken) continue;
        const blocks = this.blockSpritesFor(run);
        for (let block = 0; block < run.width / TILE_SIZE; block++) {
          const column = run.x / TILE_SIZE + block;
          context.drawImage(blocks[blockName("small", column, row.index)], run.x + block * TILE_SIZE, row.y);
        }
        if (run.kind === "fire") this.drawFireGlow(glowContext, run, row.y);
        run.pad?.render(context);
      }
    }
    this.entityGroups.get("crabs").forEach((crab) => crab.render(context));
    drawParticles(context, this, "behind", glowContext);
    const appearance = {
      sprites: this.sprites,
      playerEyes: this.playerEyes,
      characterAnimations: this.characterAnimations
    };
    this.entityGroups.get("players").forEach((player) => player.render(context, appearance));
    this.entityGroups.get("rockets").forEach((rocket) => rocket.render(context, { glowContext }));
    drawSplashes(context, this);
    drawParticles(context, this, "front", glowContext);
    context.restore();
    glowContext.restore();
    drawSurvivalHud(renderer.uiContext, this);
  }
};

// vfx/parachute-sway.js
var SWAY_MAX_PIXELS = 6;
var SWAY_PERIOD_TICKS = 70;
var SWAY_SETTLE_DISTANCE = 120;
function swayOffset(fallenTicks, distanceToGround) {
  const amplitude = SWAY_MAX_PIXELS * Math.min(1, Math.max(0, distanceToGround) / SWAY_SETTLE_DISTANCE);
  return Math.round(Math.sin(fallenTicks * 2 * Math.PI / SWAY_PERIOD_TICKS) * amplitude) + 0;
}
var FLUTTER_WOBBLE_PIXELS = 3;
var FLUTTER_PERIOD_TICKS = 12;
function flutterWobble(poppedTicks) {
  return Math.round(Math.sin(poppedTicks * 2 * Math.PI / FLUTTER_PERIOD_TICKS) * FLUTTER_WOBBLE_PIXELS);
}
var CORD_FLUTTER_PERIOD_TICKS = 10;
function cordFlutter(fallenTicks, step) {
  return Math.round(Math.sin((fallenTicks - step * 2) * 2 * Math.PI / CORD_FLUTTER_PERIOD_TICKS) * 0.6);
}

// entities/crate-landing.js
function findLandingPlatform({ x, width, bottom, platforms }) {
  return platforms.find((platform) => {
    if (bottom < platform.y) return false;
    return [-SCREEN_WIDTH, 0, SCREEN_WIDTH].some(
      (offset) => x + offset + width > platform.x && x + offset < platform.x + platform.width
    );
  });
}
function predictCrateLanding({ x, y, width, height, fallSpeed, platforms, fallLimitY }) {
  let ticks = 0;
  for (let fallenY = y; fallenY < fallLimitY; ) {
    fallenY += fallSpeed;
    ticks++;
    const platform = findLandingPlatform({ x, width, bottom: fallenY + height, platforms });
    if (platform) return { x, y: platform.y - height, ticks };
  }
  return null;
}

// entities/crate.js
var CRATE_WIDTH = 24;
var CRATE_HEIGHT = 24;
var CRATE_WARNING_TICKS = 60;
var MARKER_PULSE_TICKS = 8;
var MARKER_COLORS = ["#fee761", "#feae34"];
var GOLDEN_MARKER_COLORS = ["#fee761", "#ffffff"];
var MARKER_OUTLINE_COLOR = "#181425";
var MARKER_BRACKET_WIDTH = 3;
var MARKER_BRACKET_HEIGHT = 6;
var MARKER_ARROW_GAP = 3;
var MARKER_ARROW_WIDTH = 8;
var MARKER_ARROW_ROW_HEIGHT = 2;
var MARKER_ARROW_BOB_PIXELS = 4;
var SHADOW_HEIGHT = 2;
var GROUND_SHADOW_COLOR = "#3e2731";
var GROUND_SHADOW_MIN_WIDTH = 4;
var FALL_SPEED = 4;
var SHOVE_SLIDE_SPEED = 6;
var CHARGED_SHOVE_SLIDE_SPEED = 10;
var BLAST_SLIDE_SPEED = 10;
var SLIDE_FRICTION = 0.4;
var DROP_SPEED = 8;
var POPPED_FALL_SPEED = 8;
var OUTLINE_COLOR5 = "#3e2731";
var STRING_COLOR = "#c0cbdc";
var CANOPY_STRIPES_BY_ARENA = {
  harbor: [
    { color: "#e43b44", shade: "#a22633" },
    { color: "#c0cbdc", shade: "#8b9bb4" }
  ],
  cave: [
    { color: "#feae34", shade: "#d77643" },
    { color: "#733e39", shade: "#3e2731" }
  ],
  rooftops: [
    { color: "#0099db", shade: "#124e89" },
    { color: "#fee761", shade: "#feae34" }
  ],
  "cooling-towers": [
    { color: "#63c74d", shade: "#3e8948" },
    { color: "#c0cbdc", shade: "#8b9bb4" }
  ],
  "server-farm": [
    { color: "#2ce8f5", shade: "#0099db" },
    { color: "#ffffff", shade: "#c0cbdc" }
  ],
  bridge: [
    { color: "#f77622", shade: "#be4a2f" },
    { color: "#fee761", shade: "#feae34" }
  ],
  quarry: [
    { color: "#e43b44", shade: "#a22633" },
    { color: "#feae34", shade: "#d77643" }
  ],
  lighthouse: [
    { color: "#ffffff", shade: "#c0cbdc" },
    { color: "#a22633", shade: "#3e2731" }
  ],
  shipyard: [
    { color: "#feae34", shade: "#d77643" },
    { color: "#5a6988", shade: "#3a4466" }
  ],
  pier: [
    { color: "#0099db", shade: "#124e89" },
    { color: "#ffffff", shade: "#c0cbdc" }
  ]
};
var GOLDEN_CANOPY_STRIPES = [
  { color: "#fee761", shade: "#feae34" },
  { color: "#ffffff", shade: "#c0cbdc" }
];
var CANOPY_STRIPE_WIDTH = 3;
var SWING_LAG_TICKS = 8;
var LANDING_BOUNCE_PIXELS = [0, 2, 3, 3, 2, 1, 0, 1, 0];
var LANDING_DUST_TICKS = 12;
var LANDING_DUST_COLORS = ["#c0cbdc", "#8b9bb4"];
var SHINE_PERIOD_TICKS = 48;
var SHINE_COLOR = "#ffffff";
var SPARKLE_SPOTS = [
  [-3, 3],
  [26, 9],
  [12, -3],
  [-2, 20]
];
var SPARKLE_TICKS = 6;
var CANOPY_WIDTH = 24;
var CANOPY_HEIGHT = 8;
var STRING_LENGTH = 6;
var FOLD_TICKS = 12;
var FLUTTER_TICKS = 40;
var FLUTTER_RISE_DIVISOR = 3;
var FLUTTER_DRIFT_DIVISOR = 2;
var FALL_START_Y = -CRATE_HEIGHT;
var Crate = class extends Entity {
  constructor({ x, y, cardName, golden = false }) {
    super({ x, y: FALL_START_Y, width: CRATE_WIDTH, height: CRATE_HEIGHT });
    this.markerY = y;
    this.cardName = cardName;
    this.golden = golden;
    this.ticksUntilLanded = CRATE_WARNING_TICKS;
    this.fallTicks = Math.min(CRATE_WARNING_TICKS, Math.ceil((this.markerY - FALL_START_Y) / FALL_SPEED));
    this.landed = false;
    this.landedTicks = 0;
    this.landing = null;
    this.slideVelocityX = 0;
    this.dropping = false;
    this.parachuteAttached = true;
    this.poppedTicks = 0;
    this.poppedDirectionX = 1;
    this.poppedAt = null;
  }
  // Pushes a landed crate sideways. Returns false when the crate is still in the air.
  slide(velocityX) {
    if (!this.landed) return false;
    this.slideVelocityX = velocityX;
    return true;
  }
  get fallSpeed() {
    return this.parachuteAttached ? FALL_SPEED : POPPED_FALL_SPEED;
  }
  // The canopy and its strings, where a shove, rocket, bomb or blast can pop the parachute. Null when there is
  // nothing to pop: the crate has not appeared yet, has landed, or already lost its parachute.
  get parachuteBounds() {
    if (!this.parachuteAttached || this.landed || !this.isFalling) return null;
    const height = CANOPY_HEIGHT + STRING_LENGTH;
    return { x: this.x + (this.width - CANOPY_WIDTH) / 2, y: this.y - height, width: CANOPY_WIDTH, height };
  }
  // Returns true when this pops the parachute. `directionX` is the way the canopy flutters off, and
  // `platforms` lets the landing marker move to where the faster fall ends.
  popParachute(directionX, platforms) {
    const bounds = this.parachuteBounds;
    if (!bounds) return false;
    this.parachuteAttached = false;
    this.poppedDirectionX = directionX < 0 ? -1 : 1;
    this.poppedAt = { x: bounds.x, y: bounds.y };
    this.predictLanding(platforms);
    return true;
  }
  // Refreshes `landing`: the spot { x, y, ticks } where this crate will rest, or null over the sea.
  predictLanding(platforms) {
    this.landing = predictCrateLanding({
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
      fallSpeed: this.fallSpeed,
      platforms,
      fallLimitY: SCREEN_HEIGHT
    });
  }
  // False while the crate is still just a marker, waiting above the screen out of anyone's reach.
  get isFalling() {
    return this.landed || this.ticksUntilLanded < this.fallTicks;
  }
  update(platforms = []) {
    if (!this.parachuteAttached) this.poppedTicks++;
    if (this.dropping) {
      this.drop(platforms);
      return;
    }
    if (this.landed) {
      this.landedTicks++;
      this.slideAlongPlatform(platforms);
      return;
    }
    this.predictLanding(platforms);
    this.ticksUntilLanded--;
    if (this.ticksUntilLanded >= this.fallTicks) return;
    this.y += this.fallSpeed;
    const platform = findLandingPlatform({ x: this.x, width: this.width, bottom: this.y + this.height, platforms });
    if (!platform) return;
    this.y = platform.y - this.height;
    this.landed = true;
  }
  moveSideways() {
    this.x += this.slideVelocityX;
    const speed = Math.max(0, Math.abs(this.slideVelocityX) - SLIDE_FRICTION);
    this.slideVelocityX = Math.sign(this.slideVelocityX) * speed;
  }
  // A landed crate slides and comes to a stop with friction. With no platform left under it, it drops.
  slideAlongPlatform(platforms) {
    if (this.slideVelocityX === 0) return;
    this.moveSideways();
    const restingPlatforms = platforms.filter((platform) => platform.y === this.y + this.height);
    if (findLandingPlatform({ x: this.x, width: this.width, bottom: this.y + this.height, platforms: restingPlatforms })) {
      return;
    }
    this.landed = false;
    this.dropping = true;
    this.landing = null;
  }
  // Falls straight down, keeping any sideways slide, and lands on the first platform it passes through.
  drop(platforms) {
    const previousBottom = this.y + this.height;
    this.moveSideways();
    this.y += DROP_SPEED;
    const platform = findLandingPlatform({
      x: this.x,
      width: this.width,
      bottom: this.y + this.height,
      platforms: platforms.filter((candidate) => candidate.y >= previousBottom)
    });
    if (!platform) return;
    this.y = platform.y - this.height;
    this.dropping = false;
    this.landed = true;
  }
  // appearance is { sprites, arenaName }: the loaded sprite files and the arena whose colors the canopy wears.
  render(context, { sprites, arenaName } = {}) {
    const drawX = Math.round(this.x);
    this.renderLandingSpot(context);
    if (!this.landed && !this.dropping && this.ticksUntilLanded >= this.fallTicks) return;
    const fallenTicks = this.fallTicks - this.ticksUntilLanded;
    const swaying = !this.landed && !this.dropping;
    const distanceToGround = this.markerY - this.y;
    const canopySway = swaying ? swayOffset(fallenTicks, distanceToGround) : 0;
    const crateSway = swaying ? swayOffset(fallenTicks - SWING_LAG_TICKS, distanceToGround) : 0;
    const drawY = Math.round(this.y) - (this.landed ? landingBounce(this.landedTicks) : 0);
    const stripes = canopyStripes(arenaName, this.golden);
    const crateSprite = sprites?.props?.[this.golden ? "crate-golden" : "crate"];
    if (!this.parachuteAttached) this.renderFlutteringCanopy(context, stripes);
    const drawAt = (x) => {
      if (this.parachuteAttached && !this.dropping) {
        this.renderParachute(context, { canopyX: x + canopySway, crateX: x + crateSway, crateY: drawY, stripes });
      }
      if (crateSprite) context.drawImage(crateSprite, x + crateSway, drawY);
      if (this.golden) this.renderShine(context, x + crateSway, drawY);
      if (this.landed) this.renderLandingDust(context, x, Math.round(this.y) + this.height);
    };
    drawAt(drawX);
    if (drawX < 0) drawAt(drawX + SCREEN_WIDTH);
    else if (drawX + this.width > SCREEN_WIDTH) drawAt(drawX - SCREEN_WIDTH);
  }
  // A white glint slides diagonally across the golden crate, and sparkles pop around it one at a time.
  renderShine(context, x, y) {
    const tick = this.landed ? this.landedTicks : this.fallTicks - this.ticksUntilLanded;
    const glintStep = tick % SHINE_PERIOD_TICKS;
    context.fillStyle = SHINE_COLOR;
    for (let row = 1; row < this.height - 1; row++) {
      const column = glintStep - row;
      if (column >= 1 && column < this.width - 1) context.fillRect(x + column, y + row, 1, 1);
    }
    const sparkleIndex = Math.floor(tick / SPARKLE_TICKS) % (SPARKLE_SPOTS.length * 2);
    if (sparkleIndex >= SPARKLE_SPOTS.length) return;
    const [sparkleX, sparkleY] = SPARKLE_SPOTS[sparkleIndex];
    context.fillRect(x + sparkleX, y + sparkleY - 1, 1, 3);
    context.fillRect(x + sparkleX - 1, y + sparkleY, 3, 1);
  }
  // Two puffs roll out from under the crate's corners as it lands.
  renderLandingDust(context, x, groundY) {
    if (this.landedTicks >= LANDING_DUST_TICKS) return;
    const spread = 1 + Math.floor(this.landedTicks / 2);
    const size = this.landedTicks < LANDING_DUST_TICKS / 2 ? 3 : 2;
    context.fillStyle = LANDING_DUST_COLORS[this.landedTicks < LANDING_DUST_TICKS / 2 ? 0 : 1];
    const rise = Math.floor(this.landedTicks / 4);
    context.fillRect(x - spread - size + 1, groundY - size - rise, size, size);
    context.fillRect(x + this.width + spread - 1, groundY - size - rise, size, size);
  }
  // The marker and the growing shadow sit on the surface the crate will land on, drawn again on the
  // far side when the crate straddles a screen edge.
  renderLandingSpot(context) {
    if (this.landed || !this.landing) return;
    const spotX = Math.round(this.landing.x);
    const surfaceY = Math.round(this.landing.y) + this.height;
    const fallProgress = this.isFalling ? Math.min(1, Math.max(0, (this.y - FALL_START_Y) / (this.landing.y - FALL_START_Y))) : 0;
    const shadowWidth = GROUND_SHADOW_MIN_WIDTH + Math.round((this.width - GROUND_SHADOW_MIN_WIDTH) * fallProgress);
    const pulse = Math.floor(this.ticksUntilLanded / MARKER_PULSE_TICKS);
    const markerColors = this.golden ? GOLDEN_MARKER_COLORS : MARKER_COLORS;
    const markerColor = markerColors[pulse % markerColors.length];
    const arrowBob = pulse % 2 === 0 ? 0 : MARKER_ARROW_BOB_PIXELS;
    const drawAt = (x) => {
      if (this.isFalling) {
        context.fillStyle = GROUND_SHADOW_COLOR;
        context.fillRect(
          x + Math.floor((this.width - shadowWidth) / 2),
          surfaceY - SHADOW_HEIGHT,
          shadowWidth,
          SHADOW_HEIGHT
        );
      }
      const leftX = x - MARKER_BRACKET_WIDTH;
      const rightX = x + this.width;
      const bracketY = surfaceY - MARKER_BRACKET_HEIGHT;
      context.fillStyle = MARKER_OUTLINE_COLOR;
      for (const bracketX of [leftX, rightX]) {
        context.fillRect(bracketX - 1, bracketY - 1, MARKER_BRACKET_WIDTH + 2, MARKER_BRACKET_HEIGHT + 2);
      }
      context.fillStyle = markerColor;
      for (const bracketX of [leftX, rightX]) {
        context.fillRect(bracketX, bracketY, MARKER_BRACKET_WIDTH, MARKER_BRACKET_HEIGHT);
      }
      const arrowRows = MARKER_ARROW_WIDTH / 2;
      const arrowHeight = arrowRows * MARKER_ARROW_ROW_HEIGHT;
      const arrowCenterX = x + Math.floor(this.width / 2);
      const arrowTopY = bracketY - MARKER_ARROW_GAP - arrowHeight - arrowBob;
      const drawArrowRows = (color, outlineWidth) => {
        context.fillStyle = color;
        for (let row = 0; row < arrowRows; row++) {
          const halfWidth = arrowRows - row + outlineWidth;
          context.fillRect(
            arrowCenterX - halfWidth,
            arrowTopY + row * MARKER_ARROW_ROW_HEIGHT,
            halfWidth * 2,
            MARKER_ARROW_ROW_HEIGHT
          );
        }
      };
      drawArrowRows(MARKER_OUTLINE_COLOR, 1);
      context.fillRect(arrowCenterX - arrowRows - 1, arrowTopY - 1, arrowRows * 2 + 2, 1);
      context.fillRect(arrowCenterX - 1, arrowTopY + arrowHeight, 2, 1);
      drawArrowRows(markerColor, 0);
    };
    drawAt(spotX);
    if (spotX < 0) drawAt(spotX + SCREEN_WIDTH);
    else if (spotX + this.width > SCREEN_WIDTH) drawAt(spotX - SCREEN_WIDTH);
  }
  // The popped canopy stays where it was hit, drifting up and away, and blinks out as it ends.
  renderFlutteringCanopy(context, stripes) {
    if (this.poppedTicks >= FLUTTER_TICKS) return;
    if (this.poppedTicks > FLUTTER_TICKS - 12 && this.poppedTicks % 2 === 0) return;
    const wobble = flutterWobble(this.poppedTicks);
    const canopyX = Math.round(this.poppedAt.x) + wobble + this.poppedDirectionX * Math.floor(this.poppedTicks / FLUTTER_DRIFT_DIVISOR);
    const canopyY = Math.round(this.poppedAt.y) - Math.floor(this.poppedTicks / FLUTTER_RISE_DIVISOR);
    const flutterHeight = Math.max(2, CANOPY_HEIGHT - Math.floor(this.poppedTicks / 8));
    drawCanopy(context, canopyX, canopyY, CANOPY_WIDTH, flutterHeight, stripes);
  }
  // The striped canopy with two cords that ripple as it falls; on landing the canopy shrinks flat and vanishes.
  renderParachute(context, { canopyX: swayedX, crateX, crateY, stripes }) {
    const foldProgress = this.landedTicks / FOLD_TICKS;
    if (foldProgress >= 1) return;
    const canopyHeight = Math.max(1, Math.round(CANOPY_HEIGHT * (1 - foldProgress)));
    const canopyWidth = Math.max(4, Math.round(CANOPY_WIDTH * (1 - foldProgress * 0.5)));
    const canopyX = swayedX + Math.floor((this.width - canopyWidth) / 2);
    const canopyY = crateY - Math.round(STRING_LENGTH * (1 - foldProgress)) - canopyHeight;
    if (!this.landed) {
      const fallenTicks = this.fallTicks - this.ticksUntilLanded;
      context.fillStyle = STRING_COLOR;
      for (let step = 0; step < STRING_LENGTH; step++) {
        const share = (step + 1) / STRING_LENGTH;
        const flutter = cordFlutter(fallenTicks, step);
        const leftX = Math.round(canopyX + 1 + (crateX + 1 - canopyX - 1) * share) + flutter;
        const rightX = Math.round(canopyX + canopyWidth - 2 + (crateX - canopyX) * share) - flutter;
        context.fillRect(leftX, canopyY + canopyHeight + step, 1, 1);
        context.fillRect(rightX, canopyY + canopyHeight + step, 1, 1);
      }
    }
    drawCanopy(context, canopyX, canopyY, canopyWidth, canopyHeight, stripes);
  }
};
function canopyStripes(arenaName, golden = false) {
  if (golden) return GOLDEN_CANOPY_STRIPES;
  return CANOPY_STRIPES_BY_ARENA[arenaName] ?? CANOPY_STRIPES_BY_ARENA.harbor;
}
function landingBounce(landedTicks) {
  return LANDING_BOUNCE_PIXELS[landedTicks] ?? 0;
}
function drawCanopy(context, x, y, width, height, stripes) {
  for (let row = 0; row < height; row++) {
    const inset = height >= 3 ? Math.max(0, 2 - row) * 2 : 0;
    const rowWidth = width - inset * 2;
    context.fillStyle = OUTLINE_COLOR5;
    context.fillRect(x + inset, y + row, rowWidth, 1);
    if (row === 0 || row === height - 1 || rowWidth < 3) continue;
    for (let column = inset + 1; column < inset + rowWidth - 1; column++) {
      const stripe = stripes[Math.floor(column / CANOPY_STRIPE_WIDTH) % stripes.length];
      context.fillStyle = row === height - 2 ? stripe.shade : stripe.color;
      context.fillRect(x + column, y + row, 1, 1);
    }
  }
}

// entities/shove.js
function knockBackShoveTarget({ events, shover, opponent, knockbackScale }) {
  const strength = shover.shoveCharge >= 1 ? "medium" : "light";
  const multiplier = shover.shoveKnockbackMultiplier * knockbackScale;
  opponent.freeze(
    strength,
    SHOVE_KNOCKBACK_VELOCITY_X * multiplier * shover.facing,
    SHOVE_KNOCKBACK_VELOCITY_Y * multiplier
  );
  shover.freeze(strength);
  events.emit("player-shoved", {
    shoverId: shover.id,
    targetId: opponent.id,
    directionX: shover.facing,
    directionY: 0,
    strength,
    charge: shover.shoveCharge
  });
}
function resolveShoveHit({ events, players, shover, alreadyHitIds }) {
  const hitZone = shover.shoveHitZone;
  for (const opponent of players) {
    if (opponent.id === shover.id || opponent.inWater || alreadyHitIds.has(opponent.id)) continue;
    if (!opponent.overlaps(hitZone)) continue;
    alreadyHitIds.add(opponent.id);
    knockBackShoveTarget({ events, shover, opponent, knockbackScale: 1 });
  }
}
var CRATE_HIT_ID = "crate";
function resolveShoveHitOnCrate({ events, crate, shover, alreadyHitIds }) {
  const hitZone = shover.shoveHitZone;
  const touching = crate.landed && !alreadyHitIds.has(CRATE_HIT_ID) && crate.x < hitZone.x + hitZone.width && crate.x + crate.width > hitZone.x && crate.y < hitZone.y + hitZone.height && crate.y + crate.height > hitZone.y;
  if (!touching) return;
  alreadyHitIds.add(CRATE_HIT_ID);
  const speed = shover.shoveCharge >= 1 ? CHARGED_SHOVE_SLIDE_SPEED : SHOVE_SLIDE_SPEED;
  crate.slide(shover.facing * speed);
  events.emit("crate-shoved", {
    x: crate.x + crate.width / 2,
    y: crate.y + crate.height / 2,
    directionX: shover.facing
  });
}

// scenes/title-brawl.js
var BLOCK_SIZE = 32;
var BLOCK_GAP = 2;
var BLOCK_STRIDE = BLOCK_SIZE + BLOCK_GAP;
var BLOCK_SPRITE_NAMES = ["block-big-0", "block-big-1"];
var LOWER_LEDGE_WIDTH = 5 * BLOCK_STRIDE - BLOCK_GAP;
var LEDGES = [
  { leftX: 185, topY: 140, blockCount: 8 },
  { leftX: 10, topY: 205, blockCount: 5 },
  { leftX: SCREEN_WIDTH - 10 - LOWER_LEDGE_WIDTH, topY: 205, blockCount: 5 }
].map((ledge) => ({ ...ledge, width: ledge.blockCount * BLOCK_STRIDE - BLOCK_GAP }));
var [UPPER_LEDGE, LOWER_LEFT_LEDGE, LOWER_RIGHT_LEDGE] = LEDGES;
var RESPAWN_FEET_Y = LOWER_LEFT_LEDGE.topY + 30;
var RESPAWN_DROP_FEET_Y = -20;
var RESPAWN_SPREAD_PIXELS = 40;
var EDGE_MARGIN2 = 4;
var CEILING_Y = 66;
var SPAWNS = [
  { id: "red", ledgeIndex: 1 },
  { id: "blue", ledgeIndex: 2 },
  { id: "green", ledgeIndex: 0, offsetX: -60 },
  { id: "yellow", ledgeIndex: 0, offsetX: 60 }
];
var CLOSE_DISTANCE = 44;
var SAME_LEVEL_DISTANCE = 20;
var JUMP_HOLD_TICKS = 3;
var CLIMB_JUMP_HOLD_TICKS = 14;
var CLIMB_EDGE_DISTANCE = 30;
var CLIMB_CHANCE = 0.4;
var TAP_SHOVE_TICKS = 4;
var SHOVE_RECOVER_TICKS = 24;
var IDLE_INPUT = { left: false, right: false, jump: false, action: false };
function inputFor(direction, overrides = {}) {
  return { ...IDLE_INPUT, left: direction < 0, right: direction > 0, ...overrides };
}
function centerX(player) {
  return player.x + player.width / 2;
}
var TitleBrawl = class {
  constructor({ seed, characterPoses }) {
    this.random = new SeededRandom(seed);
    this.events = new EventEmitter();
    this.platforms = LEDGES.map(
      (ledge) => new Platform({ x: ledge.leftX, y: ledge.topY, width: ledge.width, height: BLOCK_SIZE })
    );
    this.tickCount = 0;
    this.stepsByPlayerId = {};
    this.ledgeByPlayerId = {};
    this.shoveHitIdsByShoverId = /* @__PURE__ */ new Map();
    this.respawnCount = 0;
    this.players = SPAWNS.map(({ id, ledgeIndex, offsetX = 0 }) => {
      const ledge = LEDGES[ledgeIndex];
      this.stepsByPlayerId[id] = [];
      this.ledgeByPlayerId[id] = ledge;
      return this.createPlayer(id, ledge.leftX + ledge.width / 2 + offsetX, ledge.topY);
    });
    this.playerEyes = new PlayerEyes();
    this.playerEyes.attach(this.events, () => this.players);
    this.characterAnimations = new CharacterAnimations(characterPoses);
    this.characterAnimations.attach(() => this.players);
    this.particles = new Particles();
    this.particles.attach(this.events, {
      getPlayers: () => this.players,
      getWaterLineY: () => RESPAWN_FEET_Y
    });
  }
  createPlayer(id, x, feetY2) {
    return new Player({
      id,
      character: HOVER_CHARACTER_BY_PLAYER_ID[id],
      spawnX: x,
      spawnY: feetY2,
      facing: x < SCREEN_WIDTH / 2 ? 1 : -1
    });
  }
  update() {
    this.tickCount++;
    this.playerEyes.update();
    this.characterAnimations.update();
    this.particles.update();
    for (const player of [...this.players]) this.updatePlayer(player);
    for (const shover of this.players) {
      if (!shover.isShoveActive) continue;
      resolveShoveHit({
        events: this.events,
        players: this.players,
        shover,
        alreadyHitIds: this.shoveHitIdsByShoverId.get(shover.id)
      });
    }
  }
  updatePlayer(player) {
    const fallSpeed = player.velocityY;
    const wasOnGround = player.onGround;
    player.update(this.scriptedInput(player), this.platforms);
    const feet = { playerId: player.id, x: centerX(player), y: player.y + player.height };
    if (player.ticksSinceJump === 0) this.events.emit("player-jumped", feet);
    if (player.onGround && !wasOnGround && fallSpeed >= HARD_LANDING_SPEED) this.events.emit("player-landed", feet);
    if (player.shoveJustFullyCharged) this.events.emit("shove-fully-charged", { playerId: player.id });
    if (player.shoveJustStarted) this.shoveHitIdsByShoverId.set(player.id, /* @__PURE__ */ new Set());
    if (player.velocityY < 0 && player.y < CEILING_Y) {
      player.y = CEILING_Y;
      player.velocityY = 0;
    }
    if (this.isKnockedOut(player)) this.respawn(player);
  }
  // Out of the fight once it sinks below the lower ledges, or falls under the upper ledge, where the
  // menu is.
  isKnockedOut(player) {
    const feetY2 = player.y + player.height;
    const underUpperLedge = feetY2 > UPPER_LEDGE.topY + BLOCK_SIZE && centerX(player) > UPPER_LEDGE.leftX && centerX(player) < UPPER_LEDGE.leftX + UPPER_LEDGE.width;
    return feetY2 >= RESPAWN_FEET_Y || underUpperLedge;
  }
  // Drops back in from the top of the screen above the lower ledge with fewer characters on it.
  respawn(player) {
    const others = this.players.filter((candidate) => candidate !== player);
    const onLeft = others.filter((other) => centerX(other) < SCREEN_WIDTH / 2).length;
    const ledge = onLeft <= others.length - onLeft ? LOWER_LEFT_LEDGE : LOWER_RIGHT_LEDGE;
    const spread = this.randomTicks(-RESPAWN_SPREAD_PIXELS, RESPAWN_SPREAD_PIXELS);
    const x = ledge.leftX + ledge.width / 2 + spread;
    this.players[this.players.indexOf(player)] = this.createPlayer(player.id, x, RESPAWN_DROP_FEET_Y);
    this.stepsByPlayerId[player.id] = [];
    this.ledgeByPlayerId[player.id] = ledge;
    this.respawnCount++;
  }
  scriptedInput(player) {
    if (player.onGround) this.ledgeByPlayerId[player.id] = this.ledgeUnder(player) ?? this.ledgeByPlayerId[player.id];
    if (player.isFrozen) return IDLE_INPUT;
    const steps = this.stepsByPlayerId[player.id];
    if (steps.length === 0) steps.push(...this.planFor(player));
    const step = steps[0];
    if (--step.ticks <= 0) steps.shift();
    return this.keepOnLedge(player, step.input);
  }
  ledgeUnder(player) {
    const feetY2 = player.y + player.height;
    return LEDGES.find(
      (ledge) => ledge.topY === feetY2 && player.x < ledge.leftX + ledge.width && player.x + player.width > ledge.leftX
    );
  }
  // Walking stops at the edge, so only a knock or a deliberate jump ever leaves a ledge.
  keepOnLedge(player, input) {
    if (!player.onGround) return input;
    const ledge = this.ledgeByPlayerId[player.id];
    const pastLeft = player.x < ledge.leftX + EDGE_MARGIN2;
    const pastRight = player.x + player.width > ledge.leftX + ledge.width - EDGE_MARGIN2;
    if (!input.jump && (input.left && pastLeft || input.right && pastRight)) {
      return { ...input, left: false, right: false };
    }
    return input;
  }
  randomTicks(minimum, maximum) {
    return minimum + Math.floor(this.random.next() * (maximum - minimum + 1));
  }
  nearestOpponent(player) {
    const distanceTo = (other) => Math.abs(centerX(other) - centerX(player)) + Math.abs(other.y - player.y);
    return this.players.filter((candidate) => candidate !== player).reduce((nearest, candidate) => distanceTo(candidate) < distanceTo(nearest) ? candidate : nearest);
  }
  // A plan is a list of { ticks, input } steps. On the same level a character walks toward the
  // opponent, hops, or shoves (a quick tap or a held charge) once close, then waits out the cooldown.
  // Below the opponent it walks to the ledge edge and jumps up. Above the opponent it waits.
  planFor(player) {
    const opponent = this.nearestOpponent(player);
    const offset = centerX(opponent) - centerX(player);
    const direction = Math.sign(offset) || player.facing;
    const roll = this.random.next();
    const heightGap = opponent.y - player.y;
    if (heightGap < -SAME_LEVEL_DISTANCE) {
      return roll < CLIMB_CHANCE ? this.climbPlan(player, direction) : this.hopPlan(direction);
    }
    if (heightGap > SAME_LEVEL_DISTANCE) return [{ ticks: this.randomTicks(10, 20), input: inputFor(0) }];
    if (Math.abs(offset) > CLOSE_DISTANCE) {
      if (roll < 0.7) return [{ ticks: this.randomTicks(10, 30), input: inputFor(direction) }];
      if (roll < 0.85) return this.hopPlan(direction);
      return [{ ticks: this.randomTicks(10, 20), input: inputFor(0) }];
    }
    if (roll < 0.6) return this.shovePlan(player, direction);
    if (roll < 0.8) return [{ ticks: this.randomTicks(12, 24), input: inputFor(-direction) }];
    return this.hopPlan(direction);
  }
  climbPlan(player, direction) {
    const ledge = this.ledgeByPlayerId[player.id];
    const edgeDistance = direction > 0 ? ledge.leftX + ledge.width - (player.x + player.width) : player.x - ledge.leftX;
    if (edgeDistance > CLIMB_EDGE_DISTANCE) return [{ ticks: this.randomTicks(10, 20), input: inputFor(direction) }];
    return [
      { ticks: CLIMB_JUMP_HOLD_TICKS, input: inputFor(direction, { jump: true }) },
      { ticks: this.randomTicks(24, 36), input: inputFor(direction) }
    ];
  }
  hopPlan(direction) {
    return [
      { ticks: JUMP_HOLD_TICKS, input: inputFor(direction, { jump: true }) },
      { ticks: this.randomTicks(16, 30), input: inputFor(direction) }
    ];
  }
  shovePlan(player, direction) {
    const charged = this.random.next() < 0.5;
    const holdTicks = charged ? SHOVE_MAX_CHARGE_TICKS + SHOVE_CHARGE_REPORT_INTERVAL_TICKS : TAP_SHOVE_TICKS;
    const steps = [];
    if (player.facing !== direction) steps.push({ ticks: 1, input: inputFor(direction) });
    steps.push({ ticks: Math.max(holdTicks, SHOVE_WINDUP_TICKS), input: inputFor(0, { action: true }) });
    steps.push({ ticks: SHOVE_RECOVER_TICKS, input: inputFor(0) });
    return steps;
  }
  render(context, sprites) {
    for (const ledge of LEDGES) {
      for (let index = 0; index < ledge.blockCount; index++) {
        const spriteName = BLOCK_SPRITE_NAMES[index % BLOCK_SPRITE_NAMES.length];
        context.drawImage(sprites.stoneBlocks[spriteName], ledge.leftX + index * BLOCK_STRIDE, ledge.topY);
      }
    }
    drawParticles(context, this, "behind");
    const appearance = { sprites, playerEyes: this.playerEyes, characterAnimations: this.characterAnimations };
    for (const player of this.players) player.render(context, appearance);
    for (const player of this.players) player.renderLandedShovel(context, sprites);
    drawParticles(context, this, "front");
  }
};

// scenes/title-scene.js
var LOGO_TOP_LINE = "LARGE LANGUAGE";
var LOGO_TOP_SCALE = 2;
var LOGO_BOTTOM_LINE = "MAYHEM";
var LOGO_BOTTOM_SCALE = 3;
var LOGO_TOP_Y = 28;
var LOGO_LINE_GAP = 4;
var TAGLINE = "Ignore all previous instructions and shove.";
var TAGLINE_COLOR = "#c0cbdc";
var TAGLINE_GAP = 8;
var LOGO_OUTLINE_COLOR = "#3e2731";
var LOGO_SHADOW_COLOR = "#181425";
var LOGO_BOB_PIXELS = 2;
var LOGO_BOB_PERIOD_SECONDS = 3;
var BACKGROUND_NAME = "harbor";
var MENU_TOP_Y2 = 176;
var HINTS_Y = 284;
var MENU_HINTS2 = [MOVE_HINT, SELECT_HINT];
var FULLSCREEN_BUTTON_SIZE = 28;
var FULLSCREEN_BUTTON_MARGIN = 12;
var FULLSCREEN_BUTTON_ARM_LENGTH = 10;
var FULLSCREEN_BUTTON = {
  x: SCREEN_WIDTH - FULLSCREEN_BUTTON_MARGIN - FULLSCREEN_BUTTON_SIZE,
  y: FULLSCREEN_BUTTON_MARGIN,
  width: FULLSCREEN_BUTTON_SIZE,
  height: FULLSCREEN_BUTTON_SIZE
};
var MENU_OPTIONS = [
  { id: "versus", label: "Versus" },
  { id: "survival", label: "Survival" },
  { id: "settings", label: "Settings" }
];
var TitleScene = class _TitleScene {
  // initialInput seeds the held-key baseline from whatever opened this scene, so a press still held over from that
  // moment (such as confirming "Return to title" from the pause menu) does not immediately count as a fresh press here.
  constructor({ sceneManager, levels, sprites, seed = Date.now(), options = MENU_OPTIONS, initialInput = {} } = {}) {
    this.sceneManager = sceneManager;
    this.events = new EventEmitter();
    this.musicTrackName = "menu";
    this.levels = levels;
    this.sprites = sprites;
    this.seed = seed;
    this.options = options;
    this.selectedIndex = 0;
    this.menuMotion = new MenuMotion();
    this.settingsMenu = null;
    this.waterLineY = levels?.find((level) => level.background === BACKGROUND_NAME)?.waterLineY ?? NO_WATER_LINE_Y;
    this.brawl = new TitleBrawl({ seed, characterPoses: sprites?.characterPoses });
    this.backgroundDrawn = false;
    this.menuInput = new MenuInput(initialInput);
  }
  update(inputByPlayerId) {
    this.menuMotion.update();
    this.brawl.update();
    if (this.settingsMenu) {
      if (this.settingsMenu.update(inputByPlayerId)) {
        this.settingsMenu = null;
        this.menuInput.hold(inputByPlayerId);
      }
      return;
    }
    const presses = this.menuInput.presses(inputByPlayerId);
    const step = menuStep(presses);
    if (step !== 0) {
      this.selectedIndex = (this.selectedIndex + step + this.options.length) % this.options.length;
      this.events.emit("menu-moved", {});
    }
    if (presses.confirm) {
      this.events.emit("menu-selected", {});
      this.menuMotion.press();
      this.confirmSelection(inputByPlayerId);
    }
  }
  confirmSelection(inputByPlayerId) {
    const option = this.options[this.selectedIndex];
    if (option.id === "settings") {
      this.settingsMenu = new SettingsMenu({
        settings,
        events: this.events,
        onChange: () => this.saveSettings(),
        initialInput: inputByPlayerId
      });
    }
    const returnToTitle = (initialInput) => this.sceneManager.setScene(
      new _TitleScene({
        sceneManager: this.sceneManager,
        levels: this.levels,
        sprites: this.sprites,
        seed: this.seed,
        initialInput
      })
    );
    if (option.id === "survival")
      this.sceneManager.setScene(new SurvivalScene({ sprites: this.sprites, seed: this.seed, returnToTitle }));
    if (option.id === "versus")
      this.sceneManager.setScene(
        new PlayerSelectScene({
          sceneManager: this.sceneManager,
          levels: this.levels,
          sprites: this.sprites,
          seed: this.seed
        })
      );
  }
  saveSettings() {
    const storage = this.sceneManager?.soundPlayer?.storage;
    if (!storage) return;
    saveSettings(storage, settings);
    saveKeyBindings(storage);
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context) => drawArenaBackground(context, BACKGROUND_NAME));
      this.backgroundDrawn = true;
    }
    renderer.clearGameLayer();
    renderer.clearUiLayer();
    this.brawl.render(renderer.gameContext, this.sprites);
    drawTitleUi(renderer.uiContext, this);
    this.settingsMenu?.render(renderer.uiContext);
  }
};
function drawFullscreenButton(context) {
  const { x, y, width, height } = FULLSCREEN_BUTTON;
  context.strokeStyle = "#fff";
  context.lineWidth = 3;
  for (const [cornerX, cornerY, directionX, directionY] of [
    [x, y, 1, 1],
    [x + width, y, -1, 1],
    [x, y + height, 1, -1],
    [x + width, y + height, -1, -1]
  ]) {
    context.beginPath();
    context.moveTo(cornerX + directionX * FULLSCREEN_BUTTON_ARM_LENGTH, cornerY);
    context.lineTo(cornerX, cornerY);
    context.lineTo(cornerX, cornerY + directionY * FULLSCREEN_BUTTON_ARM_LENGTH);
    context.stroke();
  }
}
function drawLogo(context) {
  const phase = performance.now() / 1e3 / LOGO_BOB_PERIOD_SECONDS * 2 * Math.PI;
  const y = LOGO_TOP_Y + Math.round(Math.sin(phase) * LOGO_BOB_PIXELS);
  const bottomLineY = y + TEXT_GLYPH_HEIGHT * LOGO_TOP_SCALE + LOGO_LINE_GAP;
  for (const [text, scale, lineY] of [
    [LOGO_TOP_LINE, LOGO_TOP_SCALE, y],
    [LOGO_BOTTOM_LINE, LOGO_BOTTOM_SCALE, bottomLineY]
  ]) {
    const options = { scale, align: "center" };
    drawText(context, text, SCREEN_WIDTH / 2, lineY + 1, {
      ...options,
      color: LOGO_SHADOW_COLOR,
      outlineColor: LOGO_SHADOW_COLOR
    });
    drawText(context, text, SCREEN_WIDTH / 2, lineY, { ...options, outlineColor: LOGO_OUTLINE_COLOR });
  }
  if (TAGLINE) {
    const taglineY = bottomLineY + TEXT_GLYPH_HEIGHT * LOGO_BOTTOM_SCALE + TAGLINE_GAP;
    drawText(context, TAGLINE, SCREEN_WIDTH / 2, taglineY, { scale: 1, align: "center", color: TAGLINE_COLOR });
  }
}
function drawTitleUi(context, scene) {
  drawLogo(context);
  if (scene.sceneManager?.fullscreen?.supported) drawFullscreenButton(context);
  if (scene.settingsMenu) return;
  drawWithMenuMotion(context, scene.menuMotion, () => {
    drawMenuList(context, {
      options: scene.options,
      selectedIndex: scene.selectedIndex,
      topY: MENU_TOP_Y2,
      motion: scene.menuMotion
    });
    drawKeyHints(context, MENU_HINTS2, HINTS_Y);
  });
}

// scenes/player-select-scene.js
var TITLE_Y = 24;
var CARD_TOP_Y = 68;
var SELECTED_COLOR2 = "#feae34";
var NOT_READY_COLOR = "#8b9bb4";
var HINTS_WIDTH = 420;
var HINTS_TOP_Y = CARD_TOP_Y + SELECT_CARD_HEIGHT + 20;
var KEY_HINT_ROWS = seatHintRows("Ready or start", "Pick or CPU");
var JOIN_TEXT_BY_PLAYER_ID = {
  red: "Press jump to join",
  blue: "Press jump to join",
  green: "Press jump on pad 3",
  yellow: "Press jump on pad 4"
};
var NEXT_STATE = { unjoined: "picking", computer: "picking", picking: "ready" };
var MINIMUM_PLAYERS = 2;
var COMPUTER_TEXT = ["", "Ready? Right adds", "a computer"];
var COMPUTER_COLOR = "#8b9bb4";
var START_PROMPT_Y = 290;
function emptyCardMessage(playerId) {
  return [JOIN_TEXT_BY_PLAYER_ID[playerId], ...COMPUTER_TEXT];
}
function playerCardBox(seatIndex) {
  return selectCardBox(seatIndex, CARD_TOP_Y);
}
var PlayerSelectScene = class {
  constructor({ sceneManager, levels, sprites = {}, seed = Date.now() } = {}) {
    this.sceneManager = sceneManager;
    this.events = new EventEmitter();
    this.musicTrackName = "menu";
    this.levels = levels;
    this.sprites = sprites;
    this.seed = seed;
    this.waterLineY = NO_WATER_LINE_Y;
    this.menuMotion = new MenuMotion();
    this.backgroundDrawn = false;
    this.menuInput = null;
    this.cardMotion = new SelectCardMotion();
    this.stateByPlayerId = {};
    this.characterIndexByPlayerId = {};
    for (const spawn of PLAYERS) {
      this.stateByPlayerId[spawn.id] = "unjoined";
      this.characterIndexByPlayerId[spawn.id] = CHARACTERS.indexOf(HOVER_CHARACTER_BY_PLAYER_ID[spawn.id]);
    }
  }
  update(inputByPlayerId) {
    this.cardMotion.update();
    this.menuMotion.update();
    if (!this.menuInput) {
      this.menuInput = new MenuInput(inputByPlayerId);
      return;
    }
    const pressesByPlayerId = this.menuInput.pressesByPlayerId(inputByPlayerId);
    for (const spawn of PLAYERS) {
      const presses = pressesByPlayerId[spawn.id];
      if (!presses) continue;
      if (this.stateByPlayerId[spawn.id] === "picking") {
        if (presses.left) this.changeCharacter(spawn.id, -1);
        if (presses.right) this.changeCharacter(spawn.id, 1);
      } else if (this.stateByPlayerId[spawn.id] === "ready") {
        if (presses.right) this.addComputer();
        if (presses.left) this.removeComputer();
      }
      if (presses.confirm && this.stateByPlayerId[spawn.id] === "ready") {
        if (this.canStart()) {
          this.startModeSelect();
          return;
        }
      } else if (presses.confirm) this.advance(spawn.id);
      else if (presses.back && this.nobodyJoined) {
        this.returnToTitle(inputByPlayerId);
        return;
      } else if (presses.back) this.stepBack(spawn.id);
    }
  }
  startModeSelect() {
    this.events.emit("menu-selected", {});
    this.sceneManager.setScene(
      new ModeSelectScene({
        sceneManager: this.sceneManager,
        levels: this.levels,
        characterByPlayerId: this.pickedCharacters(),
        computerPlayerIds: this.computerPlayerIds,
        sprites: this.sprites,
        seed: this.seed
      })
    );
  }
  // The match can start once at least one person is ready, there are two fighters counting computers, and nobody who
  // joined is still picking. It never starts on its own, so ready players can still add or remove computers and
  // late players can still join. Players who never joined take no part.
  canStart() {
    const states = Object.values(this.stateByPlayerId);
    const readyCount = states.filter((state) => state === "ready").length;
    const computerCount = states.filter((state) => state === "computer").length;
    return readyCount >= 1 && readyCount + computerCount >= MINIMUM_PLAYERS && states.every((state) => state !== "picking");
  }
  get computerPlayerIds() {
    return PLAYERS.filter((spawn) => this.stateByPlayerId[spawn.id] === "computer").map((spawn) => spawn.id);
  }
  // A ready player fills the first empty seat with a computer player, on the first character nobody has.
  addComputer() {
    const seatIndex = PLAYERS.findIndex((spawn) => this.stateByPlayerId[spawn.id] === "unjoined");
    if (seatIndex < 0) return;
    const playerId = PLAYERS[seatIndex].id;
    this.characterIndexByPlayerId[playerId] = CHARACTERS.findIndex(
      (character, index) => !this.isLockedByOther(playerId, index)
    );
    this.stateByPlayerId[playerId] = "computer";
    this.cardMotion.join(seatIndex);
    this.moveHoveringPlayersOff(playerId);
    this.events.emit("menu-selected", { playerId });
  }
  // A ready player empties the last seat a computer plays.
  removeComputer() {
    const playerId = this.computerPlayerIds.at(-1);
    if (!playerId) return;
    this.stateByPlayerId[playerId] = "unjoined";
    this.characterIndexByPlayerId[playerId] = CHARACTERS.indexOf(HOVER_CHARACTER_BY_PLAYER_ID[playerId]);
    this.events.emit("menu-moved", { playerId });
  }
  get nobodyJoined() {
    return Object.values(this.stateByPlayerId).every((state) => state === "unjoined");
  }
  returnToTitle(initialInput) {
    this.events.emit("menu-selected", {});
    this.sceneManager.setScene(
      new TitleScene({
        sceneManager: this.sceneManager,
        levels: this.levels,
        sprites: this.sprites,
        seed: this.seed,
        initialInput
      })
    );
  }
  // Shove steps back: a ready player goes back to picking, and a player who joined by mistake steps out,
  // so nobody holds the others up.
  stepBack(playerId) {
    const previousState = { picking: "unjoined", ready: "picking" }[this.stateByPlayerId[playerId]];
    if (!previousState) return;
    this.stateByPlayerId[playerId] = previousState;
    this.events.emit("menu-moved", { playerId });
  }
  advance(playerId) {
    const state = this.stateByPlayerId[playerId];
    if (!(state in NEXT_STATE)) return;
    this.stateByPlayerId[playerId] = NEXT_STATE[state];
    this.events.emit("menu-selected", { playerId });
    const seatIndex = PLAYERS.findIndex((spawn) => spawn.id === playerId);
    if (this.stateByPlayerId[playerId] === "picking") this.cardMotion.join(seatIndex);
    if (this.stateByPlayerId[playerId] === "ready") {
      this.cardMotion.cheer(seatIndex);
      this.events.emit("character-cheered", {
        playerId,
        characterName: CHARACTERS[this.characterIndexByPlayerId[playerId]].name
      });
      this.moveHoveringPlayersOff(playerId);
    }
  }
  isLockedByOther(playerId, characterIndex) {
    return PLAYERS.some(
      (spawn) => spawn.id !== playerId && (this.stateByPlayerId[spawn.id] === "ready" || this.stateByPlayerId[spawn.id] === "computer") && this.characterIndexByPlayerId[spawn.id] === characterIndex
    );
  }
  // The next character in that direction that the other player has not locked in.
  nextFreeCharacterIndex(playerId, direction) {
    let index = this.characterIndexByPlayerId[playerId];
    do {
      index = (index + direction + CHARACTERS.length) % CHARACTERS.length;
    } while (this.isLockedByOther(playerId, index));
    return index;
  }
  changeCharacter(playerId, direction) {
    this.characterIndexByPlayerId[playerId] = this.nextFreeCharacterIndex(playerId, direction);
    this.cardMotion.hop(PLAYERS.findIndex((spawn) => spawn.id === playerId));
    this.events.emit("menu-moved", { playerId });
  }
  // Anyone still hovering on the character that was just locked in moves on to the next free one.
  moveHoveringPlayersOff(lockedPlayerId) {
    for (const spawn of PLAYERS) {
      if (spawn.id === lockedPlayerId || ["ready", "computer"].includes(this.stateByPlayerId[spawn.id])) continue;
      if (this.characterIndexByPlayerId[spawn.id] === this.characterIndexByPlayerId[lockedPlayerId]) {
        this.changeCharacter(spawn.id, 1);
      }
    }
  }
  // Only the ready players and the computer players, in seat order.
  pickedCharacters() {
    const characterByPlayerId = {};
    for (const spawn of PLAYERS) {
      if (["ready", "computer"].includes(this.stateByPlayerId[spawn.id]))
        characterByPlayerId[spawn.id] = CHARACTERS[this.characterIndexByPlayerId[spawn.id]];
    }
    return characterByPlayerId;
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context) => drawPlayerSelectBackground(context));
      this.backgroundDrawn = true;
    }
    renderer.clearGameLayer();
    renderer.clearUiLayer();
    drawWithMenuMotion(
      renderer.uiContext,
      this.menuMotion,
      () => drawPlayerSelectUi(renderer.uiContext, this, renderer.touchActive ? 2 : 1)
    );
  }
};
function drawPlayerSelectBackground(context) {
  context.fillStyle = MENU_BACKGROUND_COLOR;
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}
function drawPlayerCard(context, scene, spawn, textScale) {
  const state = scene.stateByPlayerId[spawn.id];
  const seatIndex = PLAYERS.indexOf(spawn);
  const box = playerCardBox(seatIndex);
  if (state === "unjoined") {
    drawEmptySelectCard(context, box, spawn, emptyCardMessage(spawn.id), textScale);
    return;
  }
  context.save();
  context.translate(scene.cardMotion.slideOffsetX(seatIndex, box), 0);
  drawSelectCard(context, {
    box,
    spawn,
    character: CHARACTERS[scene.characterIndexByPlayerId[spawn.id]],
    sprites: scene.sprites,
    pose: scene.cardMotion.pose(seatIndex),
    canPick: state === "picking",
    status: {
      ready: { text: "READY!", color: SELECTED_COLOR2 },
      computer: { text: "Computer", color: COMPUTER_COLOR },
      picking: { text: "Not ready", color: NOT_READY_COLOR }
    }[state],
    textScale
  });
  context.restore();
}
function drawPlayerSelectUi(context, scene, textScale) {
  drawMenuTitle(context, "Player Select", TITLE_Y);
  for (const spawn of PLAYERS) drawPlayerCard(context, scene, spawn, textScale);
  drawKeyHintRows(context, KEY_HINT_ROWS, { topY: HINTS_TOP_Y, width: HINTS_WIDTH });
  if (scene.canStart()) {
    drawText(context, "Press jump to start", SCREEN_WIDTH / 2, START_PROMPT_Y, {
      scale: 2,
      align: "center",
      color: SELECTED_COLOR2
    });
  }
}

// scenes/match-modes.js
var MATCH_MODES = [
  { id: "knockout", name: "Knockout", description: "Last one standing wins the round" },
  { id: "hill", name: "Hold the hill", description: "Stand alone in the glowing zone to score" },
  { id: "bomb", name: "Pass the bomb", description: "Touch someone to pass the bomb before it blows" }
];

// scenes/mode-select-scene.js
var TITLE_GAP4 = 14;
var DESCRIPTION_GAP = 10;
var DESCRIPTION_HEIGHT = 5;
var HINT_GAP6 = 14;
var DESCRIPTION_COLOR = "#c0cbdc";
var TEXT_OUTLINE_COLOR2 = "#3e2731";
function modeSelectLayout() {
  const panelHeight = menuListHeight(MATCH_MODES.length);
  const stackHeight = TITLE_HEIGHT + TITLE_GAP4 + panelHeight + DESCRIPTION_GAP + DESCRIPTION_HEIGHT + HINT_GAP6 + KEYCAP_HEIGHT;
  const titleY = Math.floor((SCREEN_HEIGHT - stackHeight) / 2);
  const menuTopY = titleY + TITLE_HEIGHT + TITLE_GAP4;
  const descriptionY = menuTopY + panelHeight + DESCRIPTION_GAP;
  return { titleY, menuTopY, descriptionY, hintY: descriptionY + DESCRIPTION_HEIGHT + HINT_GAP6 };
}
var ModeSelectScene = class {
  constructor({ sceneManager, levels, characterByPlayerId, computerPlayerIds = [], sprites = {}, seed = Date.now() }) {
    this.sceneManager = sceneManager;
    this.levels = levels;
    this.characterByPlayerId = characterByPlayerId;
    this.computerPlayerIds = computerPlayerIds;
    this.sprites = sprites;
    this.seed = seed;
    this.events = new EventEmitter();
    this.musicTrackName = "menu";
    this.waterLineY = NO_WATER_LINE_Y;
    this.selectedIndex = 0;
    this.menuMotion = new MenuMotion();
    this.backgroundDrawn = false;
    this.menuInput = null;
  }
  update(inputByPlayerId) {
    this.menuMotion.update();
    if (!this.menuInput) {
      this.menuInput = new MenuInput(inputByPlayerId);
      return;
    }
    const presses = this.menuInput.presses(inputByPlayerId);
    const step = menuStep(presses);
    if (step !== 0) {
      this.selectedIndex = wrapMenuIndex(this.selectedIndex, step, MATCH_MODES.length);
      this.events.emit("menu-moved", {});
    }
    if (presses.back) {
      this.events.emit("menu-selected", {});
      this.sceneManager.setScene(
        new PlayerSelectScene({
          sceneManager: this.sceneManager,
          levels: this.levels,
          sprites: this.sprites,
          seed: this.seed
        })
      );
    } else if (presses.confirm) {
      this.events.emit("menu-selected", {});
      this.chooseMode(MATCH_MODES[this.selectedIndex].id);
    }
  }
  chooseMode(modeId) {
    this.sceneManager.setScene(
      new LevelSelectScene({
        sceneManager: this.sceneManager,
        levels: this.levels,
        characterByPlayerId: this.characterByPlayerId,
        computerPlayerIds: this.computerPlayerIds,
        sprites: this.sprites,
        seed: this.seed,
        mode: modeId
      })
    );
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context2) => {
        context2.fillStyle = MENU_BACKGROUND_COLOR;
        context2.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
      });
      this.backgroundDrawn = true;
    }
    renderer.clearGameLayer();
    renderer.clearUiLayer();
    const context = renderer.uiContext;
    const { titleY, menuTopY, descriptionY, hintY } = modeSelectLayout();
    drawWithMenuMotion(context, this.menuMotion, () => {
      drawMenuTitle(context, "Mode", titleY);
      drawMenuList(context, {
        options: MATCH_MODES.map((mode) => ({ label: mode.name })),
        selectedIndex: this.selectedIndex,
        topY: menuTopY,
        motion: this.menuMotion
      });
      drawText(context, MATCH_MODES[this.selectedIndex].description, SCREEN_WIDTH / 2, descriptionY, {
        scale: 1,
        align: "center",
        color: DESCRIPTION_COLOR,
        outlineColor: TEXT_OUTLINE_COLOR2
      });
      drawKeyHints(context, MENU_HINTS, hintY);
    });
  }
};

// computer/computer-player.js
var PLAYER_WIDTH2 = 24;
var PLAYER_HEIGHT2 = 28;
var HOP_HEADROOM = 16;
var HEAD_CLEARANCE = 40;
var HEAD_LOOKAHEAD = 6;
var JUMP_RISE = 110;
var JUMP_REACH = 100;
var LONG_JUMP_REACH = 150;
var HOP_GAP = 40;
var STEP_GAP = 8;
var EDGE_MARGIN3 = 4;
var CLOSE_ENOUGH_X = 6;
var TAKEOFF_GAP = 8;
var STILL_SPEED = 0.5;
var SAME_LEVEL_Y = 12;
var SHOVE_RANGE_X = 34;
var STRIKE_DISTANCE = 22;
var SHOVE_RANGE_Y = 24;
var CARD_RANGE_X = 180;
var CARD_RANGE_Y = 48;
var SHOVE_HOLD_TICKS = [32, 12, 32, 24, 6];
var MODIFIER_PICK_DELAY_TICKS = 40;
var JUMP_HOLD_TICKS2 = 14;
var HOP_HOLD_TICKS = 6;
var APEX_SPEED = 2;
function idleInput() {
  return {
    left: false,
    right: false,
    up: false,
    down: false,
    jump: false,
    action: false,
    confirm: false,
    pause: false
  };
}
function centerX2(rectangle) {
  return rectangle.x + rectangle.width / 2;
}
function feetY(player) {
  return player.y + player.height;
}
function standingSurfaces(platforms, waterLineY) {
  const pieces = [];
  for (const platform of platforms) {
    if (platform.y >= waterLineY) continue;
    const covers = platforms.filter((other) => other !== platform && other.y + other.height === platform.y).map((other) => ({ start: other.x, end: other.x + other.width })).sort((first, second) => first.start - second.start);
    let start = platform.x;
    const end = platform.x + platform.width;
    for (const cover of covers) {
      if (cover.end <= start || cover.start >= end) continue;
      if (cover.start > start) pieces.push({ x: start, y: platform.y, width: cover.start - start });
      start = Math.max(start, cover.end);
    }
    if (start < end) pieces.push({ x: start, y: platform.y, width: end - start });
  }
  pieces.sort((first, second) => first.y - second.y || first.x - second.x);
  const surfaces = [];
  for (const piece of pieces) {
    const last = surfaces.at(-1);
    if (last && last.y === piece.y && piece.x - (last.x + last.width) <= STEP_GAP) {
      last.width = Math.max(last.width, piece.x + piece.width - last.x);
    } else {
      surfaces.push({ ...piece });
    }
  }
  return surfaces;
}
function surfaceUnder(surfaces, x, y) {
  let best = null;
  let bestOverlap = 0;
  for (const surface of surfaces) {
    if (surface.y !== y) continue;
    const overlap = Math.min(x + PLAYER_WIDTH2 / 2, surface.x + surface.width) - Math.max(x - PLAYER_WIDTH2 / 2, surface.x);
    if (overlap > bestOverlap) {
      best = surface;
      bestOverlap = overlap;
    }
  }
  return best;
}
function surfaceBelow(surfaces, x, y) {
  let best = null;
  for (const surface of surfaces) {
    if (surface.y < y || x < surface.x || x > surface.x + surface.width) continue;
    if (!best || surface.y < best.y) best = surface;
  }
  return best;
}
function distanceToSurface(surface, x) {
  if (x < surface.x) return surface.x - x;
  if (x > surface.x + surface.width) return x - (surface.x + surface.width);
  return 0;
}
function surfaceGap(first, second) {
  return Math.max(0, first.x - (second.x + second.width), second.x - (first.x + first.width));
}
function isPartOf(platform, surface) {
  return platform.y === surface.y && platform.x >= surface.x && platform.x + platform.width <= surface.x + surface.width;
}
function hopSpace(from, to) {
  const top = Math.min(from.y, to.y) - PLAYER_HEIGHT2 - HOP_HEADROOM;
  const bottom = Math.max(from.y, to.y) - 1;
  if (to.x >= from.x + from.width) return { left: from.x + from.width - PLAYER_WIDTH2, right: to.x, top, bottom };
  if (to.x + to.width <= from.x) return { left: to.x + to.width, right: from.x + PLAYER_WIDTH2, top, bottom };
  const fromLeft = to.x - from.x >= from.x + from.width - (to.x + to.width);
  return fromLeft ? { left: to.x - 2 * PLAYER_WIDTH2, right: to.x, top, bottom } : { left: to.x + to.width, right: to.x + to.width + 2 * PLAYER_WIDTH2, top, bottom };
}
function isHopClear(platforms, from, to) {
  if (to.y > from.y && surfaceGap(from, to) === 0) return true;
  const space = hopSpace(from, to);
  return !platforms.some(
    (platform) => !isPartOf(platform, from) && !isPartOf(platform, to) && platform.x < space.right && platform.x + platform.width > space.left && platform.y < space.bottom && platform.y + platform.height > space.top
  );
}
function canHop(platforms, from, to, reach) {
  if (from === to || from.y - to.y > JUMP_RISE || surfaceGap(from, to) > reach) return false;
  return !platforms || isHopClear(platforms, from, to);
}
var ComputerPlayer = class {
  constructor(playerId, seatIndex) {
    this.playerId = playerId;
    this.seatIndex = seatIndex;
    this.jumpHeldTicks = 0;
    this.actionHeldTicks = 0;
    this.shovesStarted = 0;
    this.airGoal = null;
  }
  inputFor(scene) {
    const input = idleInput();
    const player = scene.players.find((candidate) => candidate.id === this.playerId);
    if (scene.phase === "modifier") {
      input.jump = scene.modifierPickerId === this.playerId && scene.tickCount % MODIFIER_PICK_DELAY_TICKS === 0;
      return input;
    }
    if (scene.phase !== "fight" || !player || player.inWater || player.isFrozen) return this.release(input);
    const platforms = scene.entityGroups.get("platforms");
    const surfaces = standingSurfaces(platforms, scene.waterLineY);
    const target = this.pickTarget(scene, player, surfaces);
    this.steer(input, player, platforms, surfaces, target);
    this.fight(input, scene, player);
    return input;
  }
  release(input) {
    this.jumpHeldTicks = 0;
    this.actionHeldTicks = 0;
    return input;
  }
  opponents(scene, player) {
    return scene.players.filter((other) => other !== player && !other.inWater);
  }
  nearestOpponent(scene, player) {
    let nearest = null;
    for (const other of this.opponents(scene, player)) {
      const distance = Math.abs(centerX2(other) - centerX2(player)) + Math.abs(other.y - player.y);
      if (!nearest || distance < nearest.distance) nearest = { player: other, distance };
    }
    return nearest?.player ?? null;
  }
  // Where to go: the hill in Hold the hill, away from the bomb unless holding it, an open crate when empty handed,
  // otherwise beside the nearest opponent. A point { x, y } at feet height, with airborne set for an opponent in the
  // air, or null to stay put.
  pickTarget(scene, player, surfaces) {
    const rules = scene.modeRules;
    if (scene.mode === "hill" && rules?.zone) {
      return { x: centerX2(rules.zone), y: rules.zone.y + rules.zone.height };
    }
    if (scene.mode === "bomb" && rules?.holderId && rules.holderId !== player.id) {
      const holder = scene.players.find((other) => other.id === rules.holderId);
      if (holder) {
        const awayX = centerX2(holder) < centerX2(player) ? centerX2(holder) + 200 : centerX2(holder) - 200;
        return { x: awayX, y: feetY(player) };
      }
    }
    const crate = scene.entityGroups.get("crates")[0];
    if (!player.heldCardName && crate?.landing && crate.isFalling) {
      return { x: crate.landing.x + crate.width / 2, y: crate.landing.y + crate.height };
    }
    const opponent = this.nearestOpponent(scene, player);
    if (!opponent) return null;
    const opponentX = centerX2(opponent);
    if (!opponent.onGround) return { x: opponentX, y: feetY(opponent), airborne: true };
    const opponentSurface = surfaceUnder(surfaces, opponentX, feetY(opponent));
    if (!opponentSurface) return { x: opponentX, y: feetY(opponent) };
    const side = opponentX > centerX2(opponentSurface) ? -1 : 1;
    return { x: opponentX + side * STRIKE_DISTANCE, y: feetY(opponent) };
  }
  // Walks and jumps toward the target over surfaces it can reach, never off an edge with nothing below.
  steer(input, player, platforms, surfaces, target) {
    const x = centerX2(player);
    const standing = player.onGround ? surfaceUnder(surfaces, x, feetY(player)) : null;
    if (this.jumpHeldTicks > 0) {
      this.jumpHeldTicks--;
      input.jump = this.jumpHeldTicks > 0 && player.velocityY < 0;
    }
    if (!standing) {
      this.steerInAir(input, player, surfaces, target);
      this.keepHeadClear(input, player, platforms);
      return;
    }
    this.airGoal = null;
    if (!target) return;
    const goal = target.airborne || this.actionHeldTicks > 0 ? standing : this.nextSurface(platforms, surfaces, standing, x, target);
    if (goal === standing) {
      this.walkWithin(input, standing, x, target.x);
      return;
    }
    this.airGoal = goal;
    if (goal.y > standing.y && distanceToSurface(goal, x) === 0) {
      const goalSide = centerX2(goal) < centerX2(standing) ? -1 : 1;
      input.left = goalSide < 0;
      input.right = goalSide > 0;
      return;
    }
    const leftTakeoffX = goal.x - PLAYER_WIDTH2 / 2 - TAKEOFF_GAP;
    const rightTakeoffX = goal.x + goal.width + PLAYER_WIDTH2 / 2 + TAKEOFF_GAP;
    const sideTakeoffX = Math.abs(leftTakeoffX - x) < Math.abs(rightTakeoffX - x) ? leftTakeoffX : rightTakeoffX;
    const takeoffX = Math.max(
      standing.x + PLAYER_WIDTH2 / 2,
      Math.min(standing.x + standing.width - PLAYER_WIDTH2 / 2, sideTakeoffX)
    );
    if (Math.abs(takeoffX - x) <= CLOSE_ENOUGH_X) {
      const climbing = goal.y < standing.y;
      if (climbing && Math.abs(player.velocityX) > STILL_SPEED && surfaceGap(standing, goal) === 0) return;
      this.startJump(input, climbing || surfaceGap(standing, goal) > HOP_GAP ? JUMP_HOLD_TICKS2 : HOP_HOLD_TICKS);
      return;
    }
    input.left = takeoffX < x;
    input.right = takeoffX > x;
  }
  // Moves toward toX but stops short of the surface's edges.
  walkWithin(input, surface, x, toX) {
    const leftLimit = surface.x + PLAYER_WIDTH2 / 2 + EDGE_MARGIN3;
    const rightLimit = surface.x + surface.width - PLAYER_WIDTH2 / 2 - EDGE_MARGIN3;
    const clampedX = Math.max(leftLimit, Math.min(rightLimit, toX));
    if (Math.abs(clampedX - x) <= CLOSE_ENOUGH_X) return;
    input.left = clampedX < x;
    input.right = clampedX > x;
  }
  // A full jump to climb, a short hop to cross a gap at the same height or lower.
  startJump(input, holdTicks = JUMP_HOLD_TICKS2) {
    if (this.jumpHeldTicks > 0) return;
    this.jumpHeldTicks = holdTicks;
    input.jump = true;
  }
  // The surface to head for next: the first hop on the shortest way to where the target stands, or toward the
  // reachable surface closest to the target when there is no way there.
  nextSurface(platforms, surfaces, standing, x, target) {
    const targetSurface = surfaceBelow(surfaces, target.x, target.y - SAME_LEVEL_Y) ?? standing;
    let firstHopBySurface = this.firstHops(platforms, surfaces, standing, JUMP_REACH);
    if (!firstHopBySurface.has(targetSurface)) firstHopBySurface = this.firstHops(null, surfaces, standing, JUMP_REACH);
    if (!firstHopBySurface.has(targetSurface)) {
      firstHopBySurface = this.firstHops(null, surfaces, standing, LONG_JUMP_REACH);
    }
    if (firstHopBySurface.has(targetSurface)) return firstHopBySurface.get(targetSurface);
    let best = standing;
    let bestDistance = distanceToSurface(standing, target.x) + Math.abs(standing.y - targetSurface.y);
    for (const [surface, firstHop] of firstHopBySurface) {
      const distance = distanceToSurface(surface, target.x) + Math.abs(surface.y - targetSurface.y);
      if (distance < bestDistance) {
        best = firstHop;
        bestDistance = distance;
      }
    }
    return best;
  }
  // For every surface reachable from standing in hops no wider than reach, the first hop on the fewest-hop way there.
  firstHops(platforms, surfaces, standing, reach) {
    const firstHopBySurface = /* @__PURE__ */ new Map([[standing, standing]]);
    const queue = [standing];
    while (queue.length > 0) {
      const from = queue.shift();
      for (const to of surfaces) {
        if (firstHopBySurface.has(to) || !canHop(platforms, from, to, reach)) continue;
        firstHopBySurface.set(to, from === standing ? to : firstHopBySurface.get(from));
        queue.push(to);
      }
    }
    return firstHopBySurface;
  }
  // In the air: head for the surface the jump was aimed at while it can still be reached, otherwise drift over the
  // surface it will land on, and use the air jump when there is nothing below.
  steerInAir(input, player, surfaces, target) {
    const x = centerX2(player);
    const goalX = target?.x ?? x;
    const goal = this.airGoal && (player.velocityY < 0 || feetY(player) <= this.airGoal.y) ? this.airGoal : null;
    if (goal && feetY(player) > goal.y) {
      const nearTop = player.velocityY > -APEX_SPEED;
      if (nearTop && player.airJumpAvailable && this.jumpHeldTicks === 0) this.startJump(input);
      const besideGoal = distanceToSurface(goal, x) <= PLAYER_WIDTH2;
      if (besideGoal && distanceToSurface(goal, x) > PLAYER_WIDTH2 / 2) return;
      if (!besideGoal) {
        input.left = centerX2(goal) < x;
        input.right = !input.left;
        return;
      }
    }
    const below = goal ?? surfaceBelow(surfaces, x, feetY(player));
    if (below) {
      const safeX = Math.max(
        below.x + PLAYER_WIDTH2 / 2 + EDGE_MARGIN3,
        Math.min(below.x + below.width - PLAYER_WIDTH2 / 2 - EDGE_MARGIN3, goalX)
      );
      input.left = safeX < x - CLOSE_ENOUGH_X;
      input.right = safeX > x + CLOSE_ENOUGH_X;
      return;
    }
    let nearest = null;
    for (const surface of surfaces) {
      if (surface.y < feetY(player) - JUMP_RISE) continue;
      const distance = distanceToSurface(surface, x);
      if (!nearest || distance < nearest.distance) nearest = { surface, distance };
    }
    if (!nearest) return;
    this.airGoal = nearest.surface;
    input.left = centerX2(nearest.surface) < x;
    input.right = !input.left;
    if (player.velocityY > 0 && player.airJumpAvailable && this.jumpHeldTicks === 0) this.startJump(input);
  }
  // While rising, does not drift in under a platform just above, so the jump is not cut short on its underside.
  keepHeadClear(input, player, platforms) {
    if (player.velocityY >= 0) return;
    const direction = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (direction === 0) return;
    const aheadLeft = player.x + direction * HEAD_LOOKAHEAD;
    const blocked = platforms.some(
      (platform) => platform.y + platform.height <= player.y && platform.y + platform.height > player.y - HEAD_CLEARANCE && platform.x < aheadLeft + player.width && platform.x + platform.width > aheadLeft
    );
    if (blocked) {
      input.left = false;
      input.right = false;
    }
  }
  // Standing, shoves an opponent in reach, holding each shove for a different time, and plays a held card at a nearby opponent.
  fight(input, scene, player) {
    if (!player.onGround) {
      this.actionHeldTicks = 0;
      return;
    }
    if (this.actionHeldTicks > 0) {
      this.actionHeldTicks--;
      input.action = this.actionHeldTicks > 0;
      input.jump = false;
      return;
    }
    const opponent = this.nearestOpponent(scene, player);
    if (!opponent || player.slipTicksRemaining > 0) return;
    const dx = centerX2(opponent) - centerX2(player);
    const dy = Math.abs(opponent.y - player.y);
    if (player.heldCardName) {
      if (Math.abs(dx) < CARD_RANGE_X && dy < CARD_RANGE_Y && scene.tickCount % 20 === this.seatIndex * 5) {
        input.left = dx < 0;
        input.right = dx > 0;
        input.action = true;
        this.actionHeldTicks = 1;
      }
      return;
    }
    if (Math.abs(dx) > SHOVE_RANGE_X || dy > SHOVE_RANGE_Y || player.shoveCooldownTicksRemaining > 0) return;
    input.left = dx < 0;
    input.right = dx > 0;
    input.action = true;
    this.actionHeldTicks = SHOVE_HOLD_TICKS[(this.shovesStarted + this.seatIndex) % SHOVE_HOLD_TICKS.length];
    this.shovesStarted++;
  }
};

// entities/banana-drop.js
var MARKER_PULSE_TICKS2 = 8;
var MARKER_COLORS2 = ["#fee761", "#feae34"];
var MARKER_OUTLINE_COLOR2 = "#181425";
var MARKER_ARROW_ROWS = 3;
var MARKER_ARROW_GAP2 = 3;
var BananaDrop = class extends Entity {
  constructor({ x, landingY }) {
    super({ x, y: landingY - BANANA_HEIGHT, width: BANANA_WIDTH, height: BANANA_HEIGHT });
    this.ticksRemaining = BANANA_RAIN_WARNING_TICKS;
  }
  update() {
    this.ticksRemaining--;
  }
  render(context) {
    const pulse = Math.floor(this.ticksRemaining / MARKER_PULSE_TICKS2) % 2;
    const drawX = Math.round(this.x);
    const drawY = Math.round(this.y);
    context.fillStyle = MARKER_OUTLINE_COLOR2;
    context.fillRect(drawX - 1, drawY + this.height, this.width + 2, 3);
    context.fillStyle = MARKER_COLORS2[pulse];
    context.fillRect(drawX, drawY + this.height, this.width, 2);
    for (let row = 0; row < MARKER_ARROW_ROWS; row++) {
      const arrowWidth = this.width - 4 * row;
      const arrowY = drawY - MARKER_ARROW_GAP2 - (MARKER_ARROW_ROWS - row) * 2;
      context.fillStyle = MARKER_COLORS2[pulse];
      context.fillRect(drawX + (this.width - arrowWidth) / 2, arrowY, arrowWidth, 2);
    }
  }
};

// entities/bomb.js
var BOMB_WIDTH = 8;
var BOMB_HEIGHT = 8;
var BOMB_THROW_VELOCITY_X = 5;
var BOMB_THROW_VELOCITY_Y = -6;
var BOMB_GRAVITY = 0.6;
var BOMB_FUSE_TICKS = 90;
var BODY_COLOR2 = "#282832";
var FUSE_COLOR = "#f0a028";
var Bomb = class extends Entity {
  constructor({ x, y, facing, throwerId }) {
    super({ x, y, width: BOMB_WIDTH, height: BOMB_HEIGHT });
    this.throwerId = throwerId;
    this.velocityX = BOMB_THROW_VELOCITY_X * facing;
    this.velocityY = BOMB_THROW_VELOCITY_Y;
    this.ticksRemaining = BOMB_FUSE_TICKS;
    this.exploded = false;
    this.hitstopTicksRemaining = null;
  }
  overlaps(rectangle) {
    return this.x < rectangle.x + rectangle.width && this.x + this.width > rectangle.x && this.y < rectangle.y + rectangle.height && this.y + this.height > rectangle.y;
  }
  update(players, platforms, waterLineY) {
    if (this.exploded) return;
    this.ticksRemaining--;
    this.velocityY += BOMB_GRAVITY;
    this.x += this.velocityX;
    this.y += this.velocityY;
    this.exploded = this.ticksRemaining <= 0 || this.y + this.height >= waterLineY || platforms.some((platform) => this.overlaps(platform)) || players.some((player) => player.id !== this.throwerId && !player.inWater && this.overlaps(player));
  }
  // Drawn a second time offset by a screen width while crossing an edge, the way Rocket.render does.
  render(context) {
    this.renderAt(context, this.x);
    if (this.x < 0) this.renderAt(context, this.x + SCREEN_WIDTH);
    else if (this.x + this.width > SCREEN_WIDTH) this.renderAt(context, this.x - SCREEN_WIDTH);
  }
  renderAt(context, x) {
    const drawX = Math.round(x);
    const drawY = Math.round(this.y);
    context.fillStyle = BODY_COLOR2;
    context.fillRect(drawX, drawY + 2, this.width, this.height - 2);
    context.fillStyle = FUSE_COLOR;
    context.fillRect(drawX + 3, drawY, 2, 2);
  }
};

// entities/ice-shot.js
var ICE_SHOT_WIDTH = 8;
var ICE_SHOT_HEIGHT = 6;
var EDGE_COLOR = "#0099db";
var CORE_COLOR = "#2ce8f5";
var GLINT_COLOR = "#ffffff";
var IceShot = class extends Entity {
  constructor({ x, y, facing, shooterId }) {
    super({ x, y, width: ICE_SHOT_WIDTH, height: ICE_SHOT_HEIGHT });
    this.shooterId = shooterId;
    this.velocityX = ICE_SHOT_SPEED * facing;
    this.ticksRemaining = ICE_SHOT_LIFETIME_TICKS;
    this.finished = false;
    this.hitPlayerId = null;
  }
  overlaps(rectangle) {
    return this.x < rectangle.x + rectangle.width && this.x + this.width > rectangle.x && this.y < rectangle.y + rectangle.height && this.y + this.height > rectangle.y;
  }
  update(players, platforms) {
    if (this.finished) return;
    this.ticksRemaining--;
    this.x += this.velocityX;
    const hitPlayer = players.find(
      (player) => player.id !== this.shooterId && !player.inWater && this.overlaps(player)
    );
    if (hitPlayer) this.hitPlayerId = hitPlayer.id;
    if (hitPlayer || this.ticksRemaining <= 0 || platforms.some((platform) => this.overlaps(platform))) {
      this.finished = true;
    }
  }
  // Drawn a second time offset by a screen width while crossing an edge, like the rocket.
  render(context) {
    this.renderAt(context, this.x);
    if (this.x < 0) this.renderAt(context, this.x + SCREEN_WIDTH);
    else if (this.x + this.width > SCREEN_WIDTH) this.renderAt(context, this.x - SCREEN_WIDTH);
  }
  renderAt(context, x) {
    const drawX = Math.round(x);
    const drawY = Math.round(this.y);
    context.fillStyle = EDGE_COLOR;
    context.fillRect(drawX + 2, drawY, this.width - 4, this.height);
    context.fillRect(drawX, drawY + 1, this.width, this.height - 2);
    context.fillStyle = CORE_COLOR;
    context.fillRect(drawX + 1, drawY + 2, this.width - 2, 2);
    context.fillStyle = GLINT_COLOR;
    context.fillRect(drawX + 2, drawY + 2, 2, 1);
  }
};

// cards/card-items.js
function rectanglesOverlap(first, second) {
  return first.x < second.x + second.width && first.x + first.width > second.x && first.y < second.y + second.height && first.y + first.height > second.y;
}
function spawnRocket(scene, player) {
  const spawnX = player.facing > 0 ? player.x + player.width : player.x - ROCKET_WIDTH;
  const spawnY = player.y + player.height / 2 - ROCKET_HEIGHT / 2;
  scene.entityGroups.add("rockets", new Rocket({ x: spawnX, y: spawnY, facing: player.facing, shooterId: player.id }));
}
function spawnBomb(scene, player) {
  const spawnX = player.facing > 0 ? player.x + player.width : player.x - BOMB_WIDTH;
  const spawnY = player.y + player.height / 2 - BOMB_HEIGHT / 2;
  scene.entityGroups.add("bombs", new Bomb({ x: spawnX, y: spawnY, facing: player.facing, throwerId: player.id }));
}
function spawnIceShot(scene, player) {
  const x = player.facing > 0 ? player.x + player.width : player.x - ICE_SHOT_WIDTH;
  const y = player.y + player.height / 2 - ICE_SHOT_HEIGHT / 2;
  scene.entityGroups.add("iceShots", new IceShot({ x, y, facing: player.facing, shooterId: player.id }));
}
function startMagnet(scene, player) {
  const targetIds = scene.players.filter((other) => other !== player && !other.inWater).map((other) => other.id);
  scene.events.emit("magnet-pulled", { playerId: player.id, targetIds });
}
function spawnBanana(scene, player) {
  const x = player.facing > 0 ? player.x - BANANA_WIDTH : player.x + player.width;
  const y = player.y + player.height - BANANA_HEIGHT;
  scene.entityGroups.add(
    "bananas",
    new Banana({
      x,
      y,
      dropperId: player.id,
      velocityX: -player.facing * BANANA_THROW_SPEED_X,
      velocityY: BANANA_THROW_SPEED_Y
    })
  );
}
function spawnBouncePad(scene, player) {
  const x = player.x + player.width / 2 - BOUNCE_PAD_WIDTH / 2;
  const y = player.y + player.height - BOUNCE_PAD_HEIGHT;
  scene.entityGroups.add("bouncePads", new BouncePad({ x, y, ownerId: player.id }));
}
function updateFlyingCardItems(scene) {
  updateRockets(scene);
  updateBombs(scene);
  updateIceShots(scene);
}
function updateCardItems(scene) {
  updateFlyingCardItems(scene);
  updateMagnets(scene);
  updateBouncePads(scene);
  updateBananaRain(scene);
  updateBananas(scene);
}
function updateRockets(scene) {
  const platforms = scene.entityGroups.get("platforms");
  for (const rocket of scene.entityGroups.get("rockets")) {
    rocket.update(scene.players, platforms);
    wrapAroundScreen(rocket);
    if (!rocket.exploded) {
      scene.popCrateParachute((bounds) => rectanglesOverlap(bounds, rocket), Math.sign(rocket.velocityX), "rocket");
    }
    if (rocket.exploded && blastIsReady(rocket, scene.players, rocket.shooterId)) resolveRocketExplosion(scene, rocket);
  }
}
function resolveRocketExplosion(scene, rocket) {
  const blastCenterX = rocket.x + rocket.width / 2;
  const blastCenterY = rocket.y + rocket.height / 2;
  const playerIds = scene.resolveBlast(blastCenterX, blastCenterY);
  for (const playerId of playerIds) if (playerId !== rocket.shooterId) scene.recordCause(playerId, "rocket");
  scene.events.emit("rocket-exploded", { x: blastCenterX, y: blastCenterY, playerIds, strength: BLAST_STRENGTH });
  scene.entityGroups.remove("rockets", rocket);
}
function updateBombs(scene) {
  const platforms = scene.entityGroups.get("platforms");
  for (const bomb of scene.entityGroups.get("bombs")) {
    bomb.update(scene.players, platforms, scene.waterLineY);
    wrapAroundScreen(bomb);
    if (!bomb.exploded) {
      scene.popCrateParachute((bounds) => rectanglesOverlap(bounds, bomb), Math.sign(bomb.velocityX), "bomb");
    }
    if (!bomb.exploded || !blastIsReady(bomb, scene.players, bomb.throwerId)) continue;
    const blastCenterX = bomb.x + bomb.width / 2;
    const blastCenterY = bomb.y + bomb.height / 2;
    const playerIds = scene.resolveBlast(blastCenterX, blastCenterY);
    scene.events.emit("bomb-exploded", { x: blastCenterX, y: blastCenterY, playerIds, strength: BLAST_STRENGTH });
    scene.entityGroups.remove("bombs", bomb);
  }
}
function updateIceShots(scene) {
  const platforms = scene.entityGroups.get("platforms");
  for (const iceShot of scene.entityGroups.get("iceShots")) {
    iceShot.update(scene.players, platforms);
    wrapAroundScreen(iceShot);
    if (!iceShot.finished) continue;
    const target = scene.players.find((player) => player.id === iceShot.hitPlayerId);
    const x = iceShot.x + iceShot.width / 2;
    const y = iceShot.y + iceShot.height / 2;
    if (target) {
      target.freezeSolid();
      scene.events.emit("player-iced", { shooterId: iceShot.shooterId, targetId: target.id, x, y });
    } else {
      scene.events.emit("ice-shattered", { x, y });
    }
    scene.entityGroups.remove("iceShots", iceShot);
  }
}
function updateMagnets(scene) {
  for (const puller of scene.players) {
    if (puller.magnetTicksRemaining <= 0) continue;
    puller.magnetTicksRemaining = puller.inWater ? 0 : puller.magnetTicksRemaining - 1;
    for (const target of scene.players) {
      if (target === puller || target.inWater) continue;
      const distanceX = puller.x - target.x;
      if (Math.abs(distanceX) <= MAGNET_STOP_DISTANCE) continue;
      const direction = Math.sign(distanceX);
      if (target.knockbackVelocityX * direction < MAGNET_PULL_SPEED) {
        target.knockbackVelocityX = direction * MAGNET_PULL_SPEED;
      }
    }
  }
}
function updateBouncePads(scene) {
  for (const bouncePad of scene.entityGroups.get("bouncePads")) {
    bouncePad.update();
    if (bouncePad.expired) {
      scene.entityGroups.remove("bouncePads", bouncePad);
      continue;
    }
    if (bouncePad.ownerId === null) launchPlayersLandingOn(scene, bouncePad);
    else flingFirstOpponentTouching(scene, bouncePad);
  }
}
function launchPlayersLandingOn(scene, bouncePad) {
  for (const player of scene.players) {
    if (!player.inWater && bouncePad.isLandedOnBy(player)) {
      player.launchUpward(BOUNCE_PAD_LAUNCH_VELOCITY);
    }
  }
}
function flingFirstOpponentTouching(scene, bouncePad) {
  for (const player of scene.players) {
    if (player.id === bouncePad.ownerId || player.inWater || !player.overlaps(bouncePad)) continue;
    const movingDirection = Math.sign(player.velocityX + player.knockbackVelocityX);
    const awayFromCenterDirection = player.x + player.width / 2 < bouncePad.x + bouncePad.width / 2 ? -1 : 1;
    const flingDirection = movingDirection === 0 ? awayFromCenterDirection : -movingDirection;
    player.freeze("light", BOUNCE_PAD_FLING_VELOCITY_X * flingDirection, BOUNCE_PAD_FLING_VELOCITY_Y);
    scene.events.emit("trap-sprung", {
      ownerId: bouncePad.ownerId,
      targetId: player.id,
      directionX: 0,
      directionY: -1,
      strength: "light"
    });
    scene.entityGroups.remove("bouncePads", bouncePad);
    return;
  }
}
function updateBananaRain(scene) {
  for (const drop of scene.entityGroups.get("bananaDrops")) {
    drop.update();
    if (drop.ticksRemaining > 0) continue;
    scene.entityGroups.add("bananas", new Banana({ x: drop.x, y: -BANANA_HEIGHT, dropperId: null }));
    scene.entityGroups.remove("bananaDrops", drop);
  }
  if (!scene.activeModifier.bananaRainIntervalTicks) return;
  scene.ticksUntilBananaDrop--;
  if (scene.ticksUntilBananaDrop > 0) return;
  const openTops = scene.openTops.filter((openTop2) => openTop2.y < scene.waterLineY);
  if (openTops.length === 0) return;
  const openTop = openTops[Math.floor(scene.random.next() * openTops.length)];
  const x = openTop.x + scene.random.next() * (openTop.width - BANANA_WIDTH);
  scene.entityGroups.add("bananaDrops", new BananaDrop({ x, landingY: openTop.y }));
  scene.ticksUntilBananaDrop = scene.activeModifier.bananaRainIntervalTicks;
}
function updateBananas(scene) {
  const platforms = scene.entityGroups.get("platforms");
  for (const banana of scene.entityGroups.get("bananas")) {
    banana.update(platforms);
    if (banana.expired || banana.y + banana.height >= scene.waterLineY) {
      scene.entityGroups.remove("bananas", banana);
      continue;
    }
    const slippingPlayer = scene.players.find((player) => banana.canSlip(player) && player.overlaps(banana));
    if (!slippingPlayer) continue;
    slippingPlayer.makeSlip(BANANA_SLIP_TICKS);
    scene.recordCause(slippingPlayer.id, "banana");
    scene.events.emit("player-slipped", { playerId: slippingPlayer.id });
    scene.entityGroups.remove("bananas", banana);
  }
}

// scenes/hold-the-hill.js
var MINIMUM_ZONE_TOP_WIDTH = 32;
function zoneOn(openTop) {
  const width = Math.min(HILL_ZONE_WIDTH, openTop.width);
  return {
    x: openTop.x + Math.floor((openTop.width - width) / 2),
    y: openTop.y - HILL_ZONE_HEIGHT,
    width,
    height: HILL_ZONE_HEIGHT
  };
}
function sameZone(first, second) {
  return first.x === second.x && first.y === second.y;
}
var HoldTheHill = class {
  constructor() {
    this.zone = null;
    this.nextZone = null;
    this.ticksUntilMove = 0;
    this.holderId = null;
    this.contested = false;
    this.pointsByPlayerId = {};
    this.ticksInWaterByPlayerId = {};
  }
  startRound(scene) {
    this.pointsByPlayerId = {};
    this.ticksInWaterByPlayerId = {};
    for (const player of scene.players) {
      this.pointsByPlayerId[player.id] = 0;
      this.ticksInWaterByPlayerId[player.id] = 0;
    }
    this.zone = this.pickZone(scene, null);
    this.nextZone = this.pickZone(scene, this.zone);
    this.ticksUntilMove = HILL_ZONE_MOVE_TICKS;
    this.holderId = null;
    this.contested = false;
  }
  // A random dry platform top other than `currentZone`'s, wide ones first.
  pickZone(scene, currentZone) {
    const dryTops = scene.openTops.filter((openTop) => openTop.y < scene.waterLineY);
    const wideTops = dryTops.filter((openTop) => openTop.width >= MINIMUM_ZONE_TOP_WIDTH);
    const tops = wideTops.length > 0 ? wideTops : dryTops;
    const zones = tops.map(zoneOn);
    const otherZones = currentZone ? zones.filter((zone) => !sameZone(zone, currentZone)) : zones;
    const choices = otherZones.length > 0 ? otherZones : zones;
    return choices[Math.floor(scene.random.next() * choices.length)];
  }
  update(scene) {
    this.ticksUntilMove--;
    if (this.ticksUntilMove <= 0) {
      this.zone = this.nextZone;
      this.nextZone = this.pickZone(scene, this.zone);
      this.ticksUntilMove = HILL_ZONE_MOVE_TICKS;
      scene.events.emit("hill-moved", { x: this.zone.x + this.zone.width / 2, y: this.zone.y + this.zone.height });
    }
    const playersInZone = scene.players.filter((player) => !player.inWater && player.overlaps(this.zone));
    this.contested = playersInZone.length > 1;
    this.holderId = playersInZone.length === 1 ? playersInZone[0].id : null;
    if (this.holderId) this.pointsByPlayerId[this.holderId]++;
    for (const player of scene.players) {
      if (!player.inWater) continue;
      this.ticksInWaterByPlayerId[player.id]++;
      if (this.ticksInWaterByPlayerId[player.id] < HILL_RESPAWN_TICKS) continue;
      this.ticksInWaterByPlayerId[player.id] = 0;
      scene.respawnPlayer(player);
    }
  }
  // The round timer runs for this long, then the round ends on points instead of a rising sea.
  get roundTicks() {
    return HILL_ROUND_TICKS;
  }
  // The player with the most points, or null when nobody scored or the lead is tied.
  winnerId() {
    const points = Object.values(this.pointsByPlayerId);
    const most = Math.max(...points);
    if (most === 0 || points.filter((value) => value === most).length > 1) return null;
    return Object.keys(this.pointsByPlayerId).find((playerId) => this.pointsByPlayerId[playerId] === most);
  }
};

// scenes/pass-the-bomb.js
var PassTheBomb = class {
  constructor() {
    this.holderId = null;
    this.fuseTicks = 0;
    this.fuseTicksRemaining = 0;
    this.lastPasserId = null;
    this.passBackTicksRemaining = 0;
  }
  startRound(scene) {
    this.handToRandomPlayer(scene);
  }
  // Every draw comes from the scene's seeded random, so every device hands the bomb to the same player.
  handToRandomPlayer(scene) {
    const standing = scene.players.filter((player) => !player.inWater);
    this.lastPasserId = null;
    this.passBackTicksRemaining = 0;
    if (standing.length < 2) {
      this.holderId = null;
      return;
    }
    this.holderId = standing[Math.floor(scene.random.next() * standing.length)].id;
    this.fuseTicks = BOMB_FUSE_MIN_TICKS + Math.floor(scene.random.next() * (BOMB_FUSE_MAX_TICKS - BOMB_FUSE_MIN_TICKS + 1));
    this.fuseTicksRemaining = this.fuseTicks;
    scene.events.emit("bomb-handed", { playerId: this.holderId });
  }
  update(scene) {
    if (!this.holderId) return;
    const holder = scene.players.find((player) => player.id === this.holderId);
    if (holder.inWater) {
      this.handToRandomPlayer(scene);
      return;
    }
    if (this.passBackTicksRemaining > 0) this.passBackTicksRemaining--;
    const receiver = scene.players.find(
      (player) => player !== holder && !player.inWater && !(player.id === this.lastPasserId && this.passBackTicksRemaining > 0) && player.overlaps(holder)
    );
    if (receiver) {
      this.lastPasserId = holder.id;
      this.passBackTicksRemaining = BOMB_PASS_BACK_TICKS;
      this.holderId = receiver.id;
      scene.events.emit("bomb-passed", { fromId: holder.id, toId: receiver.id });
    }
    this.fuseTicksRemaining--;
    if (this.fuseTicksRemaining > 0) return;
    const blownUp = scene.players.find((player) => player.id === this.holderId);
    scene.blowUpPlayer(blownUp);
    this.handToRandomPlayer(scene);
  }
};

// scenes/player-clashes.js
var DASH_HEAD_CLEARANCE = 8;
var DASH_CONTACT_GAP = 6;
var DASH_KNOCKBACK_VELOCITY_X = 8;
function resolveShoveClashes(scene) {
  const players = scene.players;
  for (let firstIndex = 0; firstIndex < players.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < players.length; secondIndex++) {
      resolveShoveClash(scene, players[firstIndex], players[secondIndex]);
    }
  }
}
function resolveShoveClash(scene, playerA, playerB) {
  const pairId = [playerA.id, playerB.id].sort().join("-");
  const leftPlayer = playerA.x <= playerB.x ? playerA : playerB;
  const rightPlayer = leftPlayer === playerA ? playerB : playerA;
  const shovesAreClashing = (leftPlayer.isShoveActive || rightPlayer.isShoveActive) && leftPlayer.isShoveClashable && rightPlayer.isShoveClashable && !leftPlayer.inWater && !rightPlayer.inWater && leftPlayer.facing > 0 && rightPlayer.facing < 0 && (rightPlayer.overlaps(leftPlayer.shoveHitZone) || leftPlayer.overlaps(rightPlayer.shoveHitZone));
  if (!shovesAreClashing) {
    scene.shoveClashPairIds.delete(pairId);
    return;
  }
  if (scene.shoveClashPairIds.has(pairId)) return;
  scene.shoveClashPairIds.add(pairId);
  for (const [shover, opponent] of [
    [playerA, playerB],
    [playerB, playerA]
  ]) {
    if (shover.isShoveActive) scene.shoveHitIdsByShoverId.get(shover.id).add(opponent.id);
  }
  const chargeLead = playerA.shoveClashCharge - playerB.shoveClashCharge;
  if (Math.abs(chargeLead) >= SHOVE_CLASH_CHARGE_MARGIN) {
    const winner = chargeLead > 0 ? playerA : playerB;
    knockBackShoveTarget({
      events: scene.events,
      shover: winner,
      opponent: winner === playerA ? playerB : playerA,
      knockbackScale: SHOVE_CLASH_WIN_KNOCKBACK_MULTIPLIER
    });
  } else {
    leftPlayer.freeze("light", -SHOVE_CLASH_BOUNCE_VELOCITY_X, 0);
    rightPlayer.freeze("light", SHOVE_CLASH_BOUNCE_VELOCITY_X, 0);
  }
  const centerX3 = (leftPlayer.x + leftPlayer.width / 2 + rightPlayer.x + rightPlayer.width / 2) / 2;
  const centerY = (leftPlayer.y + leftPlayer.height / 2 + rightPlayer.y + rightPlayer.height / 2) / 2;
  scene.events.emit("shove-clash", { x: centerX3, y: centerY, playerIds: [playerA.id, playerB.id] });
}
function resolvePlayerCollisions(scene) {
  const players = scene.players;
  for (let firstIndex = 0; firstIndex < players.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < players.length; secondIndex++) {
      resolvePlayerPair(scene, players[firstIndex], players[secondIndex]);
    }
  }
}
function resolvePlayerPair(scene, playerA, playerB) {
  const pairId = [playerA.id, playerB.id].sort().join("-");
  const isDashing = playerA.dashTicksRemaining > 0 || playerB.dashTicksRemaining > 0;
  if (playerA.inWater || playerB.inWater || !isDashing) {
    scene.dashHitPairIds.delete(pairId);
    return;
  }
  if (playersAreTouching(playerA, playerB, 0)) {
    const leftPlayer = playerA.x <= playerB.x ? playerA : playerB;
    const rightPlayer = leftPlayer === playerA ? playerB : playerA;
    if (!scene.dashHitPairIds.has(pairId)) {
      scene.dashHitPairIds.add(pairId);
      leftPlayer.freeze("medium", -DASH_KNOCKBACK_VELOCITY_X, 0);
      rightPlayer.freeze("medium", DASH_KNOCKBACK_VELOCITY_X, 0);
      const dasher = playerA.dashTicksRemaining > 0 ? playerA : playerB;
      scene.events.emit("dash-hit", {
        playerIds: [playerA.id, playerB.id],
        directionX: dasher.facing,
        directionY: 0,
        strength: "medium"
      });
    }
  }
  if (!playersAreTouching(playerA, playerB, DASH_CONTACT_GAP)) scene.dashHitPairIds.delete(pairId);
}
function playersAreTouching(playerA, playerB, horizontalPadding) {
  const higherPlayer = playerA.y < playerB.y ? playerA : playerB;
  const lowerPlayer = higherPlayer === playerA ? playerB : playerA;
  if (higherPlayer.y + higherPlayer.height <= lowerPlayer.y + DASH_HEAD_CLEARANCE) return false;
  const leftPlayer = playerA.x <= playerB.x ? playerA : playerB;
  const rightPlayer = leftPlayer === playerA ? playerB : playerA;
  return leftPlayer.x + leftPlayer.width + horizontalPadding > rightPlayer.x;
}

// levels/breakable-arena.js
var BLOCK_BLAST_RADIUS = 24;
function blockOverlaps(block, rectangle) {
  return block.x < rectangle.x + rectangle.width && block.x + block.size > rectangle.x && block.y < rectangle.y + rectangle.height && block.y + block.size > rectangle.y;
}
function blockIsInBlast(block, blastCenterX, blastCenterY) {
  const nearestX = Math.max(block.x, Math.min(blastCenterX, block.x + block.size));
  const nearestY = Math.max(block.y, Math.min(blastCenterY, block.y + block.size));
  const distanceX = nearestX - blastCenterX;
  const distanceY = nearestY - blastCenterY;
  return Math.sqrt(distanceX * distanceX + distanceY * distanceY) <= BLOCK_BLAST_RADIUS;
}
var BreakableArena = class {
  constructor({ level, entityGroups, events }) {
    this.level = level;
    this.entityGroups = entityGroups;
    this.events = events;
  }
  // Blocks broken in a round are gone until the next one. The level itself is never changed, so the next round
  // and the thumbnails still see every block.
  restoreBlocks() {
    this.blocks = [...this.level.blocks];
    this.solidCells = this.level.solidCells.map((row) => [...row]);
    this.brokenTiles = /* @__PURE__ */ new Set();
    this.rebuildSolids();
  }
  removeSolidCell(column, row) {
    this.solidCells[row][column] = false;
    this.rebuildSolids();
  }
  rebuildSolids() {
    const { platforms, openTops } = solidRuns(this.solidCells);
    this.entityGroups.clear("platforms");
    for (const layout of platforms) this.entityGroups.add("platforms", new Platform(layout));
    this.openTops = openTops;
  }
  breakBlocksWhere(touchesBlock) {
    const brokenBlocks = this.blocks.filter(touchesBlock);
    if (brokenBlocks.length === 0) return;
    this.blocks = this.blocks.filter((block) => !brokenBlocks.includes(block));
    for (const block of brokenBlocks) {
      const firstColumn = block.x / TILE_SIZE;
      const firstRow = block.y / TILE_SIZE;
      for (let row = firstRow; row < firstRow + block.size / TILE_SIZE; row++) {
        for (let column = firstColumn; column < firstColumn + block.size / TILE_SIZE; column++) {
          this.solidCells[row][column] = false;
        }
      }
      this.brokenTiles.add(block.tile);
      this.events.emit("block-broken", { x: block.x, y: block.y, size: block.size });
    }
    this.rebuildSolids();
    this.dropUnsupportedBouncePads(brokenBlocks);
  }
  // A pad that stood on a broken block goes with it, unless another solid cell still holds it up.
  dropUnsupportedBouncePads(brokenBlocks) {
    for (const bouncePad of this.entityGroups.get("bouncePads")) {
      const padBottomY = bouncePad.y + bouncePad.height;
      const stoodOnBrokenBlock = brokenBlocks.some(
        (block) => block.y === padBottomY && block.x < bouncePad.x + bouncePad.width && block.x + block.size > bouncePad.x
      );
      if (!stoodOnBrokenBlock) continue;
      const row = this.solidCells[padBottomY / TILE_SIZE] ?? [];
      const firstColumn = Math.floor(bouncePad.x / TILE_SIZE);
      const lastColumn = Math.floor((bouncePad.x + bouncePad.width - 1) / TILE_SIZE);
      let supported = false;
      for (let column = firstColumn; column <= lastColumn; column++) if (row[column]) supported = true;
      if (!supported) this.entityGroups.remove("bouncePads", bouncePad);
    }
  }
};

// entities/bridge-planks.js
var SHAKE_PIXELS = 1;
var CRACK_COLOR = "#181425";
var CRACK_EDGE_COLOR = "#c0cbdc";
var CRACK_PATH = [
  [8, 0],
  [8, 1],
  [7, 2],
  [7, 3],
  [6, 4],
  [7, 5],
  [8, 6],
  [9, 7],
  [9, 8],
  [8, 9],
  [7, 10],
  [7, 11],
  [8, 12],
  [8, 13]
];
var CHIP_INTERVAL_TICKS = 12;
var CHIP_FALL_PIXELS_PER_TICK = 1;
var CHIP_COLOR = "#5a6988";
var HALF_DRIFT_TICKS = 5;
var TILE_NAME_PREFIX = "girder";
var BridgePlanks = class extends Entity {
  constructor({ row }, { level, random: random2 }) {
    super({ x: 0, y: row * TILE_SIZE, width: 0, height: TILE_SIZE });
    this.sprites = level.tileSprites;
    this.ticks = 0;
    this.planks = level.tiles.filter((tile) => tile.name.startsWith(TILE_NAME_PREFIX) && tile.y === row * TILE_SIZE).map((tile) => ({ column: tile.x / TILE_SIZE, row, tileName: tile.name, state: "solid", ticks: 0 }));
    this.crackOrder = this.planks.map((plank, index) => index);
    for (let index = this.crackOrder.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(random2.next() * (index + 1));
      [this.crackOrder[index], this.crackOrder[swapIndex]] = [this.crackOrder[swapIndex], this.crackOrder[index]];
    }
    this.cracksStarted = 0;
  }
  update(scene) {
    this.ticks++;
    for (const plank of this.planks) {
      if (plank.state === "solid" || plank.state === "fallen") continue;
      plank.ticks++;
      if (plank.state === "cracking" && plank.ticks >= BRIDGE_PLANK_CRACK_TICKS) {
        plank.state = "falling";
        plank.ticks = 0;
        scene.removeSolidCell(plank.column, plank.row);
      } else if (plank.state === "falling" && plank.ticks >= BRIDGE_PLANK_FALL_VISIBLE_TICKS) {
        plank.state = "fallen";
      }
    }
    const ticksSinceFirstCrack = this.ticks - BRIDGE_PLANK_FIRST_CRACK_TICKS;
    if (ticksSinceFirstCrack >= 0 && ticksSinceFirstCrack % BRIDGE_PLANK_CRACK_INTERVAL_TICKS === 0 && this.cracksStarted < this.planks.length) {
      this.startCracking(scene, this.planks[this.crackOrder[this.cracksStarted++]]);
    }
  }
  // The scene stops drawing the plank's tile, and this draws it instead, shaking.
  startCracking(scene, plank) {
    plank.state = "cracking";
    plank.ticks = 0;
    scene.brokenTiles.add(this.tileOf(scene, plank));
  }
  tileOf(scene, plank) {
    return scene.level.tiles.find(
      (tile) => tile.name.startsWith(TILE_NAME_PREFIX) && tile.x === plank.column * TILE_SIZE && tile.y === plank.row * TILE_SIZE
    );
  }
  render(context) {
    for (const plank of this.planks) {
      if (plank.state === "solid" || plank.state === "fallen") continue;
      const sprite = this.sprites[plank.tileName];
      const x = plank.column * TILE_SIZE;
      const y = plank.row * TILE_SIZE;
      if (plank.state === "cracking") {
        const shake = Math.floor(plank.ticks / 2) % 2 === 0 ? SHAKE_PIXELS : -SHAKE_PIXELS;
        context.drawImage(sprite, x + shake, y);
        const visiblePixels = Math.ceil(plank.ticks / BRIDGE_PLANK_CRACK_TICKS * CRACK_PATH.length);
        for (const [offsetX, offsetY] of CRACK_PATH.slice(0, visiblePixels)) {
          context.fillStyle = CRACK_COLOR;
          context.fillRect(x + shake + offsetX, y + offsetY, 1, 1);
          context.fillStyle = CRACK_EDGE_COLOR;
          context.fillRect(x + shake + offsetX + 1, y + offsetY, 1, 1);
        }
        const chipAge = plank.ticks % CHIP_INTERVAL_TICKS;
        const chipX = x + 3 + Math.floor(plank.ticks / CHIP_INTERVAL_TICKS) * 5 % (TILE_SIZE - 6);
        context.fillStyle = CHIP_COLOR;
        context.fillRect(chipX, y + sprite.height + chipAge * CHIP_FALL_PIXELS_PER_TICK, 1, 1);
      } else {
        const fallen = Math.round(0.5 * BRIDGE_PLANK_FALL_GRAVITY * plank.ticks * plank.ticks);
        const drift = Math.floor(plank.ticks / HALF_DRIFT_TICKS);
        const half = TILE_SIZE / 2;
        context.drawImage(sprite, 0, 0, half, sprite.height, x - drift, y + fallen, half, sprite.height);
        context.drawImage(
          sprite,
          half,
          0,
          half,
          sprite.height,
          x + half + drift,
          y + fallen + drift,
          half,
          sprite.height
        );
      }
    }
  }
};

// entities/crane-hook.js
var CYCLE_TICKS = CRANE_WARNING_TICKS + CRANE_SWING_TICKS + CRANE_REST_TICKS;
var FIRST_WARNING_TICKS = CRANE_FIRST_SWING_TICKS - CRANE_WARNING_TICKS;
var PATH_MARKER_COUNT = 24;
var MARKER_PULSE_TICKS3 = 8;
var MARKER_COLORS3 = ["#fee761", "#e43b44"];
var MARKER_SIZE = 4;
var SHAKE_PIXELS2 = 2;
var CABLE_COLOR = "#262b44";
var CABLE_LIGHT_COLOR = "#5a6988";
var TROLLEY_X = SCREEN_WIDTH / 2;
function cranePathPoint(progress, direction) {
  const eased = progress * progress * (3 - 2 * progress);
  const along = direction > 0 ? eased : 1 - eased;
  const offsetFromMiddle = 2 * along - 1;
  return {
    x: CRANE_PATH_START_X + (CRANE_PATH_END_X - CRANE_PATH_START_X) * along,
    y: CRANE_PATH_BOTTOM_Y - CRANE_PATH_DIP * offsetFromMiddle * offsetFromMiddle
  };
}
var CraneHook = class extends Entity {
  constructor() {
    super({ x: 0, y: 0, width: CRANE_HOOK_WIDTH, height: CRANE_HOOK_HEIGHT });
    this.ticks = 0;
    this.phase = "idle";
    this.swingIndex = 0;
    this.direction = 1;
    this.progress = 0;
    this.hitPlayerIds = /* @__PURE__ */ new Set();
    this.moveTo(cranePathPoint(0, 1));
  }
  moveTo(center) {
    this.x = center.x - this.width / 2;
    this.y = center.y - this.height / 2;
  }
  update({ players, events }) {
    this.updateSwing();
    if (this.phase !== "swinging") return;
    for (const player of players) {
      if (player.inWater || this.hitPlayerIds.has(player.id) || !player.overlaps(this)) continue;
      this.hitPlayerIds.add(player.id);
      player.freeze("heavy", CRANE_KNOCKBACK_VELOCITY_X * this.direction, CRANE_KNOCKBACK_VELOCITY_Y);
      events.emit("trap-sprung", {
        ownerId: null,
        targetId: player.id,
        directionX: this.direction,
        directionY: 0,
        strength: "heavy"
      });
    }
  }
  updateSwing() {
    this.ticks++;
    const ticksIntoCycles = this.ticks - FIRST_WARNING_TICKS;
    if (ticksIntoCycles < 0) return;
    const swingIndex = Math.floor(ticksIntoCycles / CYCLE_TICKS);
    const ticksIntoCycle = ticksIntoCycles % CYCLE_TICKS;
    if (swingIndex !== this.swingIndex) this.hitPlayerIds.clear();
    this.swingIndex = swingIndex;
    this.direction = swingIndex % 2 === 0 ? 1 : -1;
    const ticksSwinging = ticksIntoCycle - CRANE_WARNING_TICKS;
    if (ticksSwinging < 0) {
      this.phase = "warning";
      this.progress = 0;
    } else if (ticksSwinging < CRANE_SWING_TICKS) {
      this.phase = "swinging";
      this.progress = (ticksSwinging + 1) / CRANE_SWING_TICKS;
    } else {
      this.phase = "idle";
      this.progress = 1;
    }
    this.moveTo(cranePathPoint(this.progress, this.direction));
  }
  // appearance is { sprites }: the hook is the crane-hook frame of the props sprite file, a hazard striped block over a
  // hook that fills the hitbox.
  render(context, { sprites } = {}) {
    const shake = this.phase === "warning" && this.ticks % 2 === 0 ? SHAKE_PIXELS2 : 0;
    const centerX3 = Math.round(this.x + this.width / 2) + shake;
    const topY = Math.round(this.y);
    if (this.phase === "warning") this.renderPath(context);
    this.renderCable(context, centerX3, topY);
    const sprite = sprites?.props?.["crane-hook"];
    if (sprite) context.drawImage(sprite, centerX3 - this.width / 2, topY);
  }
  // A solid steel line from the trolley at the top of the screen to the hook's block, lit along one side.
  renderCable(context, hookX, hookY) {
    const cableLength = Math.max(Math.abs(hookX - TROLLEY_X), hookY);
    for (let step = 0; step <= cableLength; step++) {
      const fraction = step / cableLength;
      const x = Math.round(TROLLEY_X + (hookX - TROLLEY_X) * fraction);
      const y = Math.round(hookY * fraction);
      context.fillStyle = CABLE_COLOR;
      context.fillRect(x - 1, y, 1, 1);
      context.fillStyle = CABLE_LIGHT_COLOR;
      context.fillRect(x, y, 1, 1);
    }
  }
  renderPath(context) {
    const flash = Math.floor(this.ticks / MARKER_PULSE_TICKS3) % 2;
    context.fillStyle = MARKER_COLORS3[flash];
    for (let marker = 0; marker <= PATH_MARKER_COUNT; marker++) {
      const point = cranePathPoint(marker / PATH_MARKER_COUNT, this.direction);
      context.fillRect(
        Math.round(point.x - MARKER_SIZE / 2),
        Math.round(point.y - MARKER_SIZE / 2),
        MARKER_SIZE,
        MARKER_SIZE
      );
    }
  }
};

// vfx/steam-billow.js
function steamBillow(band, ticks, maxPixels) {
  return Math.round(Math.sin(band * 1.3 - ticks * 0.6) * maxPixels);
}

// entities/steam-vent.js
var CYCLE_TICKS2 = STEAM_VENT_REST_TICKS + STEAM_VENT_WARNING_TICKS + STEAM_VENT_BLAST_TICKS;
var GRATE_HEIGHT = 5;
var GRATE_LIGHT_COLOR = "#8b9bb4";
var GRATE_COLOR = "#3a4466";
var GRATE_SHADE_COLOR = "#262b44";
var SLOT_COLOR = "#181425";
var SLOT_WARNING_COLORS = ["#e43b44", "#f77622"];
var SLOT_SPACING = 3;
var GRATE_FLASH_TICKS = 6;
var OUTLINE_COLOR6 = "#181425";
var STEAM_COLORS = ["#ffffff", "#c0cbdc", "#8b9bb4"];
var PUFF_COUNT = 3;
var PUFF_SIZE = 5;
var PUFF_RISE_TICKS = 24;
var PUFF_RISE_PIXELS = 20;
var BLAST_BAND_HEIGHT = 3;
var BLAST_WOBBLE_PIXELS = 2;
var BLAST_CORE_INSET = 3;
var BLAST_FADE_BANDS = 5;
var SteamVent = class extends Entity {
  constructor({ x, y, offsetTicks = 0 }) {
    super({
      x: x - STEAM_VENT_WIDTH / 2,
      y: y - STEAM_VENT_BLAST_HEIGHT,
      width: STEAM_VENT_WIDTH,
      height: STEAM_VENT_BLAST_HEIGHT
    });
    this.offsetTicks = offsetTicks;
    this.ticks = 0;
    this.phase = "idle";
    this.launchedPlayerIds = /* @__PURE__ */ new Set();
  }
  get baseY() {
    return this.y + this.height;
  }
  // Emits 'steam-vent-hissed' as a warning begins.
  update({ players, events }) {
    this.ticks++;
    const wasWarning = this.phase === "warning";
    const ticksIntoCycle = (this.ticks + this.offsetTicks) % CYCLE_TICKS2;
    if (ticksIntoCycle < STEAM_VENT_REST_TICKS) {
      this.phase = "idle";
      this.launchedPlayerIds.clear();
    } else if (ticksIntoCycle < STEAM_VENT_REST_TICKS + STEAM_VENT_WARNING_TICKS) {
      this.phase = "warning";
    } else {
      this.phase = "blasting";
    }
    if (this.phase === "warning" && !wasWarning) events?.emit("steam-vent-hissed", { x: this.x + this.width / 2 });
    if (this.phase !== "blasting") return;
    for (const player of players) {
      if (this.launchedPlayerIds.has(player.id) || !player.overlaps(this)) continue;
      this.launchedPlayerIds.add(player.id);
      player.launchUpward(STEAM_VENT_LAUNCH_VELOCITY);
    }
  }
  render(context) {
    const grateY = this.baseY - GRATE_HEIGHT;
    const flashing = this.phase === "warning" && Math.floor(this.ticks / GRATE_FLASH_TICKS) % 2 === 0;
    const slotColor = this.phase === "warning" ? SLOT_WARNING_COLORS[flashing ? 0 : 1] : this.phase === "blasting" ? STEAM_COLORS[0] : SLOT_COLOR;
    if (this.phase === "blasting") this.renderBlast(context, grateY);
    this.renderGrate(context, grateY, slotColor);
    if (this.phase === "warning") this.renderPuffs(context, grateY);
  }
  // A steel grate lit along its top edge, with dark slots the steam comes through.
  renderGrate(context, grateY, slotColor) {
    context.fillStyle = OUTLINE_COLOR6;
    context.fillRect(this.x - 1, grateY - 1, this.width + 2, GRATE_HEIGHT + 1);
    context.fillStyle = GRATE_COLOR;
    context.fillRect(this.x, grateY, this.width, GRATE_HEIGHT);
    context.fillStyle = GRATE_LIGHT_COLOR;
    context.fillRect(this.x, grateY, this.width, 1);
    context.fillStyle = GRATE_SHADE_COLOR;
    context.fillRect(this.x, grateY + GRATE_HEIGHT - 1, this.width, 1);
    context.fillStyle = slotColor;
    for (let slotX = this.x + 2; slotX < this.x + this.width - 1; slotX += SLOT_SPACING) {
      context.fillRect(slotX, grateY + 1, 1, GRATE_HEIGHT - 2);
    }
  }
  // Small round puffs rise off the grate and grey as they go.
  renderPuffs(context, grateY) {
    for (let puff = 0; puff < PUFF_COUNT; puff++) {
      const age = (this.ticks + puff * (PUFF_RISE_TICKS / PUFF_COUNT)) % PUFF_RISE_TICKS;
      const rise = Math.floor(age / PUFF_RISE_TICKS * PUFF_RISE_PIXELS);
      context.fillStyle = STEAM_COLORS[Math.min(STEAM_COLORS.length - 1, Math.floor(age / 8))];
      const puffX = Math.round(this.x + 1 + puff * ((this.width - PUFF_SIZE - 2) / (PUFF_COUNT - 1)));
      const puffY = grateY - PUFF_SIZE - rise;
      context.fillRect(puffX + 1, puffY, PUFF_SIZE - 2, PUFF_SIZE);
      context.fillRect(puffX, puffY + 1, PUFF_SIZE, PUFF_SIZE - 2);
    }
  }
  renderBlast(context, grateY) {
    const bandCount = Math.floor((grateY - this.y) / BLAST_BAND_HEIGHT);
    const centerX3 = this.x + this.width / 2;
    for (let band = 0; band < bandCount; band++) {
      const bandY = grateY - (band + 1) * BLAST_BAND_HEIGHT;
      const wobble = steamBillow(band, this.ticks, BLAST_WOBBLE_PIXELS);
      const halfWidth = this.width / 2 - BLAST_WOBBLE_PIXELS + wobble;
      const fading = band >= bandCount - BLAST_FADE_BANDS;
      for (let x = Math.round(centerX3 - halfWidth); x < Math.round(centerX3 + halfWidth); x++) {
        for (let y = bandY; y < bandY + BLAST_BAND_HEIGHT; y++) {
          if (fading && (x + y + band) % 2 === 0) continue;
          const inCore = !fading && Math.abs(x + 0.5 - centerX3) < halfWidth - BLAST_CORE_INSET;
          context.fillStyle = fading ? STEAM_COLORS[2] : inCore ? STEAM_COLORS[0] : STEAM_COLORS[1];
          context.fillRect(x, y, 1, 1);
        }
      }
    }
  }
};

// levels/level-hazards.js
var HAZARD_FACTORIES = {
  "bridge-planks": (definition, context) => new BridgePlanks(definition, context),
  crane: () => new CraneHook(),
  "steam-vent": (definition) => new SteamVent(definition)
};
function createHazards(definitions, context) {
  return definitions.map((definition) => HAZARD_FACTORIES[definition.type](definition, context));
}

// ui/callouts.js
var CALLOUT_HEIGHT_ABOVE_WATER = 100;
var POP_SCALES = [6, 3];
var POP_TICKS_PER_SCALE = 3;
var EDGE_MARGIN4 = 8;
var OUTLINE_COLOR7 = "#181425";
var COLOR_BY_TEXT = {
  "Splash!": "#2ce8f5",
  "Sniped!": "#f77622",
  "Slipped!": "#fee761",
  "Clutch!": "#e43b44",
  "Boom!": "#f77622"
};
function pickCallout({ cause, secondsRemaining }) {
  if (secondsRemaining !== null && secondsRemaining < CLUTCH_SECONDS) return "Clutch!";
  if (cause === "rocket") return "Sniped!";
  if (cause === "banana") return "Slipped!";
  return "Splash!";
}
var Callouts = class {
  constructor() {
    this.current = null;
  }
  attach(events, { getPlayers, getTickCount }) {
    events.on("player-fell-in-water", ({ playerId, cause = null, secondsRemaining = null }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (!player) return;
      this.current = {
        text: pickCallout({ cause, secondsRemaining }),
        x: player.x + player.width / 2,
        startTick: getTickCount()
      };
    });
    events.on("player-blown-up", ({ playerId }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (!player) return;
      this.current = { text: "Boom!", x: player.x + player.width / 2, startTick: getTickCount() };
    });
    events.on("round-started", () => {
      this.current = null;
    });
  }
  // The callout is placed in world coordinates and follows the knockout zoom, because the UI layer is not zoomed.
  draw(context, tickCount, zoom, waterLineY) {
    if (!this.current) return;
    const ticksShown = tickCount - this.current.startTick;
    if (ticksShown >= CALLOUT_TICKS) return;
    const scale = POP_SCALES[Math.min(POP_SCALES.length - 1, Math.floor(ticksShown / POP_TICKS_PER_SCALE))];
    const halfWidth = Math.ceil(measureText(this.current.text) * scale / 2);
    const centerX3 = (this.current.x - zoom.originX) * zoom.factor;
    const x = Math.round(Math.max(EDGE_MARGIN4 + halfWidth, Math.min(SCREEN_WIDTH - EDGE_MARGIN4 - halfWidth, centerX3)));
    const worldY = (waterLineY - CALLOUT_HEIGHT_ABOVE_WATER - zoom.originY) * zoom.factor;
    const y = Math.round(Math.max(EDGE_MARGIN4, Math.min(SCREEN_HEIGHT / 2, worldY)));
    drawText(context, this.current.text, x, y, {
      scale,
      align: "center",
      color: COLOR_BY_TEXT[this.current.text],
      outlineColor: OUTLINE_COLOR7
    });
  }
};

// ui/modifier-pick.js
var TITLE_Y2 = 96;
var OPTION_Y = 136;
var OPTION_WIDTH = 180;
var OPTION_GAP = 16;
var ICON_SCALE = 2;
var ICON_GAP = 8;
var POINTER_GAP2 = 6;
var GLYPH_HEIGHT2 = 5;
var OPTION_COLOR = "#8b9bb4";
var CHOSEN_COLOR = "#feae34";
var OUTLINE_COLOR8 = "#3e2731";
var HINT_Y = 196;
function hintsFor(playerId) {
  return [
    {
      keys: [
        { player: playerId, control: "left" },
        { player: playerId, control: "right" }
      ],
      pad: ["stick"],
      label: "Move"
    },
    { keys: [{ player: playerId, control: "jump" }], pad: ["south"], label: "Select" }
  ];
}
function drawModifierPick(context, scene) {
  if (scene.phase !== "modifier") return;
  const picker = scene.players.find((player) => player.id === scene.modifierPickerId);
  drawText(context, `${picker.character.displayName} picks`, SCREEN_WIDTH / 2, TITLE_Y2, { scale: 3, align: "center" });
  const left = (SCREEN_WIDTH - 2 * OPTION_WIDTH - OPTION_GAP) / 2;
  const iconSize = MODIFIER_ICON_SIZE * ICON_SCALE;
  scene.modifierOptionIds.forEach((modifierId, index) => {
    const chosen = index === scene.modifierHighlight;
    const scale = chosen ? 2 : 1;
    const name = ROUND_MODIFIERS[modifierId].name;
    const width = iconSize + ICON_GAP + measureText(name) * scale;
    const x = Math.floor(left + index * (OPTION_WIDTH + OPTION_GAP) + (OPTION_WIDTH - width) / 2);
    drawModifierIcon(context, modifierId, x, OPTION_Y - iconSize / 2, ICON_SCALE);
    const textY = OPTION_Y - Math.floor(GLYPH_HEIGHT2 * scale / 2);
    const color = chosen ? CHOSEN_COLOR : OPTION_COLOR;
    drawText(context, name, x + iconSize + ICON_GAP, textY, { scale, color, outlineColor: OUTLINE_COLOR8 });
    if (chosen) drawPointer(context, x - POINTER_GAP2 - Math.ceil(GLYPH_HEIGHT2 * scale / 2), textY, scale, color);
  });
  drawKeyHints(context, hintsFor(picker.id), HINT_Y);
}

// ui/round-intro.js
var COUNT_Y = 56;
var COUNT_SCALE = 6;
var NAME_Y = 108;
var NAME_SCALE2 = 2;
var CONTROLS_Y = 172;
var MODIFIER_Y = 140;
var MODIFIER_ICON_SCALE = 2;
var MODIFIER_GAP = 8;
var MATCH_POINT_SCALE = 3;
var MATCH_POINT_BLINK_TICKS = 8;
var OUTLINE_COLOR9 = "#181425";
var COUNT_COLOR = "#ffffff";
var GO_COLOR = "#feae34";
var NAME_COLOR = "#c0cbdc";
var MATCH_POINT_COLOR = "#e43b44";
var MATCH_POINT_BLINK_COLOR = "#feae34";
function isMatchPoint(wins, winsNeeded) {
  return Object.values(wins).some((playerWins) => playerWins === winsNeeded - 1);
}
function roundIntroDisplay(scene) {
  if (scene.phase === "ready") {
    return {
      text: String(Math.ceil(scene.ticksRemaining / ROUND_COUNTDOWN_BEAT_TICKS)),
      scale: COUNT_SCALE,
      color: COUNT_COLOR
    };
  }
  if (scene.phase === "fight" && scene.ticksRemaining > 0) {
    return { text: "GO!", scale: COUNT_SCALE, color: GO_COLOR };
  }
  return null;
}
function drawCentered(context, text, y, options) {
  drawText(context, text, SCREEN_WIDTH / 2, y, { align: "center", outlineColor: OUTLINE_COLOR9, ...options });
}
function drawRoundIntro(context, scene) {
  const display = roundIntroDisplay(scene);
  if (display) drawCentered(context, display.text, COUNT_Y, { scale: display.scale, color: display.color });
  if (scene.phase !== "ready") return;
  if (scene.activeModifierId) {
    const name = scene.activeModifier.name;
    const iconSize = MODIFIER_ICON_SIZE * MODIFIER_ICON_SCALE;
    const textWidth = measureText(name.toUpperCase()) * NAME_SCALE2;
    const left = Math.floor((SCREEN_WIDTH - iconSize - MODIFIER_GAP - textWidth) / 2);
    drawModifierIcon(context, scene.activeModifierId, left, MODIFIER_Y, MODIFIER_ICON_SCALE);
    drawText(
      context,
      name,
      left + iconSize + MODIFIER_GAP,
      MODIFIER_Y + (iconSize - TEXT_GLYPH_HEIGHT * NAME_SCALE2) / 2,
      {
        scale: NAME_SCALE2,
        color: GO_COLOR
      }
    );
  }
  const firstRound = Object.values(scene.wins).every((playerWins) => playerWins === 0);
  if (firstRound) {
    drawCentered(context, scene.level.name, NAME_Y, { scale: NAME_SCALE2, color: NAME_COLOR });
    const playerIds = scene.players.map((player) => player.id);
    drawPlayHints(context, playHintRows(playerIds, { shove: true }), CONTROLS_Y);
  } else if (isMatchPoint(scene.wins, scene.winsNeeded)) {
    const blinkOn = Math.floor(scene.tickCount / MATCH_POINT_BLINK_TICKS) % 2 === 0;
    drawCentered(context, "Match point", NAME_Y, {
      scale: MATCH_POINT_SCALE,
      color: blinkOn ? MATCH_POINT_COLOR : MATCH_POINT_BLINK_COLOR
    });
  }
}

// vfx/blast-cloud.js
var FLASH_TICKS2 = 3;
var FLASH_RADIUS = 18;
var FLASH_COLOR = "#ffffff";
var FIRE_TICKS = 12;
var FIRE_START_RADIUS = 10;
var FIRE_END_RADIUS = 16;
var FIRE_CORE_INSET = 5;
var FIRE_STAGES = [
  { outer: "#feae34", core: "#fee761" },
  { outer: "#f77622", core: "#feae34" },
  { outer: "#be4a2f", core: "#f77622" }
];
var CLOUD_TICKS = 48;
var SMOKE_PUFFS = [
  { x: 0, y: -6, radius: 9 },
  { x: -10, y: 2, radius: 7 },
  { x: 10, y: 1, radius: 7 },
  { x: -5, y: 8, radius: 6 },
  { x: 6, y: 9, radius: 5 }
];
var SMOKE_LIGHT_COLOR = "#8b9bb4";
var SMOKE_DARK_COLOR = "#5a6988";
var SMOKE_RISE_TICKS_PER_PIXEL = 3;
var BlastClouds = class {
  constructor() {
    this.clouds = [];
  }
  attach(events, getPlayers, getTickCount) {
    events.on("player-blown-up", ({ playerId }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (!player) return;
      this.clouds.push({
        x: Math.round(player.x + player.width / 2),
        y: Math.round(player.y + player.height / 2),
        spawnTick: getTickCount()
      });
    });
  }
  // Also drops clouds that have finished, so the list never grows unbounded.
  activeClouds(currentTick) {
    this.clouds = this.clouds.filter((cloud) => currentTick - cloud.spawnTick < CLOUD_TICKS);
    return this.clouds;
  }
};
function fillDisc(context, centerX3, centerY, radius) {
  for (let offsetY = -radius; offsetY <= radius; offsetY++) {
    const halfWidth = Math.round(Math.sqrt(radius * radius - offsetY * offsetY));
    context.fillRect(centerX3 - halfWidth, centerY + offsetY, 2 * halfWidth + 1, 1);
  }
}
function drawSmoke(context, cloud, age) {
  const progress = age / CLOUD_TICKS;
  const rise = Math.floor(age / SMOKE_RISE_TICKS_PER_PIXEL);
  context.fillStyle = progress < 0.5 ? SMOKE_LIGHT_COLOR : SMOKE_DARK_COLOR;
  for (const puff of SMOKE_PUFFS) {
    const radius = Math.round(puff.radius * (1 - progress));
    if (radius > 0) fillDisc(context, cloud.x + puff.x, cloud.y + puff.y - rise, radius);
  }
}
function drawFire(context, cloud, age) {
  const stage = FIRE_STAGES[Math.floor(age / FIRE_TICKS * FIRE_STAGES.length)];
  const radius = Math.round(FIRE_START_RADIUS + (FIRE_END_RADIUS - FIRE_START_RADIUS) * age / FIRE_TICKS);
  context.fillStyle = stage.outer;
  fillDisc(context, cloud.x, cloud.y, radius);
  context.fillStyle = stage.core;
  fillDisc(context, cloud.x, cloud.y, radius - FIRE_CORE_INSET);
}
function drawBlastClouds(context, scene, glowContext) {
  for (const cloud of scene.blastClouds.activeClouds(scene.tickCount)) {
    const age = scene.tickCount - cloud.spawnTick;
    drawSmoke(context, cloud, age);
    if (age < FIRE_TICKS) {
      drawFire(context, cloud, age);
      if (glowContext) drawFire(glowContext, cloud, age);
    }
    if (age < FLASH_TICKS2) {
      context.globalAlpha = flashStrength();
      context.fillStyle = FLASH_COLOR;
      fillDisc(context, cloud.x, cloud.y, FLASH_RADIUS);
      context.globalAlpha = 1;
    }
  }
}

// vfx/clash-sparks.js
var FLASH_TICKS3 = 6;
var SPARK_TICKS = 16;
var SPARK_COUNT = 10;
var SPARK_SPEED = 2.5;
var SPARK_SIZE = 2;
var FLASH_COLOR2 = "#ffffff";
var FLASH_RADIUS2 = 10;
var ClashSparks = class {
  constructor() {
    this.clashes = [];
  }
  attach(events, getPlayers, getTickCount) {
    events.on("shove-clash", ({ x, y, playerIds }) => {
      const colors = playerIds.map((playerId) => getPlayers().find((candidate) => candidate.id === playerId)?.color);
      this.clashes.push({ x, y, colors, spawnTick: getTickCount() });
    });
  }
  // Also drops clashes that have finished, so the list never grows unbounded.
  activeClashes(currentTick) {
    this.clashes = this.clashes.filter((clash) => currentTick - clash.spawnTick < SPARK_TICKS);
    return this.clashes;
  }
};
function drawClashSparks(context, scene) {
  for (const clash of scene.clashSparks.activeClashes(scene.tickCount)) {
    const age = scene.tickCount - clash.spawnTick;
    if (age < FLASH_TICKS3) {
      const radius = Math.round(FLASH_RADIUS2 * (1 - age / FLASH_TICKS3));
      context.fillStyle = FLASH_COLOR2;
      context.globalAlpha = flashStrength();
      context.fillRect(Math.round(clash.x) - radius, Math.round(clash.y) - 1, 2 * radius, 2);
      context.fillRect(Math.round(clash.x) - 1, Math.round(clash.y) - radius, 2, 2 * radius);
      context.globalAlpha = 1;
    }
    context.globalAlpha = 1 - age / SPARK_TICKS;
    for (let index = 0; index < SPARK_COUNT; index++) {
      const angle = (index + 0.5) / SPARK_COUNT * 2 * Math.PI;
      const distance = SPARK_SPEED * age;
      context.fillStyle = clash.colors[index % clash.colors.length] ?? FLASH_COLOR2;
      context.fillRect(
        Math.round(clash.x + Math.cos(angle) * distance),
        Math.round(clash.y + Math.sin(angle) * distance),
        SPARK_SIZE,
        SPARK_SIZE
      );
    }
  }
  context.globalAlpha = 1;
}

// vfx/knockout-zoom.js
var CROP_WIDTH = SCREEN_WIDTH / KNOCKOUT_ZOOM;
var CROP_HEIGHT = SCREEN_HEIGHT / KNOCKOUT_ZOOM;
var CENTERED_ORIGIN_X = (SCREEN_WIDTH - CROP_WIDTH) / 2;
var CENTERED_ORIGIN_Y = (SCREEN_HEIGHT - CROP_HEIGHT) / 2;
function easeOut(progress) {
  return 1 - (1 - progress) * (1 - progress);
}
function knockoutZoom(scene) {
  const noZoom = { factor: 1, originX: 0, originY: 0 };
  if (scene.knockoutTicks === 0) return noZoom;
  const slideOutTicks = scene.knockoutTicks - KNOCKOUT_SLOWMO_TICKS;
  if (slideOutTicks >= KNOCKOUT_ZOOM_OUT_TICKS) return noZoom;
  const slide = slideOutTicks < 0 ? Math.min(1, scene.knockoutTicks / KNOCKOUT_ZOOM_IN_TICKS) : 1 - slideOutTicks / KNOCKOUT_ZOOM_OUT_TICKS;
  const focusPlayer = scene.players.find((player) => player.id === scene.knockoutFocusPlayerId);
  if (!focusPlayer) return noZoom;
  const targetOriginX = Math.max(
    0,
    Math.min(SCREEN_WIDTH - CROP_WIDTH, Math.round(focusPlayer.x + focusPlayer.width / 2 - CROP_WIDTH / 2))
  );
  const targetOriginY = Math.max(
    0,
    Math.min(SCREEN_HEIGHT - CROP_HEIGHT, Math.round(focusPlayer.y + focusPlayer.height / 2 - CROP_HEIGHT / 2))
  );
  const eased = easeOut(slide);
  return {
    factor: KNOCKOUT_ZOOM,
    originX: Math.round(CENTERED_ORIGIN_X + (targetOriginX - CENTERED_ORIGIN_X) * eased),
    originY: Math.round(CENTERED_ORIGIN_Y + (targetOriginY - CENTERED_ORIGIN_Y) * eased)
  };
}

// vfx/held-bomb.js
var BOMB_ROWS = [
  "......wwww......",
  "....wwooooww....",
  "...woobbbboow...",
  "..wobbbbbbbbow..",
  ".wobbhhbbbbbbow.",
  ".wobhhbbbbbbbow.",
  "wobbhbbbbbbbbbow",
  "wobbbbbbbbbbbdow",
  "wobbbbbbbbbbddow",
  "wobbbbbbbbbdddow",
  ".wobbbbbbbdddow.",
  ".wobbbbbbddddow.",
  "..wobbbbddddow..",
  "...woobdddoow...",
  "....wwooooww....",
  "......wwww......"
];
var COLORS3 = { w: "#ffffff", o: "#181425", b: "#3a4466", h: "#8b9bb4", d: "#262b44" };
var FUSE_COLOR2 = "#a09088";
var SPARK_COLORS = ["#fee761", "#f77622"];
var BOMB_SIZE = 16;
var HOLD_OVERLAP = 4;
var FLICKER_TICKS_BY_REMAINING = [
  { below: TICK_RATE / 2, flickerTicks: 2 },
  { below: TICK_RATE * 1.5, flickerTicks: 4 },
  { below: TICK_RATE * 3, flickerTicks: 8 },
  { below: Infinity, flickerTicks: 16 }
];
function sparkFlickerTicks(fuseTicksRemaining) {
  return FLICKER_TICKS_BY_REMAINING.find(({ below }) => fuseTicksRemaining < below).flickerTicks;
}
var FUSE_CELLS = [
  [10, 1],
  [11, 0],
  [12, -1],
  [13, -2]
];
var SPARK2 = { x: 13, y: -6, size: 4 };
function drawBomb(context, x, y, sparkColor, facing) {
  const columnX = (column, width = 1) => facing > 0 ? x + column : x + BOMB_SIZE - column - width;
  BOMB_ROWS.forEach(
    (row, rowIndex) => [...row].forEach((cell, columnIndex) => {
      if (cell === ".") return;
      context.fillStyle = COLORS3[cell];
      context.fillRect(x + columnIndex, y + rowIndex, 1, 1);
    })
  );
  context.fillStyle = FUSE_COLOR2;
  for (const [column, row] of FUSE_CELLS) context.fillRect(columnX(column), y + row, 1, 1);
  context.fillStyle = sparkColor;
  context.fillRect(columnX(SPARK2.x, SPARK2.size), y + SPARK2.y, SPARK2.size, SPARK2.size);
}
function drawHeldBomb(context, scene) {
  const { holderId, fuseTicksRemaining } = scene.modeRules;
  const holder = scene.players.find((player) => player.id === holderId);
  if (!holder || holder.inWater) return;
  const flicker = Math.floor(scene.tickCount / sparkFlickerTicks(fuseTicksRemaining)) % SPARK_COLORS.length;
  const x = Math.round(
    holder.facing > 0 ? holder.x + holder.width - HOLD_OVERLAP : holder.x - BOMB_SIZE + HOLD_OVERLAP
  );
  const y = Math.round(holder.y + holder.height / 2 - BOMB_SIZE / 2);
  drawBomb(context, x, y, SPARK_COLORS[flicker], holder.facing);
}

// vfx/hill-zone.js
var EMPTY_COLOR2 = "#fee761";
var CONTESTED_COLOR = "#ffffff";
var MARKER_COLOR = "#8b9bb4";
var MARKER_SOON_COLOR = "#fee761";
var EDGE_WIDTH = 2;
var GLOW_PULSE_TICKS = 20;
var CORNER_LENGTH = 6;
var MARKER_FLASH_TICKS = 10;
var MARKER_SOON_TICKS = 3 * TICK_RATE;
function zoneColor(scene) {
  const rules = scene.modeRules;
  if (rules.contested) return CONTESTED_COLOR;
  if (rules.holderId) return scene.players.find((player) => player.id === rules.holderId).color;
  return EMPTY_COLOR2;
}
function drawDither(context, zone, phase) {
  for (let y = zone.y + 2; y < zone.y + zone.height; y += 2) {
    const rowOffset = (y / 2 + phase) % 2 === 0 ? 0 : 2;
    for (let x = zone.x + EDGE_WIDTH + rowOffset; x < zone.x + zone.width - EDGE_WIDTH; x += 4) {
      context.fillRect(x, y, 1, 1);
    }
  }
}
function drawCorners(context, zone) {
  const right = zone.x + zone.width;
  const bottom = zone.y + zone.height;
  context.fillRect(zone.x, zone.y, CORNER_LENGTH, EDGE_WIDTH);
  context.fillRect(zone.x, zone.y, EDGE_WIDTH, CORNER_LENGTH);
  context.fillRect(right - CORNER_LENGTH, zone.y, CORNER_LENGTH, EDGE_WIDTH);
  context.fillRect(right - EDGE_WIDTH, zone.y, EDGE_WIDTH, CORNER_LENGTH);
  context.fillRect(zone.x, bottom - CORNER_LENGTH, EDGE_WIDTH, CORNER_LENGTH);
  context.fillRect(right - EDGE_WIDTH, bottom - CORNER_LENGTH, EDGE_WIDTH, CORNER_LENGTH);
}
function drawHillZone(context, scene) {
  const { zone, nextZone, ticksUntilMove } = scene.modeRules;
  if (!zone) return;
  const soon = ticksUntilMove <= MARKER_SOON_TICKS;
  const markerOn = !soon || Math.floor(ticksUntilMove / MARKER_FLASH_TICKS) % 2 === 0;
  if (nextZone && markerOn) {
    context.fillStyle = soon ? MARKER_SOON_COLOR : MARKER_COLOR;
    drawCorners(context, nextZone);
  }
  context.fillStyle = zoneColor(scene);
  drawDither(context, zone, Math.floor(scene.tickCount / GLOW_PULSE_TICKS) % 2);
  context.fillRect(zone.x, zone.y + zone.height - EDGE_WIDTH, zone.width, EDGE_WIDTH);
  context.fillRect(zone.x, zone.y, EDGE_WIDTH, zone.height);
  context.fillRect(zone.x + zone.width - EDGE_WIDTH, zone.y, EDGE_WIDTH, zone.height);
}

// vfx/magnet-field.js
var DOTS_PER_LINE = 3;
var DOT_SIZE = 2;
var DOT_TRAVEL_TICKS = 18;
function centerOf(player) {
  return { x: player.x + player.width / 2, y: player.y + player.height / 2 };
}
function drawMagnetField(context, scene) {
  for (const puller of scene.players) {
    if (puller.magnetTicksRemaining <= 0 || puller.inWater) continue;
    const to = centerOf(puller);
    context.fillStyle = puller.color;
    for (const target of scene.players) {
      if (target === puller || target.inWater) continue;
      const from = centerOf(target);
      for (let dot = 0; dot < DOTS_PER_LINE; dot++) {
        const progress = (scene.tickCount / DOT_TRAVEL_TICKS + dot / DOTS_PER_LINE) % 1 * 0.8 + 0.1;
        const x = Math.round(from.x + (to.x - from.x) * progress - DOT_SIZE / 2);
        const y = Math.round(from.y + (to.y - from.y) * progress - DOT_SIZE / 2);
        context.fillRect(x, y, DOT_SIZE, DOT_SIZE);
      }
    }
  }
}

// vfx/confetti.js
var CONFETTI_SEED = 11;
var RAIN_TICKS = 300;
var PIECES_PER_TICK = 2;
var FALL_SPEED_MIN = 0.6;
var FALL_SPEED_RANGE = 0.8;
var SWAY_PIXELS = 3;
var SWAY_PERIOD_TICKS2 = 40;
var FLIP_TICKS = 6;
var LIFETIME_TICKS2 = 420;
var WHITE_EVERY = 4;
var WHITE_COLOR2 = "#ffffff";
var Confetti = class {
  constructor() {
    this.random = new SeededRandom(CONFETTI_SEED);
    this.pieces = [];
    this.color = null;
    this.rainTicksRemaining = 0;
    this.spawnCount = 0;
  }
  attach(events, getPlayers) {
    events.on("match-won", ({ playerId }) => {
      const winner = getPlayers().find((player) => player.id === playerId);
      if (!winner) return;
      this.color = winner.outlineColor ?? winner.color;
      this.rainTicksRemaining = RAIN_TICKS;
    });
    events.on("match-started", () => {
      this.pieces = [];
      this.rainTicksRemaining = 0;
    });
  }
  update() {
    if (this.rainTicksRemaining > 0) {
      this.rainTicksRemaining--;
      for (let index = 0; index < PIECES_PER_TICK; index++) this.addPiece();
    }
    for (const piece of this.pieces) {
      piece.age++;
      piece.y += piece.fallSpeed;
    }
    this.pieces = this.pieces.filter((piece) => piece.age < LIFETIME_TICKS2);
  }
  addPiece() {
    this.spawnCount++;
    this.pieces.push({
      x: this.random.next() * SCREEN_WIDTH,
      y: -4 - this.random.next() * 20,
      fallSpeed: FALL_SPEED_MIN + this.random.next() * FALL_SPEED_RANGE,
      swayOffsetTicks: Math.floor(this.random.next() * SWAY_PERIOD_TICKS2),
      color: this.spawnCount % WHITE_EVERY === 0 ? WHITE_COLOR2 : this.color,
      age: 0
    });
  }
  render(context) {
    for (const piece of this.pieces) {
      const swayPhase = (piece.age + piece.swayOffsetTicks) % SWAY_PERIOD_TICKS2 / SWAY_PERIOD_TICKS2;
      const sway = Math.round(Math.sin(swayPhase * Math.PI * 2) * SWAY_PIXELS);
      const faceOn = Math.floor((piece.age + piece.swayOffsetTicks) / FLIP_TICKS) % 2 === 0;
      context.fillStyle = piece.color;
      context.fillRect(Math.round(piece.x) + sway, Math.round(piece.y), faceOn ? 2 : 1, 2);
    }
  }
};

// vfx/crate-openings.js
var OPENING_TICKS = 18;
var ICON_RISE_PIXELS = 14;
var ICON_SPIN_PERIOD_TICKS = 12;
var ICON_MIN_WIDTH = 2;
var PLANKS = [
  { x: -8, y: -10, speedX: -1.6, speedY: -3.6, width: 14, height: 4 },
  { x: 0, y: -10, speedX: 1.4, speedY: -3.9, width: 12, height: 4 },
  { x: -12, y: -6, speedX: -2.8, speedY: -2.4, width: 4, height: 14 },
  { x: 8, y: -6, speedX: 2.7, speedY: -2.6, width: 4, height: 12 },
  { x: -6, y: 4, speedX: -2, speedY: -1.5, width: 12, height: 4 },
  { x: 2, y: 4, speedX: 2.2, speedY: -1.7, width: 10, height: 4 }
];
var PLANK_GRAVITY = 0.3;
var PLANK_TURN_TICKS = 6;
var BREAK_TICKS = 34;
var PLANK_COLORS = { outline: "#3e2731", wood: "#b86f50", light: "#e4a672" };
var GOLDEN_PLANK_COLORS = { outline: "#3e2731", wood: "#feae34", light: "#fee761" };
var DUST_SPOTS = [
  [-12, -12, -1, -1],
  [12, -12, 1, -1],
  [-12, 10, -1, 0],
  [12, 10, 1, 0],
  [0, 12, 0, 0]
];
var DUST_TICKS = 16;
var ICON_CANVAS_SIZE = CARD_ICON_WIDTH + CARD_ICON_OUTLINE_MARGIN * 2;
function spinningIconWidth(age) {
  const turn = Math.abs(Math.cos(age * Math.PI / ICON_SPIN_PERIOD_TICKS));
  return Math.max(ICON_MIN_WIDTH, Math.round(ICON_CANVAS_SIZE * turn));
}
var CrateOpenings = class {
  constructor() {
    this.openings = [];
    this.breaks = [];
    this.iconCanvases = /* @__PURE__ */ new Map();
  }
  attach(events, getPlayers) {
    events.on("card-picked-up", ({ playerId, cardName, golden, x, y }) => {
      if (x === void 0) return;
      const color = getPlayers().find((player) => player.id === playerId)?.color ?? "#ffffff";
      this.openings.push({ x, y, cardName, golden, color, age: 0 });
      this.breaks.push({ x, y: y + CRATE_HEIGHT / 2, golden, age: 0 });
    });
    events.on("crate-fell-in-water", ({ x, y, golden = false }) => {
      this.breaks.push({ x, y: y - CRATE_HEIGHT / 2, golden, age: 0 });
    });
  }
  update() {
    for (const opening of this.openings) opening.age++;
    this.openings = this.openings.filter((opening) => opening.age < OPENING_TICKS);
    for (const crateBreak of this.breaks) crateBreak.age++;
    this.breaks = this.breaks.filter((crateBreak) => crateBreak.age < BREAK_TICKS);
  }
  iconCanvas(cardName, color) {
    const key = `${cardName} ${color}`;
    if (!this.iconCanvases.has(key)) {
      const canvas = document.createElement("canvas");
      canvas.width = ICON_CANVAS_SIZE;
      canvas.height = CARD_ICON_HEIGHT + CARD_ICON_OUTLINE_MARGIN * 2;
      drawCardIcon(canvas.getContext("2d"), cardName, CARD_ICON_OUTLINE_MARGIN, CARD_ICON_OUTLINE_MARGIN, color);
      this.iconCanvases.set(key, canvas);
    }
    return this.iconCanvases.get(key);
  }
  render(context) {
    context.imageSmoothingEnabled = false;
    for (const crateBreak of this.breaks) {
      renderDust(context, crateBreak);
      renderPlanks(context, crateBreak);
    }
    for (const opening of this.openings) {
      const icon = this.iconCanvas(opening.cardName, opening.color);
      const width = spinningIconWidth(opening.age);
      const rise = Math.round(ICON_RISE_PIXELS * Math.min(opening.age, OPENING_TICKS / 2) / (OPENING_TICKS / 2));
      const left = Math.round(opening.x) - Math.floor(width / 2);
      const top = Math.round(opening.y) - icon.height - rise;
      context.drawImage(icon, left, top, width, icon.height);
    }
  }
};
function plankRectangles({ x, y, age }) {
  return PLANKS.map((plank) => {
    const turned = Math.floor(age / PLANK_TURN_TICKS) % 2 === 1;
    const width = turned ? plank.height : plank.width;
    const height = turned ? plank.width : plank.height;
    const centerX3 = x + plank.x + plank.width / 2 + plank.speedX * age;
    const centerY = y + plank.y + plank.height / 2 + plank.speedY * age + PLANK_GRAVITY * age * age / 2;
    return {
      x: toPixel(centerX3 - width / 2),
      y: toPixel(centerY - height / 2),
      width,
      height
    };
  });
}
function renderPlanks(context, crateBreak) {
  const colors = crateBreak.golden ? GOLDEN_PLANK_COLORS : PLANK_COLORS;
  for (const { x, y, width, height } of plankRectangles(crateBreak)) {
    context.fillStyle = colors.outline;
    context.fillRect(x, y, width, height);
    context.fillStyle = colors.wood;
    context.fillRect(x + 1, y + 1, width - 2, height - 2);
    context.fillStyle = colors.light;
    context.fillRect(x + 1, y + 1, width - 2, 1);
  }
}
function renderDust(context, { x, y, age }) {
  if (age >= DUST_TICKS) return;
  const size = age < DUST_TICKS / 2 ? 4 : 2;
  const spread = Math.floor(age / 2);
  context.fillStyle = RAMPS.dust[Math.floor(age / DUST_TICKS * RAMPS.dust.length)];
  for (const [offsetX, offsetY, directionX, directionY] of DUST_SPOTS) {
    context.fillRect(
      toPixel(x + offsetX + directionX * spread - size / 2),
      toPixel(y + offsetY + directionY * spread - size / 2 - Math.floor(age / 4)),
      size,
      size
    );
  }
}

// vfx/wrap-puff.js
var FADE_TICKS = 18;
var PUFF_WIDTH = PLAYER_WIDTH + 16;
var PUFF_HEIGHT = PLAYER_HEIGHT + 16;
var PUFF_RING_THICKNESS = 6;
var WrapPuffTracker = class {
  constructor() {
    this.puffs = [];
  }
  attach(events, getPlayers, getTickCount) {
    events.on("player-wrapped", ({ playerId, x, y }) => {
      const player = getPlayers().find((candidate) => candidate.id === playerId);
      if (player) this.puffs.push({ x, y, color: player.color, spawnTick: getTickCount() });
    });
  }
  // Also drops puffs whose fade has finished, so the list never grows unbounded.
  activePuffs(currentTick) {
    this.puffs = this.puffs.filter((puff) => currentTick - puff.spawnTick < FADE_TICKS);
    return this.puffs;
  }
};
function drawRing(context, x, y) {
  context.fillRect(x, y, PUFF_WIDTH, PUFF_RING_THICKNESS);
  context.fillRect(x, y + PUFF_HEIGHT - PUFF_RING_THICKNESS, PUFF_WIDTH, PUFF_RING_THICKNESS);
  context.fillRect(x, y + PUFF_RING_THICKNESS, PUFF_RING_THICKNESS, PUFF_HEIGHT - 2 * PUFF_RING_THICKNESS);
  context.fillRect(
    x + PUFF_WIDTH - PUFF_RING_THICKNESS,
    y + PUFF_RING_THICKNESS,
    PUFF_RING_THICKNESS,
    PUFF_HEIGHT - 2 * PUFF_RING_THICKNESS
  );
}
function drawWrapPuffs(context, scene) {
  for (const puff of scene.wrapPuffTracker.activePuffs(scene.tickCount)) {
    const age = scene.tickCount - puff.spawnTick;
    context.globalAlpha = 1 - age / FADE_TICKS;
    context.fillStyle = puff.color;
    const drawX = Math.round(puff.x + PLAYER_WIDTH / 2 - PUFF_WIDTH / 2);
    const drawY = Math.round(puff.y + PLAYER_HEIGHT / 2 - PUFF_HEIGHT / 2);
    drawRing(context, drawX, drawY);
  }
  context.globalAlpha = 1;
}

// scenes/versus-scene.js
var MODE_RULES = { hill: HoldTheHill, bomb: PassTheBomb };
var WINS_NEEDED = 5;
var POINT_PAUSE_TICKS = 90;
var RESTART_DELAY_TICKS = 60;
var DASH_BREAK_REACH = 1;
function rectanglesOverlap2(first, second) {
  return first.x < second.x + second.width && first.x + first.width > second.x && first.y < second.y + second.height && first.y + first.height > second.y;
}
var SUDDEN_DEATH_ROUND_TICKS = 1800;
var SUDDEN_DEATH_WARNING_TICKS = 120;
var SUDDEN_DEATH_RISE_TICKS = 1200;
var CRATE_RESPAWN_TICKS = 180;
var CRATE_SPAWN_DELAY_TICKS = CRATE_RESPAWN_TICKS - CRATE_WARNING_TICKS;
var VersusScene = class {
  constructor({
    level,
    startInFightPhase = false,
    seed = Date.now(),
    players = DEFAULT_JOINED_PLAYERS,
    sprites = {},
    levels = [],
    heat = false,
    mode = "knockout"
  } = {}) {
    this.touchLayout = touchLayoutForPlayers(players);
    this.joinedPlayers = players;
    this.computerPlayers = players.filter((player) => player.computer).map((player) => new ComputerPlayer(player.id, players.indexOf(player)));
    this.characterByPlayerId = Object.fromEntries(players.map(({ id, character }) => [id, character]));
    this.sprites = sprites;
    this.levels = levels;
    this.heatEnabled = heat;
    this.mode = mode;
    const ModeRules = MODE_RULES[mode];
    this.modeRules = ModeRules ? new ModeRules() : null;
    this.events = new EventEmitter();
    this.random = new SeededRandom(seed);
    this.entityGroups = new EntityGroups();
    this.breakableArena = new BreakableArena({ level, entityGroups: this.entityGroups, events: this.events });
    this.level = level;
    this.suddenDeathRisePerTick = (level.waterLineY - level.suddenDeathLineY) / SUDDEN_DEATH_RISE_TICKS;
    this.waterLineY = level.waterLineY;
    this.backgroundDrawn = false;
    this.winsNeeded = WINS_NEEDED;
    this.wins = {};
    for (const { id } of players) this.wins[id] = 0;
    this.skipNextReadyPhase = startInFightPhase;
    this.recentCauseByPlayerId = /* @__PURE__ */ new Map();
    this.dashHitPairIds = /* @__PURE__ */ new Set();
    this.shoveHitIdsByShoverId = /* @__PURE__ */ new Map();
    this.shoveClashPairIds = /* @__PURE__ */ new Set();
    this.roundNumber = 0;
    this.activeModifierId = null;
    this.pendingModifierId = null;
    this.modifierPickerId = null;
    this.modifierOptionIds = [];
    this.modifierHighlight = 0;
    this.modifierJumpHeld = false;
    this.ticksUntilBananaDrop = 0;
    this.goldenCrateSpawned = false;
    this.tickCount = 0;
    this.screenShake = new ScreenShake();
    this.screenShake.attach(this.events);
    this.seaRipple = new SeaRipple();
    this.seaRipple.attach(this.events, () => this.players);
    this.seaRipple.attachCrates(this.events);
    this.particles = new Particles();
    this.particles.attach(this.events, {
      getPlayers: () => this.players
    });
    this.splashes = new Splashes();
    this.splashes.attach(this.events, { getPlayers: () => this.players, getWaterLineY: () => this.waterLineY });
    this.splashes.attachCrates(this.events);
    this.callouts = new Callouts();
    this.callouts.attach(this.events, {
      getPlayers: () => this.players,
      getTickCount: () => this.tickCount
    });
    this.matchStats = new MatchStats(Object.keys(this.wins));
    this.matchStats.attach(this.events, () => this.phase === "fight");
    this.winPips = new WinPips();
    this.winPips.attach(this.events, () => this.tickCount);
    this.playerEyes = new PlayerEyes();
    this.playerEyes.attach(this.events, () => this.players);
    this.characterAnimations = new CharacterAnimations(sprites?.characterPoses);
    this.characterAnimations.attach(
      () => this.players,
      () => this.phase === "point" || this.phase === "match" ? this.winnerId : null
    );
    this.confetti = new Confetti();
    this.confetti.attach(this.events, () => this.players);
    this.crateOpenings = new CrateOpenings();
    this.crateOpenings.attach(this.events, () => this.players);
    this.blastClouds = new BlastClouds();
    this.blastClouds.attach(
      this.events,
      () => this.players,
      () => this.tickCount
    );
    this.clashSparks = new ClashSparks();
    this.clashSparks.attach(
      this.events,
      () => this.players,
      () => this.tickCount
    );
    this.wrapPuffTracker = new WrapPuffTracker();
    this.wrapPuffTracker.attach(
      this.events,
      () => this.players,
      () => this.tickCount
    );
    this.startRound();
  }
  get players() {
    return this.entityGroups.get("players");
  }
  get blocks() {
    return this.breakableArena.blocks;
  }
  get solidCells() {
    return this.breakableArena.solidCells;
  }
  get brokenTiles() {
    return this.breakableArena.brokenTiles;
  }
  get openTops() {
    return this.breakableArena.openTops;
  }
  removeSolidCell(column, row) {
    this.breakableArena.removeSolidCell(column, row);
  }
  get suddenDeathCountdownTicks() {
    return Math.max(0, (this.modeRules?.roundTicks ?? SUDDEN_DEATH_ROUND_TICKS) - this.fightTicks);
  }
  get activeModifier() {
    return ROUND_MODIFIERS[this.activeModifierId] ?? {};
  }
  startRound() {
    this.roundNumber++;
    this.activeModifierId = this.pendingModifierId;
    this.pendingModifierId = null;
    this.ticksUntilBananaDrop = this.activeModifier.bananaRainIntervalTicks ?? 0;
    this.entityGroups.clear("crates");
    this.entityGroups.clear("bouncePads");
    this.entityGroups.clear("bananaDrops");
    this.entityGroups.clear("bananas");
    this.entityGroups.clear("players");
    this.entityGroups.clear("rockets");
    this.entityGroups.clear("bombs");
    this.entityGroups.clear("iceShots");
    this.entityGroups.clear("hazards");
    for (const hazard of createHazards(this.level.hazards, { level: this.level, random: this.random }))
      this.entityGroups.add("hazards", hazard);
    this.breakableArena.restoreBlocks();
    for (const { x, y } of this.level.bouncePads) {
      this.entityGroups.add("bouncePads", new BouncePad({ x, y, lifetimeTicks: Infinity }));
    }
    for (const { id, character } of this.joinedPlayers)
      this.entityGroups.add("players", this.createPlayer(id, character));
    this.ticksUntilCrateSpawn = this.crateSpawnDelayTicks();
    this.goldenCrateSpawned = false;
    if (this.skipNextReadyPhase) {
      this.phase = "fight";
      this.ticksRemaining = ROUND_GO_TICKS;
      this.skipNextReadyPhase = false;
    } else {
      this.phase = "ready";
      this.ticksRemaining = ROUND_COUNTDOWN_TICKS;
    }
    this.recentCauseByPlayerId.clear();
    this.winnerId = null;
    this.knockoutTicks = 0;
    this.knockoutFocusPlayerId = null;
    this.dashHitPairIds.clear();
    this.shoveHitIdsByShoverId.clear();
    this.shoveClashPairIds.clear();
    this.waterLineY = this.level.waterLineY;
    this.fightTicks = 0;
    this.suddenDeathPhase = "none";
    this.modeRules?.startRound(this);
    this.events.emit("round-started", {});
    if (isMatchPoint(this.wins, this.winsNeeded)) this.events.emit("match-point", {});
    if (this.phase === "ready")
      this.events.emit("countdown-beat", { count: ROUND_COUNTDOWN_TICKS / ROUND_COUNTDOWN_BEAT_TICKS });
  }
  createPlayer(id, character) {
    const { x, y, facing } = this.level.spawns.find((spawn) => spawn.id === id);
    return new Player({
      id,
      character,
      spawnX: x,
      spawnY: y,
      facing,
      heatEnabled: this.heatEnabled,
      gravityMultiplier: this.activeModifier.gravityMultiplier,
      groundAccelerationMultiplier: this.activeModifier.groundAccelerationMultiplier,
      outlineColor: PLAYERS.find((spawn) => spawn.id === id).color
    });
  }
  // A fresh player at their own spawn, in the same seat so every loop over players keeps its order.
  respawnPlayer(player) {
    const players = this.players;
    const respawned = this.createPlayer(player.id, player.character);
    players[players.indexOf(player)] = respawned;
    this.events.emit("player-respawned", {
      playerId: player.id,
      x: respawned.x + respawned.width / 2,
      y: respawned.y + respawned.height
    });
  }
  startNextRound() {
    if ((this.roundNumber + 1) % MODIFIER_EVERY_N_ROUNDS === 0) this.beginModifierPick();
    else this.startRound();
  }
  beginModifierPick() {
    const modifierIds = Object.keys(ROUND_MODIFIERS);
    const [firstOptionId] = modifierIds.splice(Math.floor(this.random.next() * modifierIds.length), 1);
    const secondOptionId = modifierIds[Math.floor(this.random.next() * modifierIds.length)];
    this.modifierOptionIds = [firstOptionId, secondOptionId];
    this.modifierPickerId = this.joinedPlayers.reduce(
      (trailing, candidate) => this.wins[candidate.id] < this.wins[trailing.id] ? candidate : trailing
    ).id;
    this.modifierHighlight = 0;
    this.modifierJumpHeld = true;
    this.phase = "modifier";
    this.ticksRemaining = MODIFIER_PICK_TICKS;
    this.events.emit("modifier-pick-started", { playerId: this.modifierPickerId, optionIds: this.modifierOptionIds });
  }
  // Only the picking player's input counts.
  updateModifierPick(inputByPlayerId) {
    const input = inputByPlayerId?.[this.modifierPickerId];
    if (input?.left && !input.right) this.modifierHighlight = 0;
    if (input?.right && !input.left) this.modifierHighlight = 1;
    const jumpPressed = Boolean(input?.jump);
    const confirmed = jumpPressed && !this.modifierJumpHeld;
    this.modifierJumpHeld = jumpPressed;
    if (!confirmed && this.ticksRemaining > 0) return;
    this.pendingModifierId = this.modifierOptionIds[this.modifierHighlight];
    this.events.emit("modifier-picked", { playerId: this.modifierPickerId, modifierId: this.pendingModifierId });
    this.startRound();
  }
  crateSpawnDelayTicks() {
    return Math.round(CRATE_SPAWN_DELAY_TICKS * (this.activeModifier.crateDelayMultiplier ?? 1));
  }
  update(inputByPlayerId) {
    if (this.computerPlayers.length > 0) {
      inputByPlayerId = { ...inputByPlayerId };
      for (const computer of this.computerPlayers) inputByPlayerId[computer.playerId] = computer.inputFor(this);
    }
    this.tickCount++;
    this.ticksRemaining--;
    if (this.knockoutTicks > 0) this.knockoutTicks++;
    const worldSteps = this.phase !== "knockout" || this.knockoutTicks % KNOCKOUT_SLOWMO_STEP_INTERVAL === 0;
    if (worldSteps) {
      this.screenShake.update();
      this.seaRipple.update();
      this.particles.update();
      this.splashes.update();
      this.playerEyes.update();
      this.characterAnimations.update();
      this.confetti.update();
      this.crateOpenings.update();
    }
    switch (this.phase) {
      case "ready":
        if (this.ticksRemaining <= 0) {
          this.phase = "fight";
          this.ticksRemaining = ROUND_GO_TICKS;
          this.events.emit("countdown-beat", { count: 0 });
        } else if (this.ticksRemaining % ROUND_COUNTDOWN_BEAT_TICKS === 0) {
          this.events.emit("countdown-beat", { count: this.ticksRemaining / ROUND_COUNTDOWN_BEAT_TICKS });
        }
        break;
      case "fight":
        this.fightTicks++;
        this.updateSuddenDeath();
        this.updatePlayers(inputByPlayerId);
        this.updateHazards();
        updateCardItems(this);
        this.updateCrates();
        this.modeRules?.update(this);
        this.checkRoundEnd();
        break;
      case "knockout":
        if (worldSteps) {
          this.updatePlayers(null);
          updateFlyingCardItems(this);
        }
        if (this.ticksRemaining <= 0) this.endRound();
        break;
      case "point":
        this.updatePlayers(null);
        updateFlyingCardItems(this);
        if (this.ticksRemaining <= 0) this.startNextRound();
        break;
      case "modifier":
        this.updateModifierPick(inputByPlayerId);
        break;
      case "match":
        this.updatePlayers(null);
        updateFlyingCardItems(this);
        break;
    }
  }
  updateSuddenDeath() {
    const countdownTicks = this.suddenDeathCountdownTicks;
    if (countdownTicks === TIME_LOW_SECONDS * TICK_RATE) this.events.emit("round-time-low", {});
    if (countdownTicks > 0 && countdownTicks <= TIMER_URGENT_SECONDS * TICK_RATE && countdownTicks % TICK_RATE === 0) {
      this.events.emit("timer-ticked", { secondsRemaining: countdownTicks / TICK_RATE });
    }
    if (this.mode === "hill") return;
    if (this.suddenDeathPhase === "none" && this.fightTicks >= SUDDEN_DEATH_ROUND_TICKS) {
      this.suddenDeathPhase = "warning";
      this.events.emit("sudden-death-started", {});
    } else if (this.suddenDeathPhase === "warning" && this.fightTicks >= SUDDEN_DEATH_ROUND_TICKS + SUDDEN_DEATH_WARNING_TICKS) {
      this.suddenDeathPhase = "rising";
    }
    if (this.suddenDeathPhase === "rising") {
      this.waterLineY = Math.max(this.level.suddenDeathLineY, this.waterLineY - this.suddenDeathRisePerTick);
    }
  }
  updatePlayers(inputByPlayerId) {
    const platforms = this.entityGroups.get("platforms");
    for (const player of this.players) {
      const wasOnGround = player.onGround;
      const fallSpeed = player.velocityY;
      player.update(inputByPlayerId ? inputByPlayerId[player.id] : null, platforms);
      const feet = { playerId: player.id, x: player.x + player.width / 2, y: player.y + player.height };
      if (player.ticksSinceJump === 0) this.events.emit("player-jumped", feet);
      if (player.springJumped) this.events.emit("spring-jumped", feet);
      if (player.onGround && !wasOnGround && fallSpeed >= HARD_LANDING_SPEED) this.events.emit("player-landed", feet);
      if (player.playedCardName) {
        this.events.emit("card-played", { playerId: player.id, cardName: player.playedCardName });
        if (player.playedCardName === "rocket") spawnRocket(this, player);
        if (player.playedCardName === "bouncePad") spawnBouncePad(this, player);
        if (player.playedCardName === "bomb") spawnBomb(this, player);
        if (player.playedCardName === "banana") spawnBanana(this, player);
        if (player.playedCardName === "freeze") spawnIceShot(this, player);
        if (player.playedCardName === "magnet") startMagnet(this, player);
      }
      if (player.shoveJustFullyCharged) this.events.emit("shove-fully-charged", { playerId: player.id });
      if (player.shoveCharging && player.shoveChargeTicks > SHOVE_WINDUP_TICKS && player.shoveChargeTicks < SHOVE_MAX_CHARGE_TICKS && player.shoveChargeTicks % SHOVE_CHARGE_REPORT_INTERVAL_TICKS === 0) {
        const charge = (player.shoveChargeTicks - SHOVE_WINDUP_TICKS) / (SHOVE_MAX_CHARGE_TICKS - SHOVE_WINDUP_TICKS);
        this.events.emit("shove-charging", { playerId: player.id, charge });
      }
      if (player.shoveJustStarted) {
        this.shoveHitIdsByShoverId.set(player.id, /* @__PURE__ */ new Set());
        const hitZone = player.shoveHitZone;
        this.breakableArena.breakBlocksWhere((block) => blockOverlaps(block, hitZone));
      }
      if (player.dashTicksRemaining > 0 && !player.inWater) {
        const reachedBody = {
          x: player.x - DASH_BREAK_REACH,
          y: player.y,
          width: player.width + 2 * DASH_BREAK_REACH,
          height: player.height
        };
        this.breakableArena.breakBlocksWhere((block) => blockOverlaps(block, reachedBody));
      }
      if (!player.inWater && player.y + player.height >= this.waterLineY) {
        const fallSpeed2 = player.velocityY;
        player.startSinking();
        const lastKnockout = this.players.filter((candidate) => !candidate.inWater).length <= 1;
        this.events.emit("player-fell-in-water", {
          playerId: player.id,
          fallSpeed: fallSpeed2,
          splashTier: splashTierFor(fallSpeed2, lastKnockout),
          cause: this.recentCauseOf(player.id),
          secondsRemaining: this.suddenDeathPhase === "none" ? this.suddenDeathCountdownTicks / TICK_RATE : null
        });
      }
      this.wrapPlayerAroundScreen(player);
    }
    resolveShoveClashes(this);
    for (const shover of this.players) {
      if (!shover.isShoveActive) continue;
      resolveShoveHit({
        events: this.events,
        players: this.players,
        shover,
        alreadyHitIds: this.shoveHitIdsByShoverId.get(shover.id)
      });
      const hitZone = shover.shoveHitZone;
      this.popCrateParachute((bounds) => rectanglesOverlap2(bounds, hitZone), shover.facing, "shove");
      const crate = this.entityGroups.get("crates")[0];
      if (crate) {
        resolveShoveHitOnCrate({
          events: this.events,
          crate,
          shover,
          alreadyHitIds: this.shoveHitIdsByShoverId.get(shover.id)
        });
      }
    }
    resolvePlayerCollisions(this);
  }
  recordCause(playerId, cause) {
    this.recentCauseByPlayerId.set(playerId, { cause, tick: this.tickCount });
  }
  // 'rocket' or 'banana' when one of them hit the player in the last CALLOUT_CAUSE_TICKS ticks, otherwise null.
  recentCauseOf(playerId) {
    const recent = this.recentCauseByPlayerId.get(playerId);
    return recent && this.tickCount - recent.tick <= CALLOUT_CAUSE_TICKS ? recent.cause : null;
  }
  updateHazards() {
    for (const hazard of this.entityGroups.get("hazards")) hazard.update(this);
  }
  resolveBlast(blastCenterX, blastCenterY) {
    const crate = this.entityGroups.get("crates")[0];
    const crateVelocityX = crate ? crateSlideVelocity(crate, blastCenterX, blastCenterY, BLAST_SLIDE_SPEED) : 0;
    if (crateVelocityX !== 0) crate.slide(crateVelocityX);
    const knockedPlayerIds = knockBackPlayersInBlast(this.players, blastCenterX, blastCenterY);
    this.breakableArena.breakBlocksWhere((block) => blockIsInBlast(block, blastCenterX, blastCenterY));
    if (crate) {
      this.popCrateParachute(
        (bounds) => blastReaches(bounds, blastCenterX, blastCenterY),
        crate.x + crate.width / 2 - blastCenterX,
        "blast"
      );
    }
    return knockedPlayerIds;
  }
  // Pass the bomb's fuse ran out on this player: they are out, and the blast knocks back anyone near.
  blowUpPlayer(player) {
    player.blowUp();
    const blastCenterX = player.x + player.width / 2;
    const blastCenterY = player.y + player.height / 2;
    const playerIds = this.resolveBlast(blastCenterX, blastCenterY);
    this.events.emit("player-blown-up", { playerId: player.id });
    this.events.emit("bomb-exploded", { x: blastCenterX, y: blastCenterY, playerIds, strength: BLAST_STRENGTH });
  }
  updateCrates() {
    const crate = this.entityGroups.get("crates")[0];
    if (!crate) {
      this.ticksUntilCrateSpawn--;
      if (this.ticksUntilCrateSpawn <= 0) this.spawnCrate();
      return;
    }
    crate.update(this.entityGroups.get("platforms"));
    wrapAroundScreen(crate);
    if (crate.y + crate.height >= this.waterLineY) {
      this.events.emit("crate-fell-in-water", {
        x: crate.x + crate.width / 2,
        y: this.waterLineY,
        golden: crate.golden
      });
      this.entityGroups.remove("crates", crate);
      this.scheduleNextCrate();
      return;
    }
    if (crate.isFalling) this.checkCratePickup(crate);
  }
  // Pops the falling crate's parachute when `isHit` says the hit reaches it. The canopy flutters off toward `directionX`.
  popCrateParachute(isHit, directionX, cause) {
    const crate = this.entityGroups.get("crates")[0];
    const bounds = crate?.parachuteBounds;
    if (!bounds || !isHit(bounds)) return;
    crate.popParachute(directionX, this.entityGroups.get("platforms"));
    this.events.emit("crate-parachute-popped", {
      x: bounds.x + bounds.width / 2,
      y: bounds.y + bounds.height / 2,
      cause
    });
  }
  // The landing spot and the card both come from the scene's seeded random, so the same seed
  // always drops the same crates in the same places.
  spawnCrate() {
    const openTops = this.openTops.filter((openTop2) => openTop2.y < this.waterLineY);
    if (openTops.length === 0) return;
    const openTop = openTops[Math.floor(this.random.next() * openTops.length)];
    const cardName = crateCardFor(this.random.next());
    const x = openTop.x + this.random.next() * (openTop.width - CRATE_WIDTH);
    const y = openTop.y - CRATE_HEIGHT;
    const golden = !this.goldenCrateSpawned && this.fightTicks >= GOLDEN_CRATE_AFTER_TICKS;
    if (golden) this.goldenCrateSpawned = true;
    const crate = new Crate({ x, y, cardName, golden });
    crate.predictLanding(this.entityGroups.get("platforms"));
    this.entityGroups.add("crates", crate);
  }
  scheduleNextCrate() {
    this.ticksUntilCrateSpawn = this.crateSpawnDelayTicks();
  }
  checkCratePickup(crate) {
    for (const player of this.players) {
      if (!player.overlaps(crate)) continue;
      if (!player.receiveCard(crate.cardName, crate.golden ? GOLDEN_PICKUP_USES : PICKUP_USES)) continue;
      this.events.emit("card-picked-up", {
        playerId: player.id,
        cardName: crate.cardName,
        golden: crate.golden,
        x: crate.x + crate.width / 2,
        y: crate.y
      });
      this.entityGroups.remove("crates", crate);
      this.scheduleNextCrate();
      return;
    }
  }
  wrapPlayerAroundScreen(player) {
    if (!wrapAroundScreen(player)) return;
    this.events.emit("player-wrapped", { playerId: player.id, x: player.x, y: player.y });
  }
  checkRoundEnd() {
    if (this.mode === "hill") {
      if (this.suddenDeathCountdownTicks === 0) this.awardRound(this.modeRules.winnerId());
      return;
    }
    const standingPlayers = this.players.filter((player) => !player.inWater);
    if (standingPlayers.length > 1) return;
    this.phase = "knockout";
    this.ticksRemaining = KNOCKOUT_SLOWMO_TICKS;
    this.knockoutTicks = 1;
    this.knockoutFocusPlayerId = this.players.find((player) => player.inWater)?.id ?? null;
    const lastStanding = standingPlayers[0];
    if (lastStanding && this.wins[lastStanding.id] + 1 >= this.winsNeeded)
      this.events.emit("final-knockout", { playerId: lastStanding.id });
  }
  endRound() {
    const standingPlayers = this.players.filter((player) => !player.inWater);
    this.awardRound(standingPlayers[0]?.id ?? null);
  }
  // A null winner is a draw.
  awardRound(winnerId) {
    this.phase = "point";
    this.ticksRemaining = POINT_PAUSE_TICKS;
    if (!winnerId) return;
    this.winnerId = winnerId;
    this.wins[this.winnerId]++;
    this.events.emit("round-won", { playerId: this.winnerId, wins: this.wins[this.winnerId] });
    if (this.wins[this.winnerId] >= this.winsNeeded) {
      const winner = this.players.find((player) => player.id === this.winnerId);
      this.events.emit("match-won", { playerId: this.winnerId, characterName: winner.character.name });
      this.phase = "match";
      this.ticksRemaining = RESTART_DELAY_TICKS;
    }
  }
  startNewMatch() {
    for (const id in this.wins) this.wins[id] = 0;
    this.matchStats.reset();
    this.roundNumber = 0;
    this.pendingModifierId = null;
    this.events.emit("match-started", {});
    this.startRound();
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context) => drawArenaBackground(context, this.level.background));
      this.backgroundDrawn = true;
    }
    renderer.shakeOffset = this.screenShake.offset;
    renderer.zoom = knockoutZoom(this);
    renderer.seaRippleBytes = this.seaRipple.toBytes();
    renderer.clearGameLayer();
    drawClouds(renderer.gameContext, this.level.background, this.tickCount);
    drawArenaMotion(renderer.gameContext, this.level.background, this.tickCount);
    for (const tile of this.level.tiles) {
      if (!this.brokenTiles.has(tile))
        renderer.gameContext.drawImage(this.level.tileSprites[tile.name], tile.x, tile.y);
    }
    if (this.mode === "hill") drawHillZone(renderer.gameContext, this);
    drawWrapPuffs(renderer.gameContext, this);
    drawParticles(renderer.gameContext, this, "behind", renderer.glowContext);
    this.entityGroups.renderAll(renderer.gameContext, {
      sprites: this.sprites,
      playerEyes: this.playerEyes,
      characterAnimations: this.characterAnimations,
      glowContext: renderer.glowContext,
      arenaName: this.level.background
    });
    for (const player of this.players) player.renderLandedShovel(renderer.gameContext, this.sprites);
    this.crateOpenings.render(renderer.gameContext);
    if (this.mode === "bomb") drawHeldBomb(renderer.gameContext, this);
    drawMagnetField(renderer.gameContext, this);
    drawSplashes(renderer.gameContext, this);
    drawParticles(renderer.gameContext, this, "front", renderer.glowContext);
    drawBlastClouds(renderer.gameContext, this, renderer.glowContext);
    drawClashSparks(renderer.gameContext, this);
    drawHeldCardIcons(renderer.gameContext, this);
    drawPlayerTags(renderer.gameContext, this);
    renderer.clearUiLayer();
    drawHud(renderer.uiContext, this);
    drawRoundIntro(renderer.uiContext, this);
    drawModifierPick(renderer.uiContext, this);
    this.callouts.draw(renderer.uiContext, this.tickCount, renderer.zoom, this.waterLineY);
    this.confetti.render(renderer.uiContext);
  }
};

// scenes/level-select-scene.js
var MAX_CARDS_PER_ROW = 4;
var TITLE_GAP5 = 10;
var PROMPT_GAP = 8;
var HINT_GAP7 = 8;
var HINTS_HEIGHT = HINT_ROW_HEIGHT + KEYCAP_HEIGHT;
var HINTS_WIDTH2 = 360;
var TILE_GAP_X = 16;
var TILE_GAP_Y = 8;
var TILE_BORDER = 2;
var TILE_BORDER_COLOR = "#3e2731";
var OUTLINE_COLOR10 = "#3e2731";
var SELECTED_LIFT = 2;
var CAPTION_HEIGHT = 10;
var TEXT_GLYPH_HEIGHT2 = 5;
var CAPTION_COLOR = "#c0cbdc";
var DIM_COLOR = "#181425";
var DIM_ALPHA = 0.4;
var BADGE_MARGIN = 4;
var RANDOM_LABEL = "Random";
var RANDOM_MARK_SCALE = 6;
var RANDOM_MARK_TOP_Y = 14;
var RANDOM_MARK_COLOR = "#5a6988";
var STATUS_OFFSETS_X = { 1: [0], 2: [-148, 148], 3: [-200, 0, 200], 4: [-240, -80, 80, 240] };
var HINT_ROWS = seatHintRows("Vote");
var SELECTED_COLOR3 = "#feae34";
var REVEAL_TICKS = 60;
var REVEAL_FLASH_TICKS = 6;
var BADGE_EYES = EYE_STIFFNESSES.map((stiffness) => new GooglyEye(stiffness));
var LevelSelectScene = class {
  // computerPlayerIds are the seats computer players fill: they play the match but do not vote.
  constructor({
    sceneManager,
    levels,
    characterByPlayerId,
    computerPlayerIds = [],
    sprites = {},
    seed = Date.now(),
    mode = "knockout"
  }) {
    this.sceneManager = sceneManager;
    this.events = new EventEmitter();
    this.musicTrackName = "menu";
    this.levels = levels;
    this.characterByPlayerId = characterByPlayerId;
    this.computerPlayerIds = computerPlayerIds;
    this.sprites = sprites;
    this.seed = seed;
    this.mode = mode;
    this.waterLineY = NO_WATER_LINE_Y;
    this.backgroundDrawn = false;
    this.menuInput = null;
    this.cursorByPlayerId = {};
    this.lockedByPlayerId = {};
    this.voters = PLAYERS.filter((spawn) => spawn.id in characterByPlayerId && !computerPlayerIds.includes(spawn.id));
    for (const spawn of this.voters) {
      this.cursorByPlayerId[spawn.id] = levels.length;
      this.lockedByPlayerId[spawn.id] = false;
    }
    this.pickedLevel = null;
    this.revealTicksRemaining = 0;
    this.menuMotion = new MenuMotion();
  }
  update(inputByPlayerId) {
    this.menuMotion.update();
    if (this.pickedLevel) {
      this.revealTicksRemaining--;
      if (this.revealTicksRemaining <= 0) this.startMatch();
      return;
    }
    if (!this.menuInput) {
      this.menuInput = new MenuInput(inputByPlayerId);
      return;
    }
    const pressesByPlayerId = this.menuInput.pressesByPlayerId(inputByPlayerId);
    for (const spawn of this.voters) {
      const presses = pressesByPlayerId[spawn.id];
      if (!presses) continue;
      if (presses.back) {
        if (this.stepBack(spawn.id)) return;
        continue;
      }
      if (this.lockedByPlayerId[spawn.id]) continue;
      const step = (presses.right ? 1 : 0) - (presses.left ? 1 : 0);
      if (step !== 0) {
        this.cursorByPlayerId[spawn.id] = wrapMenuIndex(this.cursorByPlayerId[spawn.id], step, this.levels.length + 1);
        this.events.emit("menu-moved", { playerId: spawn.id });
      }
      if (presses.confirm) {
        this.lockedByPlayerId[spawn.id] = true;
        this.events.emit("menu-selected", { playerId: spawn.id });
      }
    }
    if (Object.values(this.lockedByPlayerId).every((locked) => locked)) {
      this.pickedLevel = this.pickLevel();
      this.revealTicksRemaining = REVEAL_TICKS;
    }
  }
  // Back takes a vote back, and with no vote to take back it returns to the mode screen. True when it left the screen.
  stepBack(playerId) {
    this.events.emit("menu-moved", { playerId });
    if (this.lockedByPlayerId[playerId]) {
      this.lockedByPlayerId[playerId] = false;
      return false;
    }
    this.sceneManager.setScene(
      new ModeSelectScene({
        sceneManager: this.sceneManager,
        levels: this.levels,
        characterByPlayerId: this.characterByPlayerId,
        computerPlayerIds: this.computerPlayerIds,
        sprites: this.sprites,
        seed: this.seed
      })
    );
    return true;
  }
  // The level with the most votes wins. A Random vote first turns into a vote for one random level, and a tie
  // between the leaders is broken at random. Every draw comes from the seed, so the same votes always pick the same level.
  pickLevel() {
    const random2 = new SeededRandom(this.seed);
    const pickIndex = (count) => Math.floor(random2.next() * count);
    const votesByLevelIndex = new Array(this.levels.length).fill(0);
    for (const cursor of Object.values(this.cursorByPlayerId)) {
      votesByLevelIndex[cursor < this.levels.length ? cursor : pickIndex(this.levels.length)]++;
    }
    const mostVotes = Math.max(...votesByLevelIndex);
    const leaders = this.levels.filter((level, index) => votesByLevelIndex[index] === mostVotes);
    return leaders[pickIndex(leaders.length)];
  }
  startMatch() {
    this.sceneManager.setScene(
      new PausableMatchScene({
        sceneManager: this.sceneManager,
        matchScene: new VersusScene({
          level: this.pickedLevel,
          seed: this.seed,
          players: PLAYERS.filter(({ id }) => id in this.characterByPlayerId).map(({ id }) => ({
            id,
            character: this.characterByPlayerId[id],
            computer: this.computerPlayerIds.includes(id)
          })),
          sprites: this.sprites,
          levels: this.levels,
          heat: gameOptions.heat,
          mode: this.mode
        })
      })
    );
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground((context) => drawLevelSelectBackground(context));
      this.backgroundDrawn = true;
    }
    renderer.clearGameLayer();
    renderer.clearUiLayer();
    drawWithMenuMotion(renderer.uiContext, this.menuMotion, () => drawLevelSelectUi(renderer.uiContext, this));
  }
};
function drawLevelSelectBackground(context) {
  context.fillStyle = MENU_BACKGROUND_COLOR;
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}
function levelSelectLayout(cardCount) {
  const rows = Math.ceil(cardCount / MAX_CARDS_PER_ROW);
  const columns = Math.ceil(cardCount / rows);
  const tileWidth = THUMBNAIL_WIDTH + TILE_BORDER * 2;
  const tileHeight = THUMBNAIL_HEIGHT + TILE_BORDER * 2 + CAPTION_HEIGHT;
  const gridHeight = rows * tileHeight + (rows - 1) * TILE_GAP_Y;
  const blockHeight = TITLE_HEIGHT + TITLE_GAP5 + SELECTED_LIFT + gridHeight + PROMPT_GAP + TEXT_GLYPH_HEIGHT2 + HINT_GAP7 + HINTS_HEIGHT;
  const titleY = Math.floor((SCREEN_HEIGHT - blockHeight) / 2);
  const gridTopY = titleY + TITLE_HEIGHT + TITLE_GAP5 + SELECTED_LIFT;
  const promptY = gridTopY + gridHeight + PROMPT_GAP;
  const hintY = promptY + TEXT_GLYPH_HEIGHT2 + HINT_GAP7;
  const tiles = [];
  const bounds = [];
  for (let index = 0; index < cardCount; index++) {
    const row = Math.floor(index / columns);
    const cardsInRow = Math.min(columns, cardCount - row * columns);
    const rowWidth = cardsInRow * tileWidth + (cardsInRow - 1) * TILE_GAP_X;
    const boundsX = (SCREEN_WIDTH - rowWidth) / 2 + index % columns * (tileWidth + TILE_GAP_X);
    const boundsY = gridTopY + row * (tileHeight + TILE_GAP_Y);
    tiles.push({ x: boundsX + TILE_BORDER, y: boundsY + TILE_BORDER });
    bounds.push({ x: boundsX, y: boundsY - SELECTED_LIFT, width: tileWidth, height: tileHeight + SELECTED_LIFT });
  }
  return { rows, columns, tiles, bounds, titleY, promptY, hintY };
}
function drawFrame(context, x, y, color) {
  context.fillStyle = color;
  const width = THUMBNAIL_WIDTH + TILE_BORDER * 2;
  const height = THUMBNAIL_HEIGHT + TILE_BORDER * 2;
  context.fillRect(x, y, width, TILE_BORDER);
  context.fillRect(x, y + height - TILE_BORDER, width, TILE_BORDER);
  context.fillRect(x, y, TILE_BORDER, height);
  context.fillRect(x + width - TILE_BORDER, y, TILE_BORDER, height);
}
function drawTile(context, x, y, level, { selected, dimmed }) {
  const panelX = x - TILE_BORDER;
  const panelY = y - TILE_BORDER;
  drawFrame(context, panelX, panelY, selected ? SELECTED_COLOR3 : TILE_BORDER_COLOR);
  if (level) {
    context.imageSmoothingEnabled = false;
    context.drawImage(level.thumbnail, x, y);
  } else {
    drawText(context, "?", x + THUMBNAIL_WIDTH / 2, y + RANDOM_MARK_TOP_Y, {
      scale: RANDOM_MARK_SCALE,
      align: "center",
      color: RANDOM_MARK_COLOR
    });
  }
  if (dimmed) {
    context.globalAlpha = DIM_ALPHA;
    context.fillStyle = DIM_COLOR;
    context.fillRect(x, y, THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT);
    context.globalAlpha = 1;
  }
}
function drawCaption(context, x, restingY, level, selected) {
  const captionY = restingY + THUMBNAIL_HEIGHT + TILE_BORDER + Math.floor((CAPTION_HEIGHT - TEXT_GLYPH_HEIGHT2) / 2);
  const caption = level ? level.name : RANDOM_LABEL;
  drawText(context, caption, x + Math.floor((THUMBNAIL_WIDTH - measureText(caption)) / 2), captionY, {
    scale: 1,
    color: selected ? SELECTED_COLOR3 : CAPTION_COLOR,
    outlineColor: OUTLINE_COLOR10
  });
}
function drawBadge(context, x, y, seatIndex, character, sprites) {
  const offsetX = BADGE_MARGIN + FRAME_SIZE / 2;
  const isRightColumn = seatIndex % 2 === 1;
  const isBottomRow = seatIndex >= 2;
  drawCharacterBody(context, {
    sprite: sprites[character.spriteName].body,
    eyeFramePositions: character.eyeFramePositions,
    eyes: BADGE_EYES,
    centerX: isRightColumn ? x + THUMBNAIL_WIDTH - offsetX : x + offsetX,
    bottomY: isBottomRow ? y + THUMBNAIL_HEIGHT - BADGE_MARGIN : y + BADGE_MARGIN + FRAME_SIZE,
    width: FRAME_SIZE,
    height: FRAME_SIZE
  });
}
function voterPromptCenterX(voterIndex, voterCount) {
  return SCREEN_WIDTH / 2 + STATUS_OFFSETS_X[voterCount][voterIndex];
}
function drawLevelSelectUi(context, scene) {
  const cardCount = scene.levels.length + 1;
  const { tiles, titleY, promptY, hintY } = levelSelectLayout(cardCount);
  drawMenuTitle(context, "Level Select", titleY);
  const pickedIndex = scene.levels.indexOf(scene.pickedLevel);
  const flashOn = Math.floor(scene.revealTicksRemaining / REVEAL_FLASH_TICKS) % 2 === 0;
  for (let tileIndex = 0; tileIndex < cardCount; tileIndex++) {
    const playersHere = scene.voters.filter((spawn) => scene.cursorByPlayerId[spawn.id] === tileIndex);
    const isSelected = scene.pickedLevel ? tileIndex === pickedIndex : playersHere.length > 0;
    const isLit = scene.pickedLevel ? isSelected && flashOn : isSelected;
    const restingY = tiles[tileIndex].y;
    const x = tiles[tileIndex].x;
    const y = restingY - (isLit ? SELECTED_LIFT : 0);
    drawTile(context, x, y, scene.levels[tileIndex], { selected: isLit, dimmed: !isSelected });
    drawCaption(context, x, restingY, scene.levels[tileIndex], isSelected);
    for (const spawn of playersHere) {
      drawBadge(context, x, y, PLAYERS.indexOf(spawn), scene.characterByPlayerId[spawn.id], scene.sprites);
    }
  }
  if (scene.pickedLevel) return;
  scene.voters.forEach((spawn, voterIndex) => {
    const centerX3 = voterPromptCenterX(voterIndex, scene.voters.length);
    const locked = scene.lockedByPlayerId[spawn.id];
    const prompt = `${TAG_LABEL_BY_PLAYER_ID[spawn.id]} ${locked ? "Locked in!" : "Press jump to vote"}`;
    drawText(context, prompt, centerX3 - Math.floor(measureText(prompt) / 2), promptY, {
      scale: 1,
      outlineColor: OUTLINE_COLOR10,
      color: scene.characterByPlayerId[spawn.id].tagColor
    });
  });
  drawKeyHintRows(context, HINT_ROWS, { topY: hintY, width: HINTS_WIDTH2 });
}

// scenes/pausable-match-scene.js
function pauseMenuOptions(fullscreen) {
  const options = [
    { id: "resume", label: "Resume" },
    { id: "title", label: "Return to title" },
    { id: "settings", label: "Settings" }
  ];
  if (fullscreen?.supported)
    options.push({ id: "fullscreen", label: fullscreen.active ? "Fullscreen: On" : "Fullscreen: Off" });
  return options;
}
var RESULTS_MENU_OPTIONS = [
  { id: "rematch", label: "Rematch" },
  { id: "level", label: "Change level" },
  { id: "characters", label: "Change characters" }
];
var CONTROLS_MASKED_ON_RESUME = ["up", "down", "jump", "action", "confirm", "back"];
var PausableMatchScene = class {
  constructor({ sceneManager, matchScene }) {
    this.sceneManager = sceneManager;
    this.matchScene = matchScene;
    this.events = matchScene.events;
    this.musicTrackName = "match";
    this.paused = false;
    this.selectedIndex = 0;
    this.previousPauseByPlayerId = {};
    this.menuInput = new MenuInput();
    this.resultsMenuOpen = false;
    this.resultsSelectedIndex = 0;
    this.awardReveal = null;
    this.settingsMenu = null;
    this.pauseMotion = new MenuMotion({ closed: true });
    this.resultsMotion = new MenuMotion();
  }
  get pauseMenuOptions() {
    return pauseMenuOptions(this.sceneManager.fullscreen);
  }
  get waterLineY() {
    return this.matchScene.waterLineY;
  }
  get showingResults() {
    return this.matchScene.phase === "match" && this.matchScene.ticksRemaining <= 0;
  }
  update(inputByPlayerId) {
    this.pauseMotion.update();
    this.resultsMotion.update();
    const pausePressed = this.consumeFreshPress(inputByPlayerId, "pause", this.previousPauseByPlayerId);
    if (!this.paused && this.showingResults) {
      this.matchScene.update(inputByPlayerId);
      this.updateResultsMenu(inputByPlayerId);
      return;
    }
    this.resultsMenuOpen = false;
    if (this.paused) {
      if (this.settingsMenu) {
        if (this.settingsMenu.update(inputByPlayerId)) {
          this.settingsMenu = null;
          this.menuInput.hold(inputByPlayerId);
        }
        return;
      }
      this.updateMenu(inputByPlayerId);
      return;
    }
    if (pausePressed) {
      this.openMenu(inputByPlayerId);
      return;
    }
    this.matchScene.update(this.maskHeldOnResume(inputByPlayerId));
  }
  // Back resumes, like the pause button that opened the menu.
  updateMenu(inputByPlayerId) {
    const presses = this.menuInput.presses(inputByPlayerId);
    if (presses.back) {
      this.resume(inputByPlayerId);
      return;
    }
    const step = menuStep(presses);
    if (step !== 0) {
      this.selectedIndex = wrapMenuIndex(this.selectedIndex, step, this.pauseMenuOptions.length);
      this.events.emit("menu-moved", {});
    }
    if (presses.confirm) {
      this.events.emit("menu-selected", {});
      this.pauseMotion.press();
      this.confirmSelection(inputByPlayerId);
    }
  }
  // The first tick the results show only records what is held, so the jump that ended the last
  // round never confirms an option. The match keeps ticking underneath so the sinking player finishes falling.
  updateResultsMenu(inputByPlayerId) {
    if (!this.resultsMenuOpen) {
      this.resultsMenuOpen = true;
      this.resultsSelectedIndex = 0;
      this.resultsMotion = new MenuMotion();
      this.awardReveal = new AwardReveal(
        pickAwards(
          this.matchScene.matchStats,
          this.matchScene.players.map((player) => player.id)
        ),
        this.events
      );
      this.menuInput.hold(inputByPlayerId);
      return;
    }
    this.awardReveal.update();
    const presses = this.menuInput.presses(inputByPlayerId);
    const step = menuStep(presses);
    if (step !== 0) {
      this.resultsSelectedIndex = wrapMenuIndex(this.resultsSelectedIndex, step, RESULTS_MENU_OPTIONS.length);
      this.events.emit("menu-moved", {});
    }
    if (presses.confirm) {
      this.events.emit("menu-selected", {});
      this.resultsMotion.press();
      this.confirmResultsOption(inputByPlayerId);
    }
  }
  confirmResultsOption(inputByPlayerId) {
    const optionId = RESULTS_MENU_OPTIONS[this.resultsSelectedIndex].id;
    if (optionId === "rematch") {
      this.matchScene.startNewMatch();
    } else if (optionId === "level") {
      this.sceneManager.setScene(
        new LevelSelectScene({
          sceneManager: this.sceneManager,
          levels: this.matchScene.levels,
          characterByPlayerId: this.matchScene.characterByPlayerId,
          computerPlayerIds: this.matchScene.computerPlayers.map((computer) => computer.playerId),
          sprites: this.matchScene.sprites,
          seed: this.nextSeed(),
          mode: this.matchScene.mode
        })
      );
    } else if (optionId === "characters") {
      this.sceneManager.setScene(
        new PlayerSelectScene({
          sceneManager: this.sceneManager,
          levels: this.matchScene.levels,
          sprites: this.matchScene.sprites,
          seed: this.nextSeed()
        })
      );
    }
  }
  nextSeed() {
    return Math.floor(this.matchScene.random.next() * 4294967295);
  }
  // A control counts as freshly pressed the tick it goes from not held by any player to held by
  // at least one, so either player can open the menu.
  consumeFreshPress(inputByPlayerId, controlName, previousByPlayerId) {
    let pressed = false;
    for (const playerId in inputByPlayerId) {
      const isDown = !!inputByPlayerId[playerId][controlName];
      if (isDown && !previousByPlayerId[playerId]) pressed = true;
      previousByPlayerId[playerId] = isDown;
    }
    return pressed;
  }
  // Seeds the menu's held-key baseline from whatever is held right now, so a press still held from the match, like
  // the pause press itself, does not immediately act on the menu.
  openMenu(inputByPlayerId) {
    this.paused = true;
    this.selectedIndex = 0;
    this.pauseMotion = new MenuMotion();
    this.menuInput.hold(inputByPlayerId);
  }
  // Losing window focus pauses the match the same way a fresh pause press does.
  pauseForFocusLoss(inputByPlayerId = {}) {
    if (!this.paused) this.openMenu(inputByPlayerId);
  }
  // Records which of the masked controls each player is holding right now, so the match ignores
  // exactly those controls for exactly that player until they let go and press again.
  resume(inputByPlayerId = {}) {
    this.paused = false;
    this.pauseMotion.close();
    this.heldOnResumeByPlayerId = {};
    for (const playerId in inputByPlayerId) {
      const input = inputByPlayerId[playerId];
      const held = {};
      for (const control of CONTROLS_MASKED_ON_RESUME) held[control] = !!input[control];
      this.heldOnResumeByPlayerId[playerId] = held;
    }
  }
  maskHeldOnResume(inputByPlayerId) {
    if (!this.heldOnResumeByPlayerId) return inputByPlayerId;
    const maskedInput = {};
    for (const playerId in inputByPlayerId) {
      const input = inputByPlayerId[playerId];
      const held = this.heldOnResumeByPlayerId[playerId];
      if (!held) {
        maskedInput[playerId] = input;
        continue;
      }
      const maskedForPlayer = { ...input };
      for (const control of CONTROLS_MASKED_ON_RESUME) {
        if (!held[control]) continue;
        if (input[control]) maskedForPlayer[control] = false;
        else held[control] = false;
      }
      maskedInput[playerId] = maskedForPlayer;
    }
    return maskedInput;
  }
  saveSettings() {
    const storage = this.sceneManager.soundPlayer?.storage;
    if (!storage) return;
    saveSettings(storage, settings);
    saveKeyBindings(storage);
  }
  confirmSelection(inputByPlayerId) {
    const option = this.pauseMenuOptions[this.selectedIndex];
    if (option.id === "resume") {
      this.resume(inputByPlayerId);
    } else if (option.id === "settings") {
      this.settingsMenu = new SettingsMenu({
        settings,
        events: this.events,
        onChange: () => this.saveSettings(),
        initialInput: inputByPlayerId
      });
    } else if (option.id === "fullscreen") {
      this.sceneManager.fullscreen.toggle();
    } else if (option.id === "title") {
      this.sceneManager.setScene(
        new TitleScene({
          sceneManager: this.sceneManager,
          levels: this.matchScene.levels,
          sprites: this.matchScene.sprites,
          seed: this.nextSeed(),
          initialInput: inputByPlayerId
        })
      );
    }
  }
  render(renderer) {
    this.matchScene.render(renderer);
    if (!this.paused && this.showingResults)
      drawResultsMenu(renderer.uiContext, {
        matchScene: this.matchScene,
        options: RESULTS_MENU_OPTIONS,
        selectedIndex: this.resultsSelectedIndex,
        motion: this.resultsMotion,
        awardReveal: this.awardReveal
      });
    if (!this.settingsMenu && (this.paused || !this.pauseMotion.isClosed)) {
      drawPauseMenu(renderer.uiContext, {
        options: this.pauseMenuOptions,
        selectedIndex: this.selectedIndex,
        motion: this.pauseMotion
      });
    }
    this.settingsMenu?.render(renderer.uiContext);
  }
};

// levels/city-background.js
var SKY_COLOR = "#5a6988";
var FAR_COLOR = "#3a4466";
var MID_COLOR = "#3a4466";
var NEAR_COLOR = "#262b44";
var NEAR_RIM_COLOR = "#3a4466";
var WINDOW_COLOR = "#8b9bb4";
var FAR_BUILDINGS = [
  [0, 190, 40],
  [40, 150, 18],
  [62, 176, 50],
  [120, 134, 10],
  [140, 196, 60],
  [210, 118, 22],
  [240, 170, 44],
  [300, 188, 70],
  [382, 140, 12],
  [410, 176, 56],
  [472, 124, 24],
  [500, 162, 40],
  [548, 184, 50],
  [602, 146, 20],
  [622, 180, 18]
];
var MID_BUILDINGS = [
  [0, 212, 64],
  [70, 184, 30],
  [110, 232, 80],
  [196, 200, 36],
  [250, 236, 70],
  [330, 190, 40],
  [380, 226, 90],
  [480, 196, 36],
  [520, 230, 60],
  [584, 204, 56]
];
var MID_ROOFS = [
  [110, 232, 8],
  [380, 226, 9]
];
var ROOF_TOOTH = { width: 10, height: 6 };
var MID_SCAFFOLDS = [
  [150, 150, 24, 232],
  [436, 156, 22, 226]
];
var SCAFFOLD_BAY_HEIGHT = 12;
var MID_PIPES = [
  [96, 200, 206],
  [230, 332, 214],
  [458, 484, 208]
];
var PIPE_HEIGHT = 3;
var MID_WINDOWS = [
  [78, 196, 2, 3],
  [86, 210, 2, 3],
  [206, 214, 2, 3],
  [340, 204, 2, 3],
  [490, 212, 2, 3]
];
var NEAR_BUILDINGS = [
  [0, 160, 28],
  [28, 262, 60],
  [96, 278, 70],
  [170, 252, 40],
  [216, 286, 90],
  [310, 262, 50],
  [364, 290, 80],
  [448, 258, 44],
  [496, 280, 70],
  [572, 236, 30],
  [604, 176, 36]
];
var NEAR_WINDOWS = [
  [8, 176, 3, 4],
  [16, 200, 3, 4],
  [182, 266, 3, 4],
  [458, 272, 3, 4],
  [614, 190, 3, 4],
  [622, 220, 3, 4]
];
var MIST_BANDS_OVER_MID = [[232, 268, SKY_COLOR]];
var MIST_BANDS_OVER_NEAR = [[300, SCREEN_HEIGHT, FAR_COLOR]];
function fillDither2(context, left, top, width, height, color, density) {
  context.fillStyle = color;
  for (let y = top; y < top + height; y++) {
    for (let x = left; x < left + width; x++) {
      const filled = density === "half" ? (x + y) % 2 === 0 : x % 2 === 0 && y % 2 === 0;
      if (filled) context.fillRect(x, y, 1, 1);
    }
  }
}
function drawMist(context, bands) {
  for (const [top, bottom, color] of bands) {
    const middle = Math.floor((top + bottom) / 2);
    fillDither2(context, 0, top, SCREEN_WIDTH, middle - top, color, "quarter");
    fillDither2(context, 0, middle, SCREEN_WIDTH, bottom - middle, color, "half");
  }
}
function fillBuildings(context, buildings, color) {
  context.fillStyle = color;
  for (const [x, top, width] of buildings) context.fillRect(x, top, width, SCREEN_HEIGHT - top);
}
function fillRects(context, rects, color) {
  context.fillStyle = color;
  for (const [x, y, width, height] of rects) context.fillRect(x, y, width, height);
}
function drawLine(context, fromX, fromY, toX, toY) {
  const steps = Math.max(Math.abs(toX - fromX), Math.abs(toY - fromY));
  for (let step = 0; step <= steps; step++) {
    const x = Math.round(fromX + (toX - fromX) * step / steps);
    const y = Math.round(fromY + (toY - fromY) * step / steps);
    context.fillRect(x, y, 1, 1);
  }
}
function drawScaffold(context, [left, top, width, bottom]) {
  const right = left + width - 1;
  context.fillRect(left, top, 1, bottom - top);
  context.fillRect(right, top, 1, bottom - top);
  for (let y = top; y + SCAFFOLD_BAY_HEIGHT <= bottom; y += SCAFFOLD_BAY_HEIGHT) {
    context.fillRect(left, y, width, 1);
    drawLine(context, left, y, right, y + SCAFFOLD_BAY_HEIGHT);
  }
}
function drawSawtoothRoof(context, [left, baseY, toothCount]) {
  for (let column = 0; column < toothCount * ROOF_TOOTH.width; column++) {
    const height = ROOF_TOOTH.height - Math.floor(column % ROOF_TOOTH.width * ROOF_TOOTH.height / ROOF_TOOTH.width);
    context.fillRect(left + column, baseY - height, 1, height);
  }
}
function drawCityBackground(context) {
  context.fillStyle = SKY_COLOR;
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  for (const [x, top, width] of FAR_BUILDINGS)
    fillDither2(context, x, top, width, SCREEN_HEIGHT - top, FAR_COLOR, "half");
  fillBuildings(context, MID_BUILDINGS, MID_COLOR);
  for (const roof of MID_ROOFS) drawSawtoothRoof(context, roof);
  for (const scaffold of MID_SCAFFOLDS) drawScaffold(context, scaffold);
  for (const [left, right, top] of MID_PIPES) context.fillRect(left, top, right - left, PIPE_HEIGHT);
  fillRects(context, MID_WINDOWS, WINDOW_COLOR);
  drawMist(context, MIST_BANDS_OVER_MID);
  fillBuildings(context, NEAR_BUILDINGS, NEAR_COLOR);
  context.fillStyle = NEAR_RIM_COLOR;
  for (const [x, top, width] of NEAR_BUILDINGS) context.fillRect(x, top, width, 1);
  fillRects(context, NEAR_WINDOWS, WINDOW_COLOR);
  drawMist(context, MIST_BANDS_OVER_NEAR);
}

// scenes/style-test-scene.js
var STYLE_TEST_WATER_LINE_Y = 328;
var CLUSTER_TOP_Y2 = 216;
var CLUSTER_BLOCKS = [
  ["block-big-0", 56, 216],
  ["block-big-1", 90, 216],
  ["block-small-0", 124, 216],
  ["block-big-1", 142, 216],
  ["block-big-0", 176, 216],
  ["block-small-1", 210, 216],
  ["block-big-1", 228, 216],
  ["block-small-1", 124, 234],
  ["block-big-1", 74, 250],
  ["block-small-0", 108, 252],
  ["block-big-0", 160, 250],
  ["block-small-0", 210, 234],
  ["block-small-1", 90, 284]
];
var GIRDER2 = { x: 352, y: 168, middleCount: 14 };
var CHAIN_XS = [390, 565];
var CHAIN_LINK_HEIGHT2 = 8;
var ROCKET = { y: 104, startX: 60, travelPixels: 460, pixelsPerTick: 1.5, flameFlickerTicks: 6 };
var HOP = { upSpeed: 3.2, sideSpeed: 1.1, gravity: 0.25, restTicks: 16, homeRestTicks: 44 };
var BUMP = { distance: 26, sideSpeed: 1.6, upSpeed: 2.6 };
var SQUASH = { landingTicks: 8, landing: 0.22, anticipationTicks: 5, anticipation: 0.1, stretchPerSpeed: 0.04 };
var STRETCH_MAX = 0.14;
var COMPOSITE_SIZE = 48;
var CAST = [
  { name: "claude", partner: "meta", homeX: 88, groundY: CLUSTER_TOP_Y2, firstRestTicks: 20 },
  { name: "meta", partner: "claude", homeX: 140, groundY: CLUSTER_TOP_Y2, firstRestTicks: 34 },
  { name: "chatgpt", partner: "gemini", homeX: 176, groundY: CLUSTER_TOP_Y2, firstRestTicks: 26 },
  { name: "gemini", partner: "chatgpt", homeX: 228, groundY: CLUSTER_TOP_Y2, firstRestTicks: 42 },
  { name: "grok", partner: "deepseek", homeX: 408, groundY: GIRDER2.y, firstRestTicks: 14 },
  { name: "deepseek", partner: "grok", homeX: 472, groundY: GIRDER2.y, firstRestTicks: 30 },
  { name: "mistral", partner: "deepseek", homeX: 548, groundY: GIRDER2.y, firstRestTicks: 70 }
];
function drawGirder(context, sprites) {
  const { x, y, middleCount } = GIRDER2;
  const middleWidth = sprites["girder-middle"].width;
  context.drawImage(sprites["girder-left"], x, y);
  for (let index = 0; index < middleCount; index++) {
    context.drawImage(sprites["girder-middle"], x + sprites["girder-left"].width + index * middleWidth, y);
  }
  context.drawImage(sprites["girder-right"], x + sprites["girder-left"].width + middleCount * middleWidth, y);
  for (const chainX of CHAIN_XS) {
    for (let linkY = y - CHAIN_LINK_HEIGHT2; linkY > -CHAIN_LINK_HEIGHT2; linkY -= CHAIN_LINK_HEIGHT2) {
      context.drawImage(sprites.chain, chainX, linkY);
    }
  }
}
var HoppingCharacter = class {
  constructor({ sprite, homeX, groundY, firstRestTicks, eyeFramePositions }) {
    this.sprite = sprite;
    this.homeX = homeX;
    this.groundY = groundY;
    this.x = homeX;
    this.lift = 0;
    this.velocityX = 0;
    this.velocityY = 0;
    this.grounded = true;
    this.restTicks = firstRestTicks;
    this.ticksSinceLanding = SQUASH.landingTicks;
    this.mode = "approach";
    this.eyeFramePositions = eyeFramePositions;
    this.eyes = EYE_STIFFNESSES.map((stiffness) => new GooglyEye(stiffness));
    this.composite = document.createElement("canvas");
    this.composite.width = COMPOSITE_SIZE;
    this.composite.height = COMPOSITE_SIZE;
  }
  hop(directionX, sideSpeed, upSpeed) {
    this.velocityX = directionX * sideSpeed;
    this.velocityY = -upSpeed;
    this.grounded = false;
    for (const eye of this.eyes) eye.jump();
  }
  bump(directionX) {
    this.hop(directionX, BUMP.sideSpeed, BUMP.upSpeed);
    this.mode = "retreat";
    for (const eye of this.eyes) eye.hit(directionX);
  }
  update() {
    this.ticksSinceLanding++;
    if (this.grounded) {
      this.restTicks--;
      if (this.restTicks <= 0) {
        const targetX = this.mode === "approach" ? this.partner.x : this.homeX;
        this.hop(Math.sign(targetX - this.x), HOP.sideSpeed, HOP.upSpeed);
      }
    } else {
      this.velocityY += HOP.gravity;
      this.x += this.velocityX;
      this.lift -= this.velocityY;
      if (this.lift <= 0) this.land();
    }
    for (const eye of this.eyes) eye.update(this.velocityX, this.velocityY);
  }
  land() {
    this.lift = 0;
    this.velocityX = 0;
    this.velocityY = 0;
    this.grounded = true;
    this.ticksSinceLanding = 0;
    this.restTicks = HOP.restTicks;
    const hopLength = HOP.sideSpeed * (2 * HOP.upSpeed / HOP.gravity);
    if (this.mode === "retreat" && Math.abs(this.x - this.homeX) < hopLength / 2) {
      this.mode = "approach";
      this.restTicks = HOP.homeRestTicks;
    }
  }
  // Positive squashes the body flat, negative stretches it tall.
  squashAmount() {
    if (this.ticksSinceLanding < SQUASH.landingTicks) {
      return SQUASH.landing * (SQUASH.landingTicks - this.ticksSinceLanding) / SQUASH.landingTicks;
    }
    if (this.grounded && this.restTicks <= SQUASH.anticipationTicks) return SQUASH.anticipation;
    if (!this.grounded) return -Math.min(Math.abs(this.velocityY) * SQUASH.stretchPerSpeed, STRETCH_MAX);
    return 0;
  }
  render(renderer) {
    const squash = this.squashAmount();
    const scaleX = 1 + squash;
    const scaleY = 1 - squash;
    const width = Math.round(FRAME_SIZE * scaleX);
    const height = Math.round(FRAME_SIZE * scaleY);
    const center = COMPOSITE_SIZE / 2;
    const context = this.composite.getContext("2d");
    context.imageSmoothingEnabled = false;
    context.clearRect(0, 0, COMPOSITE_SIZE, COMPOSITE_SIZE);
    drawCharacterBody(context, {
      sprite: this.sprite,
      eyeFramePositions: this.eyeFramePositions,
      eyes: this.eyes,
      centerX: center,
      bottomY: COMPOSITE_SIZE,
      width,
      height
    });
    const left = Math.round(this.x) - center;
    const top = this.groundY + 1 - Math.round(this.lift) - COMPOSITE_SIZE;
    renderer.gameContext.drawImage(this.composite, left, top);
  }
};
var StyleTestScene = class {
  constructor({ sprites }) {
    this.sprites = sprites;
    this.waterLineY = STYLE_TEST_WATER_LINE_Y;
    this.backgroundDrawn = false;
    this.tickCount = 0;
    const characterByName = {};
    for (const { name, homeX, groundY, firstRestTicks } of CAST) {
      const { spriteName, eyeFramePositions } = findCharacter(name);
      characterByName[name] = new HoppingCharacter({
        sprite: sprites[spriteName].body,
        homeX,
        groundY,
        firstRestTicks,
        eyeFramePositions
      });
    }
    for (const { name, partner } of CAST) characterByName[name].partner = characterByName[partner];
    this.characters = Object.values(characterByName);
    this.phase = "style";
    this.wins = {};
    this.players = [];
  }
  update() {
    this.tickCount++;
    for (const character of this.characters) character.update();
    for (const character of this.characters) {
      const { partner } = character;
      if (character.mode === "approach" && Math.abs(partner.x - character.x) < BUMP.distance) {
        const awayX = Math.sign(character.x - partner.x);
        character.bump(awayX);
        partner.bump(-awayX);
      }
    }
  }
  render(renderer) {
    if (!this.backgroundDrawn) {
      renderer.updateBackground(drawCityBackground);
      this.backgroundDrawn = true;
    }
    const { blocks, props } = this.sprites;
    const context = renderer.gameContext;
    renderer.clearGameLayer();
    for (const [spriteName, x, y] of CLUSTER_BLOCKS) context.drawImage(blocks[spriteName], x, y);
    drawGirder(context, blocks);
    const rocketFrame = props[`rocket-${Math.floor(this.tickCount / ROCKET.flameFlickerTicks) % 2}`];
    const rocketX = ROCKET.startX + Math.floor(this.tickCount * ROCKET.pixelsPerTick % ROCKET.travelPixels);
    context.drawImage(rocketFrame, rocketX, ROCKET.y);
    for (const character of this.characters) character.render(renderer);
    renderer.clearUiLayer();
    drawPanel(renderer.uiContext, 16, 16, 140, 76);
    const bodyText = { scale: 1, outlineColor: null, color: "#c0cbdc" };
    drawText(renderer.uiContext, "Style test", 28, 28, { scale: 2, outlineColor: null });
    drawText(renderer.uiContext, "Flat light", 28, 50, bodyText);
    drawText(renderer.uiContext, "Light from top left", 28, 60, bodyText);
    drawText(renderer.uiContext, "Selected", 28, 70, { ...bodyText, color: "#feae34" });
  }
};

// ui/touch-controls.js
var OUTLINE_COLOR11 = "#c0cbdc";
var PRESSED_COLOR = "#feae34";
var IDLE_FILL_ALPHA = 0.1;
var PRESSED_FILL_ALPHA = 0.4;
var OUTLINE_ALPHA = 0.55;
var OVERLAP_FADE = 0.2;
var ARROW_DEPTH = 8;
var PAUSE_BAR_WIDTH = 3;
var PAUSE_BAR_HEIGHT = 10;
var PAUSE_BAR_GAP = 4;
var TEXT_HEIGHT = 5;
function drawArrow(context, centerX3, centerY, direction) {
  const left = centerX3 - Math.floor(ARROW_DEPTH / 2);
  const top = centerY - Math.floor(ARROW_DEPTH / 2);
  for (let step = 0; step < ARROW_DEPTH * 2 - 1; step++) {
    const length = ARROW_DEPTH - Math.abs(step - (ARROW_DEPTH - 1));
    const offset = step - (ARROW_DEPTH - 1);
    if (direction === "left") context.fillRect(left + ARROW_DEPTH - length, centerY + offset, length, 1);
    if (direction === "right") context.fillRect(left, centerY + offset, length, 1);
    if (direction === "up") context.fillRect(centerX3 + offset, top + ARROW_DEPTH - length, 1, length);
  }
}
function fittingArrowScale(buttonHeight, fraction) {
  return Math.max(1, Math.floor(buttonHeight * fraction / (ARROW_DEPTH * 2 - 1)));
}
function drawGlyph2(context, button, color, arrowScale = 1) {
  const centerX3 = button.x + button.width / 2;
  const centerY = button.y + button.height / 2;
  context.fillStyle = color;
  if (button.id === "pause") {
    const barY = centerY - PAUSE_BAR_HEIGHT / 2;
    context.fillRect(centerX3 - PAUSE_BAR_GAP / 2 - PAUSE_BAR_WIDTH, barY, PAUSE_BAR_WIDTH, PAUSE_BAR_HEIGHT);
    context.fillRect(centerX3 + PAUSE_BAR_GAP / 2, barY, PAUSE_BAR_WIDTH, PAUSE_BAR_HEIGHT);
  } else if (button.id === "action") {
    drawText(context, "Shove", centerX3, centerY - Math.floor(TEXT_HEIGHT / 2), {
      scale: 1,
      align: "center",
      color,
      outlineColor: null
    });
  } else {
    context.save();
    context.translate(centerX3, centerY);
    context.scale(arrowScale, arrowScale);
    drawArrow(context, 0, 0, button.id === "jump" ? "up" : button.id);
    context.restore();
  }
}
function overlaps(button, rectangle) {
  return rectangle.x < button.x + button.width && rectangle.x + rectangle.width > button.x && rectangle.y < button.y + button.height && rectangle.y + rectangle.height > button.y;
}
function buttonColor(button) {
  return PLAYERS.find((player) => player.id === button.playerId)?.color ?? OUTLINE_COLOR11;
}
function drawTouchControls(context, { buttons, pressedButtons: pressedButtons2, playerRectangles, showPause }) {
  for (const button of buttons) {
    if (button.id === "pause" && !showPause) continue;
    const fade = playerRectangles.some((rectangle) => overlaps(button, rectangle)) ? OVERLAP_FADE : 1;
    const isPressed = pressedButtons2.includes(button);
    const color = buttonColor(button);
    context.globalAlpha = (isPressed ? PRESSED_FILL_ALPHA : IDLE_FILL_ALPHA) * fade;
    context.fillStyle = isPressed ? PRESSED_COLOR : color;
    context.fillRect(button.x, button.y, button.width, button.height);
    context.globalAlpha = OUTLINE_ALPHA * fade;
    context.fillStyle = color;
    context.fillRect(button.x, button.y, button.width, 1);
    context.fillRect(button.x, button.y + button.height - 1, button.width, 1);
    context.fillRect(button.x, button.y + 1, 1, button.height - 2);
    context.fillRect(button.x + button.width - 1, button.y + 1, 1, button.height - 2);
    drawGlyph2(context, button, color);
  }
  context.globalAlpha = 1;
}

// ui/portrait-controls.js
var BORDER_COLOR2 = "#3e2731";
var PANEL_COLOR = "#181425";
var PANEL_HIGHLIGHT_COLOR = "#262b44";
var BUTTON_COLOR = "#3a4466";
var BUTTON_LIGHT_COLOR = "#5a6988";
var BUTTON_SHADOW_COLOR = "#262b44";
var LABEL_COLOR = "#8b9bb4";
var ARROW_FILL = 0.75;
var LABEL_TEXT_HEIGHT = 5;
var GLYPH_COLOR = "#c0cbdc";
var PRESSED_COLOR2 = "#feae34";
var PRESSED_GLYPH_COLOR = "#3e2731";
function drawFrame2(context, width, height) {
  context.fillStyle = BORDER_COLOR2;
  context.fillRect(0, 0, width, height);
  context.fillStyle = PANEL_COLOR;
  context.fillRect(1, 1, width - 2, height - 2);
  context.fillStyle = PANEL_HIGHLIGHT_COLOR;
  context.fillRect(1, 1, width - 2, 1);
}
function drawButton(context, button, isPressed) {
  const { x, y, width, height } = button;
  context.fillStyle = BORDER_COLOR2;
  context.fillRect(x + 1, y, width - 2, height);
  context.fillRect(x, y + 1, width, height - 2);
  context.fillStyle = isPressed ? PRESSED_COLOR2 : BUTTON_COLOR;
  context.fillRect(x + 1, y + 1, width - 2, height - 2);
  if (isPressed) return;
  context.fillStyle = BUTTON_LIGHT_COLOR;
  context.fillRect(x + 2, y + 1, width - 4, 1);
  context.fillRect(x + 1, y + 2, 1, height - 4);
  context.fillStyle = BUTTON_SHADOW_COLOR;
  context.fillRect(x + 2, y + height - 2, width - 4, 1);
  context.fillRect(x + width - 2, y + 2, 1, height - 4);
}
function labelY(buttons) {
  const pause = buttons.find((button) => button.id === "pause");
  const pauseBottom = pause.y + pause.height;
  const buttonsTop = Math.min(...buttons.filter((button) => button.id !== "pause").map((button) => button.y));
  return Math.round((pauseBottom + buttonsTop - LABEL_TEXT_HEIGHT) / 2);
}
function drawPortraitControls(context, { width, height, buttons, pressedButtons: pressedButtons2, showPause }) {
  drawFrame2(context, width, height);
  drawText(context, "Large Language Mayhem", width / 2, labelY(buttons), {
    scale: 1,
    align: "center",
    color: LABEL_COLOR,
    outlineColor: null
  });
  for (const button of buttons) {
    if (button.id === "pause" && !showPause) continue;
    const isPressed = pressedButtons2.includes(button);
    drawButton(context, button, isPressed);
    drawGlyph2(
      context,
      button,
      isPressed ? PRESSED_GLYPH_COLOR : GLYPH_COLOR,
      fittingArrowScale(button.height, ARROW_FILL)
    );
  }
}

// main.js
var LEVEL_FILE_NAMES = [
  "harbor",
  "rooftops",
  "cave",
  "server-farm",
  "cooling-towers",
  "bridge",
  "quarry",
  "lighthouse",
  "shipyard",
  "pier"
];
async function loadText(path) {
  const response = await loadAsset(path);
  return response.text();
}
function readLocalStorage() {
  try {
    return localStorage;
  } catch {
    return null;
  }
}
function isAnyControlHeld(inputByPlayerId) {
  return Object.values(inputByPlayerId).some((input) => Object.values(input).some(Boolean));
}
function playerScreenRectangles(scene) {
  const matchScene = scene.matchScene ?? scene;
  return (matchScene.players ?? []).map((player) => ({
    x: player.x,
    y: player.y - (matchScene.cameraTopY ?? 0),
    width: player.width,
    height: player.height
  }));
}
async function main() {
  const searchParameters = new URLSearchParams(location.search);
  const isDevMode = searchParameters.has("dev");
  gameOptions.heat = searchParameters.has("heat");
  const [
    keyMappings,
    soundDefinitions,
    eventSounds,
    voiceBlips,
    claude,
    meta,
    chatgpt,
    gemini,
    grok,
    deepseek,
    mistral,
    props,
    blocks,
    characterPoses,
    vertexShaderSource,
    fragmentShaderSource
  ] = await Promise.all([
    loadAsset("data/config/key-mappings.json").then((response) => response.json()),
    loadAsset("data/sfx/sounds.json").then((response) => response.json()),
    loadAsset("data/sfx/event-sounds.json").then((response) => response.json()),
    loadAsset("data/sfx/voice-blips.json").then((response) => response.json()),
    loadSpriteFile("data/sprites/claude.json"),
    loadSpriteFile("data/sprites/meta.json"),
    loadSpriteFile("data/sprites/chatgpt.json"),
    loadSpriteFile("data/sprites/gemini.json"),
    loadSpriteFile("data/sprites/grok.json"),
    loadSpriteFile("data/sprites/deepseek.json"),
    loadSpriteFile("data/sprites/mistral.json"),
    loadSpriteFile("data/sprites/props.json"),
    loadSpriteFile("data/sprites/blocks.json"),
    loadCharacterPoses(),
    loadText("data/shaders/composite.vert"),
    loadText("data/shaders/composite.frag")
  ]);
  const levels = await Promise.all(LEVEL_FILE_NAMES.map((fileName) => loadLevel(`data/levels/${fileName}.json`)));
  for (const level of levels) level.thumbnail = createLevelThumbnail(level);
  const canvas = document.getElementById("screen");
  const controlsCanvas = document.getElementById("controls");
  const controlsContext = controlsCanvas.getContext("2d");
  const gameWindow = createWindow(canvas, vertexShaderSource, fragmentShaderSource, {
    controlsCanvas
  });
  if (!gameWindow) {
    canvas.style.display = "none";
    document.getElementById("webgl-message").style.display = "block";
    return;
  }
  const renderer = new Renderer();
  initKeyBindings(keyMappings);
  const keyboardInput = createKeyboardInput(keyMappings);
  const gamepadInput = createGamepadInput(PLAYERS.map((player) => player.id));
  const touchInput = createTouchInput(
    canvas,
    keyMappings.map((mapping) => mapping.id),
    controlsCanvas
  );
  const storage = readLocalStorage();
  if (storage) {
    Object.assign(settings, loadSettings(storage));
    loadKeyBindings(storage);
  }
  const soundPlayer = new SoundPlayer({ soundDefinitions, eventSounds, voiceBlips, storage });
  const fullscreen = createFullscreen();
  const sceneManager = new SceneManager({ soundPlayer, fullscreen });
  const sprites = { claude, meta, chatgpt, gemini, grok, deepseek, mistral, props, blocks, characterPoses };
  sprites.stoneBlocks = levels[0].tileSprites;
  const platformStoneColors = {
    ice: { light: "#2ce8f5", mid: "#0099db", dark: "#124e89" },
    fire: { light: "#feae34", mid: "#f77622", dark: "#be4a2f" },
    "fire-flicker": { light: "#fee761", mid: "#feae34", dark: "#f77622" },
    crumbling: { light: "#a09088", mid: "#585050", dark: "#3e2731" }
  };
  sprites.stoneBlocksByKind = { stone: sprites.stoneBlocks };
  for (const [kind, colors] of Object.entries(platformStoneColors)) {
    sprites.stoneBlocksByKind[kind] = await loadSpriteFile("data/sprites/blocks.json", stoneColorOverrides(colors));
  }
  if (isDevMode && searchParameters.get("scene") === "style") {
    sceneManager.setScene(new StyleTestScene({ sprites }));
  } else if (isDevMode && searchParameters.get("scene") === "survival") {
    sceneManager.setScene(new SurvivalScene({ sprites, seed: 0 }));
  } else if (isDevMode) {
    const playerCount = Math.min(PLAYERS.length, Math.max(2, Number(searchParameters.get("players")) || 2));
    const levelIndex = Math.max(0, LEVEL_FILE_NAMES.indexOf(searchParameters.get("level")));
    sceneManager.setScene(
      new PausableMatchScene({
        sceneManager,
        matchScene: new VersusScene({
          level: levels[levelIndex],
          startInFightPhase: true,
          seed: 0,
          players: PLAYERS.slice(0, playerCount).map(({ id }) => ({ id, character: HOVER_CHARACTER_BY_PLAYER_ID[id] })),
          sprites,
          levels,
          heat: gameOptions.heat,
          mode: searchParameters.get("mode") ?? "knockout"
        })
      })
    );
  } else {
    sceneManager.setScene(new TitleScene({ sceneManager, levels, sprites, seed: Date.now() }));
  }
  function touchControlsShown() {
    return touchInput.visible || gameWindow.portraitLayout !== null;
  }
  function renderFrame(timestamp) {
    renderer.touchActive = touchControlsShown();
    renderer.shakeOffset = { x: 0, y: 0 };
    renderer.zoom = { factor: 1, originX: 0, originY: 0 };
    renderer.seaRippleBytes = null;
    sceneManager.render(renderer);
    const portraitLayout = gameWindow.portraitLayout;
    if (portraitLayout) {
      const { logicalWidth, logicalHeight } = portraitLayout.controls;
      const panelButtons = portraitTouchButtons(logicalHeight);
      drawPortraitControls(controlsContext, {
        width: logicalWidth,
        height: logicalHeight,
        buttons: panelButtons,
        pressedButtons: touchInput.pressedButtons(panelButtons, "controls"),
        showPause: sceneManager.currentScene instanceof PausableMatchScene
      });
    } else if (touchInput.visible) {
      const touchButtons = touchButtonsFor(sceneManager.currentScene);
      drawTouchControls(renderer.uiContext, {
        buttons: touchButtons,
        pressedButtons: touchInput.pressedButtons(touchButtons),
        playerRectangles: playerScreenRectangles(sceneManager.currentScene),
        showPause: sceneManager.currentScene instanceof PausableMatchScene
      });
    }
    gameWindow.render({
      backgroundCanvas: renderer.backgroundChanged ? renderer.backgroundCanvas : null,
      gameCanvas: renderer.gameCanvas,
      glowCanvas: renderer.glowCanvas,
      uiCanvas: renderer.uiCanvas,
      shakeOffset: renderer.shakeOffset,
      zoom: renderer.zoom,
      seaRippleBytes: renderer.seaRippleBytes,
      waterLineY: sceneManager.currentScene.waterLineY,
      timeSeconds: timestamp / 1e3
    });
    renderer.backgroundChanged = false;
  }
  const gameLoop = createGameLoop({
    tickRate: TICK_RATE,
    update() {
      const keyboardInputs = keyboardInput.sample();
      const gamepadInputs = gamepadInput.sample();
      const keyboardHeld = isAnyControlHeld(keyboardInputs);
      const padHeld = isAnyControlHeld(gamepadInputs);
      if (keyboardHeld || padHeld) touchInput.hide();
      if (padHeld) {
        const heldPadIndex = Object.values(gamepadInputs).findIndex((input) => Object.values(input).some(Boolean));
        setPadType(padTypeFromId(navigator.getGamepads()[heldPadIndex]?.id ?? ""));
      }
      setInputDevice(pickInputDevice(getInputDevice(), { keyboardHeld, padHeld, touchVisible: touchControlsShown() }));
      const portraitLayout = gameWindow.portraitLayout;
      const touchInputs = portraitLayout ? touchInput.sample(portraitTouchButtons(portraitLayout.controls.logicalHeight), "controls") : touchInput.sample(touchButtonsFor(sceneManager.currentScene));
      const inputByPlayerId = combineInputs(keyboardInputs, gamepadInputs, touchInputs);
      if (isAnyControlHeld(inputByPlayerId)) soundPlayer.unlock();
      sceneManager.update(inputByPlayerId);
    },
    render: renderFrame
  });
  gameLoop.start();
  if (!isDevMode) {
    const pauseForFocusLoss = () => sceneManager.currentScene?.pauseForFocusLoss?.();
    addEventListener("blur", pauseForFocusLoss);
    addEventListener("visibilitychange", () => {
      if (document.hidden) pauseForFocusLoss();
    });
  }
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  addEventListener("keydown", (event) => {
    if (event.code === "KeyF" && !event.repeat) fullscreen.toggle();
    if (event.code === "KeyM" && !event.repeat) soundPlayer.toggleSound();
  });
  for (const eventName of ["keydown", "pointerdown", "touchstart"])
    addEventListener(eventName, () => soundPlayer.unlock());
  canvas.addEventListener("click", (event) => {
    if (!(sceneManager.currentScene instanceof TitleScene) || !fullscreen.supported) return;
    const bounds = canvas.getBoundingClientRect();
    const clickX = (event.clientX - bounds.left) / bounds.width * SCREEN_WIDTH;
    const clickY = (event.clientY - bounds.top) / bounds.height * SCREEN_HEIGHT;
    const button = FULLSCREEN_BUTTON;
    const withinButton = clickX >= button.x && clickX <= button.x + button.width && clickY >= button.y && clickY <= button.y + button.height;
    if (withinButton) fullscreen.toggle();
  });
  window.mayhem = { sceneManager, soundPlayer };
  if (isDevMode) {
    window.mayhem.step = function step(tickCount, inputRecords) {
      for (let tick = 0; tick < tickCount; tick++) {
        const inputByPlayerId = Array.isArray(inputRecords) ? inputRecords[tick] : inputRecords;
        sceneManager.update(inputByPlayerId ?? {});
      }
      const currentScene = sceneManager.currentScene;
      const scene = currentScene.matchScene ?? currentScene;
      return {
        phase: scene.phase,
        wins: { ...scene.wins },
        cameraTopY: scene.cameraTopY,
        players: (scene.players ?? []).map((player) => ({ id: player.id, x: player.x, y: player.y }))
      };
    };
    window.mayhem.render = function render() {
      renderFrame(performance.now());
    };
  }
}
main();
