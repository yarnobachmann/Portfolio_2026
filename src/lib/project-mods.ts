// Minecraft case studies added later. Excerpts copied from each mod's source.
import type { CMSProject } from './cms/projects'

export const modProjects: CMSProject[] = [
  {
    "id": "local-eak-hologram",
    "slug": "eak-hologram",
    "title": "EAK Hologram",
    "desc": "A rotating 3D server mascot for a Minecraft lobby that sends players to another server when they click it.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Java"
      },
      {
        "label": "Fabric"
      },
      {
        "label": "3D modelling"
      }
    ],
    "image": {
      "url": "/project-media/studies/hologram-front.webp",
      "alt": "Render of the voxel bear mesh behind the EAK letters, seen from the front",
      "width": 1200,
      "height": 770
    },
    "screens": [
      {
        "url": "/project-media/studies/hologram-quarter.webp",
        "alt": "Render of the same mesh at an angle",
        "width": 1200,
        "height": 770
      },
      {
        "url": "/project-media/studies/hologram-side.webp",
        "alt": "Side render showing the depth of the model",
        "width": 1200,
        "height": 770
      }
    ],
    "featured": false,
    "accent": false,
    "thumbnail": {
      "url": "/project-media/studies/hologram-front.webp",
      "alt": "Render of the voxel bear mesh behind the EAK letters, seen from the front",
      "width": 1200,
      "height": 770
    },
    "study": {
      "headline": "A clickable mascot for the server lobby",
      "focus": "Minecraft mod development",
      "tone": "cyan",
      "intro": "A Fabric mod for Minecraft 26.3 that places a six block tall EAK bear in a lobby, turns it slowly and shows a Dutch invitation above it. A right click takes the player to another server behind the proxy.",
      "chapters": [
        {
          "title": "From flat logo to a model with a back",
          "text": "The first approach was an image relief. It was replaced by a model that holds up from every side.",
          "paragraphs": [
            "The head, hollow mouth, teeth, torso, arms, fists, torn shirt and letters are built as three-dimensional volumes, with the logo as pose and colour reference.",
            "The images on this page are renders of the mod mesh in a browser viewer. They are not in-game screenshots."
          ],
          "visuals": [
            {
              "url": "/project-media/studies/hologram-quarter.webp",
              "alt": "Render of the same mesh at an angle",
              "width": 1200,
              "height": 770
            },
            {
              "url": "/project-media/studies/hologram-side.webp",
              "alt": "Side render showing the depth of the model",
              "width": 1200,
              "height": 770
            }
          ]
        },
        {
          "title": "Click to travel",
          "text": "The server decides where a click leads, and the destination is checked twice.",
          "paragraphs": [
            "Right clicking sends a small approved destination to the client, which issues the proxy server command through the player connection, so Velocity or BungeeCord handles the switch.",
            "Backend names are limited to a safe character set on the server and again on the client. An empty destination disables transfers and explains why in Dutch."
          ],
          "visuals": [],
          "steps": [
            "Right click",
            "Server validates",
            "Client sends command",
            "Proxy moves player"
          ]
        },
        {
          "title": "Running it",
          "text": "Operators place and reload the hologram with commands.",
          "paragraphs": [
            "Height, rotation time, label and destination live in one JSON file with checked ranges. Version history is kept in a changelog, including what was only compiled and not tried in game."
          ],
          "visuals": [
            {
              "url": "/project-media/studies/hologram-front.webp",
              "alt": "Render of the voxel bear mesh behind the EAK letters, seen from the front",
              "width": 1200,
              "height": 770
            }
          ]
        }
      ],
      "result": "Version 1.3.5 for Minecraft 26.3, with editable VOX and GLB files of the sculpture.",
      "hero": {
        "url": "/project-media/studies/hologram-front.webp",
        "alt": "Render of the voxel bear mesh behind the EAK letters, seen from the front",
        "width": 1200,
        "height": 770
      }
    },
    "examples": [
      {
        "title": "Only safe server names leave the server",
        "language": "Java",
        "source": "src/main/java/nl/eak/hologram/ServerCommandTransfer.java",
        "explanation": "The destination ends up in a command, so anything outside a short allow list of characters is refused.",
        "code": "public static void request(ServerPlayer player, String destination) {\n    if (destination == null || !destination.matches(\"[A-Za-z0-9_.-]{1,64}\")) {\n        throw new IllegalArgumentException(\"No valid proxy backend configured\");\n    }\n    player.connection.send(new ClientboundCustomPayloadPacket(new Request(destination)));\n}"
      }
    ]
  },
  {
    "id": "local-html-title-screen",
    "slug": "html-title-screen",
    "title": "HTML Title Screen",
    "desc": "A Minecraft title screen built in HTML, CSS and JavaScript, rendered inside the game by an embedded browser.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Java"
      },
      {
        "label": "JavaScript"
      },
      {
        "label": "CSS"
      },
      {
        "label": "Fabric"
      }
    ],
    "image": {
      "url": "/project-media/studies/title-map.webp",
      "alt": "The title screen as a voxel map with a train, buildings and four menu buttons",
      "width": 1600,
      "height": 900
    },
    "screens": [
      {
        "url": "/project-media/studies/title-map-english.webp",
        "alt": "Earlier English version of the map menu",
        "width": 1600,
        "height": 900
      }
    ],
    "featured": false,
    "accent": false,
    "thumbnail": {
      "url": "/project-media/studies/title-map.webp",
      "alt": "The title screen as a voxel map with a train, buildings and four menu buttons",
      "width": 1600,
      "height": 900
    },
    "study": {
      "headline": "The main menu as a living map of the server",
      "focus": "Interface and mod development",
      "tone": "ochre",
      "intro": "A client-side mod for Minecraft 26.3 that swaps the vanilla title screen for a web page. The page shows the server world as a map and keeps an album of clips and build photos. Rendering uses the Rinku mod and its embedded Chromium browser.",
      "chapters": [
        {
          "title": "A menu that is a place",
          "text": "The map fills one side and four plain actions sit beside the logo.",
          "paragraphs": [
            "Play together, play alone, settings and quit stay obvious. Hovering an action draws its route across the chart.",
            "Everything is bundled in the mod, so the menu works offline and shows no invented player counts or server status."
          ],
          "visuals": [
            {
              "url": "/project-media/studies/title-map.webp",
              "alt": "The title screen as a voxel map with a train, buildings and four menu buttons",
              "width": 1600,
              "height": 900
            },
            {
              "url": "/project-media/studies/title-map-english.webp",
              "alt": "Earlier English version of the map menu",
              "width": 1600,
              "height": 900
            }
          ]
        },
        {
          "title": "Web page in front, Minecraft behind",
          "text": "Buttons on the page only name an action. Java decides what it does.",
          "paragraphs": [
            "A button changes the page address fragment, and the mod maps that word to a Minecraft screen. Unknown actions are ignored.",
            "Escape switches to the vanilla title screen."
          ],
          "visuals": [],
          "steps": [
            "Click in game",
            "Forward to browser",
            "Page sets action",
            "Java opens screen"
          ]
        },
        {
          "title": "An album of the server",
          "text": "Below the map sits a scrollable chronicle.",
          "paragraphs": [
            "Clips are stored as offline WebM copies and load only when someone presses play. Build photographs are grouped per builder."
          ],
          "visuals": []
        }
      ],
      "result": "A working client mod and its web source, made for the EAK SMP profile.",
      "hero": {
        "url": "/project-media/studies/title-map.webp",
        "alt": "The title screen as a voxel map with a train, buildings and four menu buttons",
        "width": 1600,
        "height": 900
      }
    },
    "examples": [
      {
        "title": "Mapping page actions to game screens",
        "language": "Java",
        "source": "src/main/java/dev/codex/htmltitle/HtmlTitleScreen.java",
        "explanation": "A fixed switch is the whole bridge between the page and the game.",
        "code": "private void handleAction(String action) {\n    Minecraft minecraft = Minecraft.getInstance();\n    LOGGER.info(\"Handling HTML title action: {}\", action);\n    switch (action) {\n        case \"singleplayer\" -> minecraft.gui.setScreen(new SelectWorldScreen(this));\n        case \"multiplayer\" -> minecraft.gui.setScreen(new JoinMultiplayerScreen(this));\n        case \"options\" -> minecraft.gui.setScreen(new OptionsScreen(this, minecraft.options));\n        case \"archive\" -> { if (browser != null) browser.scrollTo(\"last-smp\"); }\n        case \"top\" -> { if (browser != null) browser.scrollTo(\"top\"); }\n        case \"music-pause\" -> MenuMusic.setDucked(true);\n        case \"music-resume\" -> MenuMusic.setDucked(false);\n        case \"vanilla\" -> HtmlTitleClient.showVanillaTitleScreen();\n        case \"quit\" -> {\n            closeBrowser();\n            minecraft.stop();\n        }\n        default -> { }\n    }\n}"
      }
    ]
  },
  {
    "id": "local-artemis-trek-worldgen",
    "slug": "artemis-trek-worldgen",
    "title": "Artemis & Trek Worldgen",
    "desc": "A Minecraft world generation mod that combines two data packs with a built spawn district, portals and tree growth for the server.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Java"
      },
      {
        "label": "Fabric"
      },
      {
        "label": "Mixins"
      },
      {
        "label": "Python"
      }
    ],
    "image": {
      "url": "/project-media/studies/artemis-spawn-map.webp",
      "alt": "Top-down audit map of the generated spawn district with paths, buildings and water",
      "width": 762,
      "height": 502
    },
    "screens": [
      {
        "url": "/project-media/studies/artemis-statues.webp",
        "alt": "Front views of three player statues",
        "width": 540,
        "height": 364
      }
    ],
    "featured": false,
    "accent": false,
    "thumbnail": {
      "url": "/project-media/studies/artemis-spawn-map.webp",
      "alt": "Top-down audit map of the generated spawn district with paths, buildings and water",
      "width": 762,
      "height": 502
    },
    "study": {
      "headline": "A server world that starts somewhere on purpose",
      "focus": "World generation",
      "tone": "ochre",
      "intro": "A Fabric mod for Minecraft 26.3. It bundles the Artemis biome pack, credited to Zackattack4100, and the Trek structure pack, whose archive names no author, then adds server specific code around them. Several buildings and tree templates were supplied as saves or schematics.",
      "chapters": [
        {
          "title": "Choosing a good first view",
          "text": "A new world looks for level Plains instead of accepting any spawn.",
          "paragraphs": [
            "The search covers up to 4,096 blocks and prefers a 64 block span with at most eight blocks of height difference, with safe fallbacks.",
            "Because vanilla biome and structure IDs are replaced, the full result needs a new world."
          ],
          "visuals": [],
          "steps": [
            "Search outward",
            "Check biome",
            "Measure height",
            "Set spawn"
          ]
        },
        {
          "title": "A spawn district",
          "text": "A casino, portals and dirt paths are placed once, when the world is created.",
          "paragraphs": [
            "Paths follow the local grade. The two community portals link only to each other, and regular players cannot break the protected buildings.",
            "Python scripts convert the supplied builds into structure resources, and top-down audit images like this one are used to check the placement."
          ],
          "visuals": [
            {
              "url": "/project-media/studies/artemis-spawn-map.webp",
              "alt": "Top-down audit map of the generated spawn district with paths, buildings and water",
              "width": 762,
              "height": 502
            }
          ]
        },
        {
          "title": "Trees, ores and details",
          "text": "Smaller rules change how the world feels to play.",
          "paragraphs": [
            "Saplings grow into the same shapes as the generated trees, poplars gained taller varied crowns, and ore placement attempts were lowered to a third of the rates in an earlier release of the mod."
          ],
          "visuals": [
            {
              "url": "/project-media/studies/artemis-statues.webp",
              "alt": "Front views of three player statues",
              "width": 540,
              "height": 364
            }
          ]
        }
      ],
      "result": "A single mod jar that depends on the building mods used on the server. Pack authors and supplied builds keep their credit.",
      "hero": {
        "url": "/project-media/studies/artemis-spawn-map.webp",
        "alt": "Top-down audit map of the generated spawn district with paths, buildings and water",
        "width": 762,
        "height": 502
      }
    },
    "examples": [
      {
        "title": "Finding a flat Plains spawn",
        "language": "Java",
        "source": "src/main/java/artemis/worldgen/InitialSpawnMixin.java",
        "explanation": "Rings of sample points move outward until a level patch is found, remembering the first safe fallback.",
        "code": "private static void artemis$selectPlains(ServerLevel level, ServerLevelData data) {\n    BlockPos origin = data.getRespawnData().pos();\n    var source = level.getChunkSource();\n    var generator = source.getGenerator();\n    if (generator.getBiomeSource().possibleBiomes().stream().noneMatch(b -> b.is(Biomes.PLAINS))) return;\n    int probeY = Math.max(level.getSeaLevel() + 1, level.getMinY() + 1);\n    BlockPos fallback = null;\n    for (int r = 0; r <= ARTEMIS_SEARCH; r += ARTEMIS_STEP) {\n        for (int dx = -r; dx <= r; dx += ARTEMIS_STEP) {\n            for (int dz = -r; dz <= r; dz += ARTEMIS_STEP) {\n                if (Math.max(Math.abs(dx), Math.abs(dz)) != r) continue;\n                int x = origin.getX() + dx;\n                int z = origin.getZ() + dz;\n                if (!level.getUncachedNoiseBiome(x >> 2, probeY >> 2, z >> 2).is(Biomes.PLAINS)) continue;\n                if (fallback == null) fallback = artemis$safePlains(level, x, z);\n                int min = Integer.MAX_VALUE;\n                int max = Integer.MIN_VALUE;\n                search: for (int sx = -32; sx <= 32; sx += 16) {\n                    for (int sz = -32; sz <= 32; sz += 16) {\n                        int px = x + sx, pz = z + sz;\n                        if (!level.getUncachedNoiseBiome(px >> 2, probeY >> 2, pz >> 2).is(Biomes.PLAINS)) {\n                            max = Integer.MAX_VALUE; min = 0; break search;\n                        }\n                        int y = generator.getBaseHeight(px, pz, Heightmap.Types.WORLD_SURFACE_WG, level, source.randomState());\n                        min = Math.min(min, y);\n                        max = Math.max(max, y);\n                        if (max - min > 8) break search;\n                    }\n                }\n                if (max - min > 8) continue;\n                BlockPos candidate = artemis$safePlains(level, x, z);\n                if (candidate != null && artemis$flatSurface(level, candidate)) {\n                    artemis$setSpawn(level, data, candidate, \"broad plains\");\n                    return;\n                }\n            }\n        }\n    }\n    if (fallback != null) artemis$setSpawn(level, data, fallback, \"safe plains fallback\");\n    else System.out.println(\"[Artemis] No safe plains within search range; kept vanilla spawn\");\n}"
      }
    ]
  }
]
