import type { CMSProject } from './cms/projects'

export const projectStories: CMSProject[] = [
  {
    "id": "local-kathara-nova",
    "slug": "kathara-nova",
    "title": "Kathara Nova",
    "desc": "A Dutch-language website that helps visitors find treatments, workshops, and practical details for a practice in Schoonoord.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Website"
      },
      {
        "label": "Content design"
      }
    ],
    "sections": [
      {
        "title": "The brief",
        "text": "The practice offers several kinds of sessions, alongside workshops and articles. The site gives these different needs their own routes, with pricing, directions and contact in a single Practice menu."
      },
      {
        "title": "The visitor journey",
        "text": "Treatment pages explain the individual offerings, while appointment links take visitors directly to the contact page. The practice gallery gives visitors a sense of the physical space before arriving."
      }
    ],
    "url": "https://katharanova.nl/",
    "image": {
      "url": "/project-media/studies/kathara-nova-home.webp",
      "alt": "Homepage with treatment and appointment links.",
      "width": 1440,
      "height": 940
    },
    "screens": [
      {
        "url": "/project-media/kathara-nova-practice.webp",
        "alt": "The practice cabin in Schoonoord, pictured on the Kathara Nova website.",
        "width": 1080,
        "height": 720
      }
    ],
    "featured": true,
    "accent": true,
    "thumbnail": {
      "url": "/project-media/covers/kathara-nova.webp",
      "portraitUrl": "/project-media/covers/kathara-nova-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Responsive website"
    }
  },
  {
    "id": "local-pocketcam",
    "slug": "pocketcam",
    "title": "PocketCam for OBS",
    "desc": "A SwiftUI camera app and a native Windows OBS source connected over USB.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "SwiftUI"
      },
      {
        "label": "AVFoundation"
      },
      {
        "label": "OBS Studio"
      }
    ],
    "sections": [
      {
        "title": "The workflow",
        "text": "The iPhone acts as a camera monitor while OBS receives the wired feed as a source. The same cable carries control messages back to the phone, so framing and supported camera settings can be adjusted from the OBS properties panel."
      },
      {
        "title": "The engineering",
        "text": "The SwiftUI app uses AVFoundation for capture. The Windows plugin handles device forwarding and reconnects when the source becomes available again. Lens, focus and exposure controls reflect capabilities reported by the connected phone."
      }
    ],
    "image": {
      "url": "/project-media/pocketcam-app-icon.webp",
      "alt": "PocketCam’s iPhone app icon.",
      "width": 1200,
      "height": 1200
    },
    "screens": [
      {
        "url": "/project-media/pocketcam-app-icon.webp",
        "alt": "PocketCam’s iPhone app icon.",
        "width": 1200,
        "height": 1200
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/pocketcam.webp",
      "portraitUrl": "/project-media/covers/pocketcam-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "iPhone over USB into OBS"
    }
  },
  {
    "id": "local-dead-broke",
    "slug": "dead-broke",
    "title": "Dead Broke",
    "desc": "A Godot co-op horror prototype about investigating a haunting and extracting physical loot.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Godot"
      },
      {
        "label": "GDScript"
      },
      {
        "label": "Multiplayer"
      }
    ],
    "sections": [
      {
        "title": "The playable loop",
        "text": "Two to four players enter a generated farmhouse, collect clues and reconstruct events on an evidence board. The investigation leads to an exorcism ritual. Physical loot and a tool inventory layer extraction decisions onto the case."
      },
      {
        "title": "Character development",
        "text": "The development renders show the progression from low-poly facial studies to a lineup of player characters. The project includes first-person controls, networked play and the farmhouse case."
      }
    ],
    "image": {
      "url": "/project-media/studies/dead-broke-lineup.webp",
      "alt": "A development lineup explores differences in outfits, proportions and head shapes.",
      "width": 1600,
      "height": 900
    },
    "screens": [
      {
        "url": "/project-media/dead-broke-character-lineup.webp",
        "alt": "An in-development lineup of low-poly player character designs.",
        "width": 1600,
        "height": 900
      },
      {
        "url": "/project-media/dead-broke-expressions.webp",
        "alt": "A development sheet comparing facial expressions on the player models.",
        "width": 1600,
        "height": 498
      }
    ],
    "featured": true,
    "accent": true,
    "thumbnail": {
      "url": "/project-media/covers/dead-broke.webp",
      "portraitUrl": "/project-media/covers/dead-broke-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Character development"
    }
  },
  {
    "id": "local-eakcraft-bosses",
    "slug": "eakcraft-bosses",
    "title": "EAKCraft Bosses",
    "desc": "A Fabric project extending Finderfeed’s FDBosses with custom EAKCraft encounters.",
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
        "label": "Game animation"
      }
    ],
    "sections": [
      {
        "title": "Encounter development",
        "text": "The EAKCraft work includes bosses for Bart, Jos and Yarno. Their encounters combine telegraphed abilities, coordinated movement, arena rules and camera-driven introductions."
      },
      {
        "title": "Visual iteration",
        "text": "The supplied runtime captures show how the arena is introduced, when the camera cuts to the character, and how dialogue and effects support the transition into play. The foundation is Finderfeed’s FDBosses."
      }
    ],
    "image": {
      "url": "/project-media/eakcraft-bosses-bart-encounter.webp",
      "alt": "Bart enters during the in-game cinematic.",
      "width": 854,
      "height": 480
    },
    "screens": [
      {
        "url": "/project-media/eakcraft-bosses-bart-arena.webp",
        "alt": "The in-game arena at the start of Bart’s introduction.",
        "width": 854,
        "height": 480
      },
      {
        "url": "/project-media/eakcraft-bosses-bart-encounter.webp",
        "alt": "Bart’s entrance during the in-game cinematic.",
        "width": 854,
        "height": 480
      },
      {
        "url": "/project-media/eakcraft-bosses-jos-intro.webp",
        "alt": "In-game lightning and camera framing from Jos’s introduction.",
        "width": 854,
        "height": 480
      }
    ],
    "featured": true,
    "accent": true,
    "thumbnail": {
      "url": "/project-media/covers/eakcraft-bosses.webp",
      "portraitUrl": "/project-media/covers/eakcraft-bosses-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "In-game cinematic"
    }
  },
  {
    "id": "local-the-wall",
    "slug": "the-wall",
    "title": "The Wall",
    "desc": "A fortress boundary that changes how a Minecraft world is generated.",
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
        "label": "World generation"
      }
    ],
    "sections": [
      {
        "title": "How the boundary works",
        "text": "The Overworld enclosure is built around the saved world-spawn position. The default encloses 8,000 by 8,000 blocks, and the world beyond it becomes void. Nether placement follows portal scaling, while the End enclosure is centered on the main island."
      },
      {
        "title": "Fortress design",
        "text": "The Watching Fortress renders show the corner tower, repeated wall section and beacon hall. The cutaways make the vertical layout visible even where the exterior is mostly solid."
      }
    ],
    "image": {
      "url": "/project-media/the-wall-fortress-corner.webp",
      "alt": "An exterior corner render of the Watching Fortress showing how its wall panels meet the tower.",
      "width": 1400,
      "height": 1050
    },
    "screens": [
      {
        "url": "/project-media/the-wall-fortress-corner.webp",
        "alt": "An exterior corner render of the Watching Fortress showing how its wall panels meet the tower.",
        "width": 1400,
        "height": 1050
      },
      {
        "url": "/project-media/the-wall-beacon-cutaway.webp",
        "alt": "Cutaway render of the beacon hall and its stacked interior spaces.",
        "width": 1200,
        "height": 1000
      },
      {
        "url": "/project-media/the-wall-wall-detail.webp",
        "alt": "Detail render of the repeating fortress wall section.",
        "width": 1500,
        "height": 1050
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/the-wall.webp",
      "portraitUrl": "/project-media/covers/the-wall-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Generated fortress exterior"
    }
  },
  {
    "id": "local-notula",
    "slug": "notula",
    "title": "Notula",
    "desc": "A Windows desktop app that transcribes meetings locally and drafts notes.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "WinForms"
      },
      {
        "label": "Python"
      },
      {
        "label": "Whisper"
      }
    ],
    "sections": [
      {
        "title": "Local capture",
        "text": "Notula records the microphone and the Windows playback stream as separate tracks. Live batches provide a running transcript, then a local Whisper worker processes the recording after the user stops it."
      },
      {
        "title": "Review and privacy",
        "text": "The app saves a transcript and draft minutes. The tracks are identified as mic and meeting. The user can opt to keep the raw audio, and failed processing leaves it available for recovery."
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/notula.webp",
      "portraitUrl": "/project-media/covers/notula-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Local meeting transcript"
    }
  },
  {
    "id": "local-eak-ai-highlight-creator",
    "slug": "eak-ai-highlight-creator",
    "title": "EAK AI Highlight Creator",
    "desc": "A local Windows editing workflow for finding social clips in long gameplay recordings.",
    "tag": "Development",
    "year": "2026",
    "tech": [
      {
        "label": "Tauri"
      },
      {
        "label": "Local transcription"
      },
      {
        "label": "Video"
      }
    ],
    "sections": [
      {
        "title": "How moments are found",
        "text": "Speech, normalized audio and visual activity contribute to suggested highlights. Candidates include reasons for their ranking, and a searchable transcript lets the creator find moments manually."
      },
      {
        "title": "From review to export",
        "text": "The desktop app supports trimming, subtitles and vertical or horizontal MP4 output. The workflow supports Dutch, English and mixed-language speech."
      }
    ],
    "image": {
      "url": "/project-media/eak-ai-highlight-creator-project-lockup.webp",
      "alt": "EAK Clip Lab project wordmark and mascot artwork.",
      "width": 1600,
      "height": 900
    },
    "screens": [
      {
        "url": "/project-media/eak-ai-highlight-creator-project-lockup.webp",
        "alt": "EAK Clip Lab project wordmark and mascot artwork.",
        "width": 1600,
        "height": 900
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/eak-ai-highlight-creator.webp",
      "portraitUrl": "/project-media/covers/eak-ai-highlight-creator-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Transcript to highlight"
    }
  },
  {
    "id": "local-minecraft-ai-companion",
    "slug": "minecraft-ai-companion",
    "title": "Minecraft AI Companion",
    "desc": "A local-model Fabric companion that can chat, scout, mine and work toward inventory goals.",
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
        "label": "LM Studio"
      }
    ],
    "sections": [
      {
        "title": "Dialogue and action",
        "text": "The companion’s local language model handles dialogue through LM Studio. The mod distinguishes social messages from job requests, keeps replies ordered, and grounds references such as “place it down” in recent actions."
      },
      {
        "title": "Working in a real world",
        "text": "The companion can scout mine entrances, detect stalled tasks and recover within limits. An opt-in progression mode stores milestones and exposes pause, resume and stop controls."
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/minecraft-ai-companion.webp",
      "portraitUrl": "/project-media/covers/minecraft-ai-companion-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Mimikyu texture sheet"
    }
  },
  {
    "id": "local-villager-news",
    "slug": "villager-news",
    "title": "Villager News Addon Port",
    "desc": "A Fabric adaptation of the Villager News add-on for Minecraft Java Edition.",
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
        "label": "Entity Model Features"
      }
    ],
    "sections": [
      {
        "title": "Porting the add-on",
        "text": "The work brings animated models, voice acting and contextual dialogue into Java Edition while retaining ordinary villager behavior. The original characters and assets belong to their creators."
      },
      {
        "title": "The Java Edition work",
        "text": "The project goes beyond importing textures. It includes EMF model conversion, animation alignment, compatibility fixes and custom visual work, such as the brewing can assets shown here."
      }
    ],
    "image": {
      "url": "/project-media/studies/villager-news-sculk-roster.webp",
      "alt": "Sculk mob roster captured in the test world.",
      "width": 1440,
      "height": 810
    },
    "screens": [
      {
        "url": "/project-media/villager-news-brewing-visuals.webp",
        "alt": "Development capture showing the brewing can visuals in the Java Edition port.",
        "width": 1440,
        "height": 1000
      },
      {
        "url": "/project-media/villager-news-sniffer-wagon.webp",
        "alt": "In-game test capture of the sniffer wagon animation.",
        "width": 780,
        "height": 450
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/villager-news.webp",
      "portraitUrl": "/project-media/covers/villager-news-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Java Edition test world"
    }
  },
  {
    "id": "local-eak-minigames",
    "slug": "eak-minigames",
    "title": "EAK Minigames",
    "desc": "A Fabric party hub for loading and running EAKCraft minigame maps.",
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
        "label": "Plasmid"
      }
    ],
    "sections": [
      {
        "title": "Party architecture",
        "text": "A shared hub and individual game maps give the server a place to gather players and a separate world to run each round. The repository includes map exports and setup notes for testing the Party Show games."
      },
      {
        "title": "Iteration tools",
        "text": "Map exports and configuration live alongside the project code, so changes to a minigame’s layout can be tested independently of the hub."
      }
    ],
    "image": {
      "url": "/project-media/studies/eak-minigames-terminal.webp",
      "alt": "Generated terminal from the lobby arrival point.",
      "width": 1440,
      "height": 900
    },
    "screens": [
      {
        "url": "/project-media/eak-minigames-mod-icon.webp",
        "alt": "The EAK Minigames mod icon.",
        "width": 512,
        "height": 512
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/eak-minigames.webp",
      "portraitUrl": "/project-media/covers/eak-minigames-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Voting terminal"
    }
  },
  {
    "id": "local-eak-origins",
    "slug": "eak-origins",
    "title": "EAKCraft Origins",
    "desc": "A Dutch character chooser where four player heights change how you move through Minecraft.",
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
        "label": "Minecraft UI"
      }
    ],
    "sections": [
      {
        "title": "Character selection",
        "text": "The chooser uses Minecraft’s native typeface and a live player preview over Jos’s underground base. Each choice changes the player’s height, so a tall player may need to crouch through a doorway that a smaller player can cross standing up."
      },
      {
        "title": "World integration",
        "text": "The mod applies Minecraft’s native scale attribute, saves the choice per player and world, and supplies a command for switching later. Players keep the standard movement and combat behavior."
      }
    ],
    "image": {
      "url": "/project-media/eak-origins-underground-base.webp",
      "alt": "In-game capture of Jos’s underground base, used as the character chooser background.",
      "width": 1600,
      "height": 856
    },
    "screens": [
      {
        "url": "/project-media/eak-origins-underground-base.webp",
        "alt": "In-game capture of Jos’s underground base, used as the character chooser background.",
        "width": 1600,
        "height": 856
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/eak-origins.webp",
      "portraitUrl": "/project-media/covers/eak-origins-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Underground base"
    }
  },
  {
    "id": "local-eak-enchanting",
    "slug": "eak-enchanting",
    "title": "EAK Enchanting",
    "desc": "A Fabric overhaul that makes Minecraft enchantments grow through use.",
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
        "label": "Game systems"
      }
    ],
    "sections": [
      {
        "title": "Progression",
        "text": "Enchantments begin at level one and gain levels as players use the corresponding item. Reworked tiers support vanilla and modded enchantments."
      },
      {
        "title": "The enchanting station",
        "text": "Chiseled bookshelves and a lectern power the table, with a book-consumption animation. Grindstones extract enchantment books and anvil rules are adjusted to fit the progression."
      }
    ],
    "image": {
      "url": "/project-media/eak-enchanting-mod-icon.webp",
      "alt": "Project icon for the EAK Enchanting Fabric mod.",
      "width": 512,
      "height": 512
    },
    "screens": [
      {
        "url": "/project-media/eak-enchanting-mod-icon.webp",
        "alt": "Project icon for the EAK Enchanting Fabric mod.",
        "width": 512,
        "height": 512
      }
    ],
    "thumbnail": {
      "url": "/project-media/covers/eak-enchanting.webp",
      "portraitUrl": "/project-media/covers/eak-enchanting-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Progression through play"
    }
  },
  {
    "id": "local-tiktok-obs-reactions",
    "slug": "tiktok-obs-reactions",
    "title": "TikTok OBS Reactions",
    "desc": "A local dashboard and OBS browser overlay for TikTok Live audience activity.",
    "tag": "Development",
    "year": "2025",
    "tech": [
      {
        "label": "Node.js"
      },
      {
        "label": "OBS Studio"
      },
      {
        "label": "Live events"
      }
    ],
    "sections": [
      {
        "title": "Live reactions",
        "text": "The application maps follows, gifts, likes, shares and comments to configurable browser-source alerts. A test control lets the streamer preview alerts from the dashboard."
      },
      {
        "title": "Stream setup",
        "text": "The dashboard stores per-alert settings such as duration, sound and uploaded visuals. A separate chat reader can speak comments using browser voices."
      }
    ],
    "image": {
      "url": "/project-media/studies/tiktok-obs-reactions-dashboard.webp",
      "alt": "Local dashboard showing browser-source setup and connection controls.",
      "width": 1440,
      "height": 940
    },
    "thumbnail": {
      "url": "/project-media/covers/tiktok-obs-reactions.webp",
      "portraitUrl": "/project-media/covers/tiktok-obs-reactions-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Alert settings"
    }
  },
  {
    "id": "local-eak-stream-setup",
    "slug": "eak-stream-setup",
    "title": "EenAllesKanaal OBS Setup & Installer",
    "tag": "Development",
    "year": "2026",
    "desc": "A portable OBS production setup with a Windows installer for scenes, overlays, audio routes and automation.",
    "tech": [
      {
        "label": "OBS Studio"
      },
      {
        "label": "C# WinForms"
      },
      {
        "label": "PowerShell"
      },
      {
        "label": "Streamer.bot"
      }
    ],
    "image": {
      "url": "/project-media/studies/eak-stream-landscape.webp",
      "alt": "A frame from the landscape OBS stinger preview.",
      "width": 1280,
      "height": 720
    },
    "thumbnail": {
      "url": "/project-media/covers/eak-stream-setup.webp",
      "portraitUrl": "/project-media/covers/eak-stream-setup-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "OBS setup and installer"
    }
  },
  {
    "id": "local-wheel-of-fortune",
    "slug": "wheel-of-fortune",
    "title": "Wheel of Fortune",
    "tag": "Development",
    "year": "2026",
    "desc": "A placeable Minecraft wheel that synchronizes spins across players and supports shared or in-game entries.",
    "tech": [
      {
        "label": "Java"
      },
      {
        "label": "Fabric"
      },
      {
        "label": "Geyser"
      },
      {
        "label": "Hydraulic"
      }
    ],
    "github": "https://github.com/yarnobachmann/wheel_of_fortune",
    "image": {
      "url": "/project-media/studies/wheel-of-fortune-wheel.webp",
      "alt": "Pixel-art front-face texture shipped with the wheel mod.",
      "width": 512,
      "height": 512
    },
    "thumbnail": {
      "url": "/project-media/covers/wheel-of-fortune.webp",
      "portraitUrl": "/project-media/covers/wheel-of-fortune-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "In-game wheel texture"
    }
  },
  {
    "id": "local-zephikyu-pngcalls",
    "slug": "zephikyu-pngcalls",
    "title": "Zephikyu PNGCalls",
    "tag": "Development",
    "year": "2026",
    "desc": "A private OBS browser source for speaking PNG avatars and webcam tiles.",
    "tech": [
      {
        "label": "Node.js"
      },
      {
        "label": "Express"
      },
      {
        "label": "Prisma"
      },
      {
        "label": "SQLite"
      },
      {
        "label": "Web Audio"
      }
    ],
    "github": "https://github.com/yarnobachmann/Zephikyu-PNGCalls",
    "image": {
      "url": "/project-media/studies/pngcalls-share.webp",
      "alt": "The PNGCalls share artwork from the repository.",
      "width": 1500,
      "height": 785
    },
    "thumbnail": {
      "url": "/project-media/covers/zephikyu-pngcalls.webp",
      "portraitUrl": "/project-media/covers/zephikyu-pngcalls-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "OBS avatar rooms"
    }
  },
  {
    "id": "local-lazyaf",
    "slug": "lazyaf",
    "title": "LazyAF",
    "tag": "Development",
    "year": "2025",
    "desc": "A Windows desktop utility for timed mouse clicks and key presses, with saved settings and an emergency stop.",
    "tech": [
      {
        "label": "Python"
      },
      {
        "label": "CustomTkinter"
      },
      {
        "label": "PyAutoGUI"
      },
      {
        "label": "GitHub Actions"
      }
    ],
    "github": "https://github.com/yarnobachmann/LazyAF",
    "thumbnail": {
      "url": "/project-media/covers/lazyaf.webp",
      "portraitUrl": "/project-media/covers/lazyaf-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "Desktop automation"
    }
  },
  {
    "id": "local-anime-quotes-manager",
    "slug": "anime-quotes-manager",
    "title": "Anime Quotes Manager",
    "tag": "Development",
    "year": "2024",
    "desc": "A Python desktop workflow that retrieves reference images, extracts quote text with OCR and exports it as JSON.",
    "tech": [
      {
        "label": "Python"
      },
      {
        "label": "Tkinter"
      },
      {
        "label": "PaddleOCR"
      },
      {
        "label": "SQLite"
      }
    ],
    "github": "https://github.com/yarnobachmann/Anime-Quotes-Manager",
    "image": {
      "url": "/project-media/studies/anime-extractor.webp",
      "alt": "The repository screenshot of the OCR extraction and quote review interface.",
      "width": 895,
      "height": 627
    },
    "thumbnail": {
      "url": "/project-media/covers/anime-quotes-manager.webp",
      "portraitUrl": "/project-media/covers/anime-quotes-manager-portrait.webp",
      "width": 1120,
      "height": 700,
      "alt": "OCR review interface"
    }
  }
]
