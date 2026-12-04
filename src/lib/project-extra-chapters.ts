import type { ProjectImage } from './cms/projects'

// Second round of case study writing, based on each project's README, notes and source.
type Extra = { title: string; text: string; paragraphs: string[]; visuals?: ProjectImage[] }
const c = (title: string, text: string, ...paragraphs: string[]): Extra => ({ title, text, paragraphs })

const withMedia = (chapter: Extra, visuals: ProjectImage[]): Extra => ({ ...chapter, visuals })

export const extraChapters: Record<string, Extra[] | undefined> = {
  'kathara-nova': [
    c('What runs behind the pages',
      'The site is built with the Next.js App Router, TypeScript, Payload CMS and PostgreSQL, so the practice content is edited in an admin panel instead of in code.',
      'Production expects an external managed PostgreSQL database. A temporary local database folder that was used during development is explicitly documented as unsuitable for production.',
      'Visitor messages are sent over SMTP. The practice mailbox stays the sender and the visitor address is set as Reply-To, which keeps delivery reliable while a reply still reaches the right person. The same mail settings serve the password reset of the admin panel.'),
  ],
  pocketcam: [
    c('The parts of the repository',
      'The project spans two platforms: a native SwiftUI camera app and a native OBS source plugin for Windows, with the upstream iproxy tool handling USB forwarding.',
      'With the source host set to automatic, OBS starts the bundled iproxy and connects it to Apple Mobile Device Support, so the normal path needs no terminal. A WSL launcher and a browser source receiver remain as fallbacks.',
      'The app is built and signed with xtool from WSL using a free personal profile. That profile expires after seven days, so a scheduled task attempts a renewal about every six days when the phone is connected and unlocked.'),
    c('Where it stops',
      'PocketCam is an OBS source, not a webcam that every Windows program can see, and it currently carries video only.',
      'The app has to stay in the foreground while streaming. The install script refuses to continue when it finds more than one USB iOS device, because guessing which phone to install on is worse than stopping with a clear message.'),
  ],
  'dead-broke': [
    withMedia(c('Building in milestones',
      'The game is a first person co-op investigation and extraction roguelite for two to four players, built in Godot 4.5.1 with the engine version pinned.',
      'A master specification is the authoritative design and work proceeds one milestone at a time. The documented state covers the project baseline, the first person controller, physical loot with a tool inventory, networking, generated farmhouse stages, a ghost to investigate and a complete case with clues, reconstruction, an evidence board and a ritual.'), [
      { url: '/project-media/studies/db-farmhouse.webp', alt: 'First person view of a lit farmhouse doorway with the thermometer reading and tool slots', width: 1600, height: 900 },
      { url: '/project-media/studies/db-journal.webp', alt: 'The in-game journal listing evidence, behaviour and possible ghost types', width: 1600, height: 900 },
    ]),
    withMedia(c('Making states reachable for testing',
      'A horror game is slow to test by hand, so debug builds accept command line flags that jump straight into a situation.',
      'A run can start with a fixed seed and stage, with the investigation tools already switched on, in front of a particular panel, with an anomaly active or just after the player has died. A seed makes the same generated farmhouse appear again, which turns a vague bug report into something that can be repeated. The headless test suite ran 288 tests with no failures on 4 December 2026, including a sweep that builds and physically validates 120 generated stages.'), [
      { url: '/project-media/studies/db-board.webp', alt: 'The evidence board with clue cards that can be arranged and linked', width: 1600, height: 900 },
      { url: '/project-media/studies/db-ritual.webp', alt: 'The ritual screen where players choose name, cause of death and binding word', width: 1600, height: 900 },
    ]),
  ],
  'eakcraft-bosses': [
    withMedia(c('A port with its gaps written down',
      'This is an isolated Fabric adaptation of FDBosses for Minecraft 26.3, with three player shaped encounters called Bart, Jos and Yarno. The original mod is by Finderfeed.',
      'Ancient City portal keys open shared pocket arena runs. The boss skins and the choice between classic and slim models are replaceable per boss.',
      'The combat and visuals are adaptations from source, and the project notes keep a list of current approximations next to the features. Releases are documented one by one with their changes and verification.'), [
      { url: '/project-media/studies/boss-saber.webp', alt: 'A boss mid swing with a red energy blade in an animation test world', width: 854, height: 480 },
    ]),
    withMedia(c('Changing arenas without breaking live runs',
      'Rebuilding a room is risky while players may still be inside it or have a grave there.',
      'Layout coordinates for the Bart arena are shared from one class, saved older gate layouts keep their behaviour, and existing sessions are not rewritten. A rebuilt room appears with a fresh run. Decorative machinery uses blocks from another mod when installed and falls back to vanilla blocks otherwise.'), [
      { url: '/project-media/studies/boss-arena-fight.webp', alt: 'Lightning effects during a fight inside a built arena', width: 854, height: 480 },
    ]),
  ],
  'the-wall': [
    withMedia(c('Where the boundary sits',
      'New Overworld enclosures are centred on world spawn with a default radius of 4000 blocks in each direction. The mod waits until Minecraft has chosen the spawn point, then stores that centre with the world.',
      'The Nether uses the Overworld spawn coordinates divided by eight, matching portal scaling, while the End stays centred on the main island. Existing saves keep their established boundaries, so installing an update never moves a fortress people already live with.'), [
      { url: '/project-media/studies/wall-gallery.webp', alt: 'The walkable inner side of the fortress wall seen in game', width: 854, height: 480 },
    ]),
    withMedia(c('Architecture with variation',
      'A straight wall of this length turns repetitive quickly, so both faces alternate five panel motifs across bays and floors.',
      'Eyes, ribs, ledges, carved seals and branching vines are combined with buttresses, a walkable upper arcade and battlements. Four corner keeps scale with the radius, and the furnished floors alternate between library, study and archive layouts while stairs and gallery entrances stay clear.'), [
      { url: '/project-media/studies/wall-corner-render.webp', alt: 'Render of a corner keep with buttresses and the eye motif', width: 1400, height: 1050 },
    ]),
  ],
  notula: [
    c('Recording without joining the call',
      'No bot enters the meeting. The app records the chosen microphone and the Windows playback output at the same time into two separate files.',
      'Live batches appear every ten seconds. After stopping, the local Whisper worker processes the saved audio again for the final transcript. Raw audio is removed afterwards unless the user chooses to keep it, and it is always kept when processing fails.',
      'The app never downloads packages or models. Without a local model it reports that and holds on to the recording.'),
    c('Honest limits',
      'Speakers are labelled by track, as microphone or meeting. Linking names to voices is not implemented, and names are not guessed from audio.',
      'The notes are an extractive draft rather than a verified summary, so decisions and action owners need a human check. Echo from loudspeakers is not guaranteed to be removed. Self test, startup, audio and capture checks sit next to the Python unit tests.'),
  ],
  'eak-ai-highlight-creator': [
    c('Local from import to export',
      'The desktop app is built for Dutch and English creators, including speech that switches between the two. Recordings are transcribed and analysed on the computer itself.',
      'Files are inspected with ffprobe without loading them into memory and analysed in five minute chunks. Projects and media details live in a migrated SQLite database, and deleting a project leaves the source recording alone.'),
    c('Explaining a score',
      'A highlight combines speech meaning, audio energy, laughter rhythm, game context and scene changes, so the editor can show why a moment was picked.',
      'Repeated transcription noise and nearby duplicate candidates are rejected during ranking. Hardware export is only offered after a short real encode test succeeds, and the FFmpeg error is shown when it does not. In the documented release the AI analysis itself runs on the CPU.'),
  ],
  'minecraft-ai-companion': [
    c('A model that talks, code that decides',
      'The companion runs on a local model through the OpenAI compatible API of LM Studio. The default identity is Mimikyu.',
      'Social messages are routed so they cannot accidentally start jobs, quick messages stay in order and outdated ambient replies are discarded. A documented memory is treated as the only evidence for past events, which discourages the model from inventing shared stories.'),
    c('Jobs that survive a restart',
      'Larger requests become a queue: gather materials, make tools and workstations, process, build and return.',
      'Plans, routes, discovered trees and temporary scaffolds are saved with the world. Watchdogs notice real lack of movement or progress, try a limited recovery and give up cleanly instead of looping. A debug screen shows the goal, step, target, threat and inventory while this happens.'),
  ],
  'villager-news': [
    withMedia(c('Keeping villagers villagers',
      'The port brings the characters, models, animations, textures, voice acting and contextual dialogue of the Villager News add-on to Java Edition while normal villager gameplay stays intact. The original add-on belongs to its creators.',
      'Detailed animated models are converted for Entity Model Features, which keeps the visual side data driven while the Fabric code handles behaviour.'), [
      { url: '/project-media/studies/villager-end.webp', alt: 'Cinematic title card welcoming the player to the End', width: 1440, height: 810 },
      { url: '/project-media/studies/villager-sterrenvorst.webp', alt: 'Title card introducing the Sterrenvorst boss', width: 1440, height: 810 },
    ]),
    c('Growing beyond the port',
      'Later releases add their own content, including a three form End dragon encounter with telegraphed moves and cinematic scenes, a redesigned Wither and a helmet enchantment against phantoms.',
      'Cats gained articulated animations and habits such as grooming, fishing from the shore and scratching beds. A community Discord server collects support requests and update notes.'),
  ],
  'eak-minigames': [
    withMedia(c('One lobby, temporary worlds',
      'Plasmid hosts a persistent party lobby and a separate temporary level for every round, so a finished game cannot leave damage behind.',
      'The lobby is generated in code as a vaulted terminal with voting bays. Its displays live as long as the lobby and have their labels refreshed when the ballot changes. A server can override the built in arenas with its own saved maps.'), [
      { url: '/project-media/studies/mini-arenas.webp', alt: 'Overview of the themed duel arenas', width: 1260, height: 540 },
    ]),
    withMedia(c('Tests that play the lobby',
      'Java unit tests cover the rules, and Minecraft GameTests run against a real server world.',
      'The lobby round trip test checks both the sight lines to the voting pedestals and the controls themselves. The arena tests also write the assets used to bundle the maps again, so the maps and the checks come from the same source.'), [
      { url: '/project-media/studies/mini-courses.webp', alt: 'Overview of the party course designs', width: 1260, height: 810 },
    ]),
  ],
  'eak-origins': [
    c('Only size, no bonuses',
      'The mod uses the vanilla scale attribute and adds no health, damage, speed or reach bonuses. The difference is purely how a player fits through the world.',
      'The chooser uses the standard Minecraft font at normal size so full names stay on one line, and the large preview changes size over eight ticks when another option is selected. Players without a saved choice see the screen shortly after joining, once other screens are closed.'),
  ],
  'eak-enchanting': [
    c('Many ways to earn progress',
      'Mining is only one source. Dealing and taking damage, blocking with a shield, defeating creatures and periodic movement each feed the enchantments involved.',
      'Ranged and melee hits are told apart by checking whether the direct source differs from the attacker, so the right weapon receives progress. Creative players are skipped everywhere. The enchanting table has its own menu, a shelf scanner and a flying book animation.'),
  ],
  'tiktok-obs-reactions': [
    c('Pieces on one local server',
      'A Node.js server connects to TikTok Live and pushes events to browser sources that OBS displays: gifts, follows, likes, shares and comments.',
      'A web dashboard connects to a stream, shows events and edits alert duration, sound and images. Settings are saved to a configuration file, uploads supply custom assets and test buttons trigger alerts without a live audience. A separate chat reader speaks messages with browser voices, with an optional ElevenLabs key for more natural speech.'),
  ],
  'eak-stream-setup': [
    c('What the package carries and what it leaves out',
      'The package installs the OBS profile, scene collection, overlays, docks, plugins and Streamer.bot actions needed to recreate the production on another Windows computer.',
      'Stream keys, platform logins and old passwords are deliberately excluded. After installing, the new user signs in to Twitch in Streamer.bot and OBS once, which keeps credentials out of anything that gets copied around.'),
  ],
  'wheel-of-fortune': [
    c('The server picks the winner',
      'Right clicking spins the large wheel in the world. The server chooses the weighted winner, so every nearby player sees the same rotation and result.',
      'Each placed wheel has its own Wheel of Names link or up to 32 entries made in game. An entry can teleport the player who started the spin, two seconds after the reveal, and destinations outside the world height or border are refused. Bedrock players can join through Geyser, Floodgate and Hydraulic without installing the mod.'),
  ],
  'zephikyu-pngcalls': [
    c('Audio never leaves the browser',
      'Players open a room link, pick an idle and a talking image and allow microphone access. The volume is measured locally and only a speaking status goes to the server.',
      'The host dashboard requires an account while invited players do not. Because it does not depend on a game mod, Discord or a particular game, it works next to whatever the group is playing.'),
    c('Installing it somewhere real',
      'It runs with Docker Compose, keeping the SQLite database and the uploads in persistent volumes that should be backed up together.',
      'A one command installer creates a Proxmox container, asks for optional resources and a domain, and sets up HTTPS with Caddy. HTTPS matters here because browsers only grant remote microphone access on a secure page.'),
  ],
  lazyaf: [
    withMedia(c('Controls and safety',
      'Timing is set in hours, minutes, seconds and milliseconds, with an optional random offset. Mouse mode supports three buttons, single or double clicks and a picked screen position, and keyboard mode sends a chosen key.',
      'Because an auto clicker can run away from its user, a global hotkey starts and stops it and moving the mouse into a screen corner stops it at once. Settings are saved between sessions, and a GitHub Actions workflow builds the release.'), [{ url: '/project-media/studies/lazyaf-window.webp', alt: 'The LazyAF window with timing, mouse, keyboard and repeat settings', width: 1002, height: 932 }]),
  ],
  'anime-quotes-manager': [
    c('Two small tools around one database',
      'One window fetches images for a search term with icrawler. A second runs PaddleOCR over the downloaded folder and shows the extracted quotes in a table.',
      'Quotes are stored in a local SQLite database and can be exported to JSON for use elsewhere. Splitting fetching from extraction means the slower recognition step can be repeated without downloading anything again.'),
  ],
}
