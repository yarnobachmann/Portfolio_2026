import type { ProjectStudy } from './cms/projects'

export type { ProjectStudy } from './cms/projects'

export const projectCaseStudies: Record<string, ProjectStudy | undefined> = {
  "kathara-nova": {
    "headline": "A clear path from exploring care to booking a session",
    "intro": "A practice website has to answer two different kinds of questions. Someone discovering Kathara Nova wants to know what happens in a treatment and whether it feels right for them. Someone who already intends to visit wants to find a price, an address or an appointment. The design gives both visitors a useful first step and keeps that distinction visible as they move deeper into the site.",
    "focus": "Website and content structure",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/studies/kathara-nova-home.webp",
      "alt": "Homepage with treatment and appointment links.",
      "width": 1440,
      "height": 940
    },
    "chapters": [
      {
        "title": "Make the first visit easy",
        "text": "A visitor can arrive with a question about a treatment or with the intent to book. The homepage supports both paths with links to explore treatments and to make an appointment. The warm palette and photography carry through the rest of the site.",
        "paragraphs": [
          "The desktop homepage puts the appointment action in a stable place in the navigation. Its introduction creates space for a second decision: read about the treatments first. An introductory photograph and the warm cream and gold palette give the practice a recognizable presence before visitors have to parse a list of services. The same colors and hierarchy can then do quieter work elsewhere, where the reader has a particular question to answer.",
          "The site uses Dutch throughout. That includes the navigation, treatment pages and appointment actions. Consistent language matters when a reader follows a treatment link straight from a search result and sees the rest of the site for the first time."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/kathara-nova-home.webp",
            "alt": "Homepage with treatment and appointment links.",
            "width": 1440,
            "height": 940
          },
          {
            "url": "/project-media/studies/kathara-nova-treatment-mobile.webp",
            "alt": "The treatment page on mobile, with the same site navigation and visual identity.",
            "width": 440,
            "height": 850
          }
        ]
      },
      {
        "title": "Separate workshops from treatments",
        "text": "Workshops have a dedicated destination in the main navigation. Location, rates, gallery and contact sit together in the Practice menu so visitors can answer practical questions from any treatment page.",
        "paragraphs": [
          "The workshop screenshot shows how that distinction becomes a page. Its opening leads with the experience of making something and uses a close photograph of work in progress. A treatment page can spend more space on what a session involves. Giving workshops their own route lets each page set the right expectations before getting into practical details.",
          "The clinical and practical questions also have different lifetimes. Someone may read several treatments before looking up the location once. Grouping rates, location, gallery and contact under Practice gives those answers a consistent home. The woodland photograph shows a piece of practical information the interface cannot convey by itself: what the surroundings actually look like."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/kathara-nova-workshops.webp",
            "alt": "The workshops page gives events their own place in the navigation.",
            "width": 1440,
            "height": 940
          },
          {
            "url": "/project-media/kathara-nova-practice.webp",
            "alt": "The practice’s wooded location in Schoonoord.",
            "width": 1080,
            "height": 720
          }
        ]
      },
      {
        "title": "Make contact available on the narrow layout",
        "text": "The mobile treatment page carries the visual language into a long reading layout. Service navigation and the appointment action remain available as visitors move from the overview into individual treatment pages.",
        "paragraphs": [
          "On a phone, the treatment description reads as one continuous column. The visitor can arrive there directly, read enough to decide, then still find their way to the rest of the services or the appointment action. This is a more useful test of the navigation than simply shrinking the homepage. It checks what happens once someone skips the homepage entirely.",
          "The desktop and mobile captures show the same identity at different scales. Images, headings and appointment wording have to do the same work with much less screen space on a phone. The result is a site a visitor can use while deciding what to book as well as when preparing to visit."
        ],
        "visuals": [],
        "steps": [
          "Read the treatment page",
          "Check the practical details",
          "Use the appointment link"
        ]
      }
    ],
    "result": "The public site includes treatments, workshops, a practice gallery and appointment information in Dutch."
  },
  "pocketcam": {
    "headline": "A wired iPhone camera with controls inside OBS",
    "intro": "PocketCam treats the iPhone as a camera head and OBS as the production desk. The phone captures the picture while the OBS source controls the camera and receives the feed over USB. Building both ends made it possible to measure how long a frame spent in the pipeline and to change the parts that were adding delay. Some of the most useful progress came from testing plausible optimizations and removing the ones that made the feed slower.",
    "focus": "Capture, transport and latency",
    "tone": "cyan",
    "hero": {
      "url": "/project-media/pocketcam-app-icon.webp",
      "alt": "PocketCam iPhone app icon.",
      "width": 1200,
      "height": 1200
    },
    "chapters": [
      {
        "title": "Put the controls where the stream is",
        "text": "The OBS source exposes hardware-supported controls and sends changes over the same connection as the video. The phone reports the lenses and settings it can actually apply, while its own app remains a live monitor.",
        "paragraphs": [
          "Turning the camera into an OBS source makes its controls available in the same place as the other sources for a scene. The phone can tell OBS which lenses and settings are supported, so the control surface reflects the actual device in use. The operator can make an adjustment from the desk and keep the phone mounted where the shot needs it.",
          "That arrangement also makes the connection bidirectional. The feed carries frames toward OBS, while setting changes go back to the phone. The capture app retains a useful preview so someone at the camera can still check its framing."
        ],
        "visuals": [],
        "steps": [
          "iPhone capture",
          "USB forwarding",
          "OBS video source"
        ]
      },
      {
        "title": "Measure the delay from the camera sample",
        "text": "At 1080p60 and JPEG quality 95, PocketCam’s recorded mean dropped from 92 ms to 75 ms after the sender began skipping new frames while it already had one in flight. To interpret that number, the project first had to establish when a frame’s journey began and where it ended.",
        "paragraphs": [
          "The timing boundary mattered before any comparison made sense. Starting the clock in the delegate skipped time that the frame had already spent in the phone’s capture pipeline. The sample timestamp lets that time show up in the measurement, which ends when OBS has decoded the frame. Display and streaming delays fall after that boundary.",
          "Early frame dropping addressed a different source of delay. If the sender already had a frame in flight, encoding another one could create extra work for a frame that was already on its way to becoming stale. Skipping that work improved the recorded average for one specific capture configuration, giving the project a concrete result to compare against."
        ],
        "visuals": [],
        "steps": [
          "92 ms average before",
          "75 ms after early frame drop"
        ]
      },
      {
        "title": "Revert the change that added delay",
        "text": "Scaling and cropping on the phone before JPEG encoding pushed a separate recorded run from 77 ms to 102 ms average at the same settings. That change was reverted. The design supports JPEG and real-time H.264, with native Windows USB forwarding as the default.",
        "paragraphs": [
          "Cropping and scaling before encoding looked like a plausible way to reduce the work later in the pipeline. The recorded test showed that adding those operations on the phone cost more than it saved in that run. Reverting the change kept the lower-latency baseline intact and left framing available elsewhere in the production setup.",
          "The recorded figures refer to two comparisons. One tested early frame dropping, and the other tested phone-side preprocessing. Treating them independently keeps the case study useful for someone deciding which change to reproduce."
        ],
        "visuals": [
          {
            "url": "/project-media/pocketcam-app-icon.webp",
            "alt": "PocketCam iPhone app icon.",
            "width": 1200,
            "height": 1200
          }
        ]
      },
      {
        "title": "Move transport into the OBS source",
        "text": "The plugin starts a native Windows USB forwarding helper when possible and keeps one shared helper across sources. The WSL route stays available for compatibility. Video packets carry the sample timestamp. Control messages and clock synchronization travel along the same connection.",
        "paragraphs": [
          "Moving USB forwarding into the OBS workflow reduced the setup required before adding a source. The Windows helper can be shared by multiple sources, while WSL remains a fallback for existing installations that rely on it. The data flowing through that connection includes enough timing information for the application’s measurements and enough device information for the source’s controls.",
          "The project consequently has several separate concerns to check when a feed struggles. The capture app has to produce frames, transport has to keep up, and OBS has to decode the result. Measuring across those stages, and recording the exact codec and settings used, makes the next change much easier to judge."
        ],
        "visuals": [],
        "steps": [
          "Phone video and capture timestamp",
          "Native USB forwarding",
          "OBS decode and camera controls"
        ]
      }
    ],
    "result": "A Windows OBS source with bidirectional control and timing instrumentation. The phone stays in the foreground during capture."
  },
  "dead-broke": {
    "headline": "Build a co-op horror case around things players can carry",
    "intro": "Dead Broke is a co-op horror case set in a generated farmhouse. Two to four players enter with tools, work out what happened there, and decide what they can carry back out. The evidence and the physical loot give the house two overlapping purposes. It is the place to solve the case and a place the team may have to cross repeatedly while moving equipment and valuables.",
    "focus": "Gameplay systems and character development",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/studies/dead-broke-lineup.webp",
      "alt": "A development lineup explores differences in outfits, proportions and head shapes.",
      "width": 1600,
      "height": 900
    },
    "chapters": [
      {
        "title": "Give the haunting a playable shape",
        "text": "A generated farmhouse sets up a loop for two to four players. They gather evidence, reconstruct what happened and perform an exorcism. Physical loot and a tool inventory add decisions about what to carry out while the case is still underway.",
        "paragraphs": [
          "The case has a sequence players can understand even when the house varies. Finding evidence gives the team material to reconstruct events. The reconstruction gives them something to act on before the ritual. Extraction adds a practical question at the end of that chain: who has room to carry what, and which route can they take back?",
          "Keeping equipment and valuables involved grounds the investigation in movement through the house. For the developer, that means the same route must serve players who are looking for clues, returning with tools or trying to leave with an object. A space that looks convincing in a screenshot still has to work in all three situations."
        ],
        "visuals": [],
        "steps": [
          "Find clues",
          "Reconstruct the case",
          "Perform the ritual",
          "Extract the loot"
        ]
      },
      {
        "title": "Make different characters read in the same scene",
        "text": "Head geometry, hair and outfit proportions went through separate studies. The appearance system keeps body builds and cosmetics visual, allowing the same gameplay controller to support distinct silhouettes.",
        "paragraphs": [
          "The lineup shows how much differentiation comes from the outline alone. A quick glance can pick up variations in shoulder width, head shape, hair and outfit bulk. That is particularly useful in a first-person co-op game, where the other characters spend much of their time at an angle or at the far end of a room.",
          "Separating appearance from the player controller lets the wardrobe develop without multiplying gameplay setups for each look. The models can share the movement and interaction behavior while the visual work concentrates on the proportions and clothing that make each character identifiable."
        ],
        "visuals": [
          {
            "url": "/project-media/dead-broke-character-lineup.webp",
            "alt": "An earlier character lineup used to compare proportions.",
            "width": 1600,
            "height": 900
          },
          {
            "url": "/project-media/studies/dead-broke-head-study.webp",
            "alt": "Close study of the low-poly heads and hair silhouettes.",
            "width": 1600,
            "height": 900
          },
          {
            "url": "/project-media/studies/dead-broke-back-study.webp",
            "alt": "Rear view of the character silhouettes and outfits.",
            "width": 1600,
            "height": 900
          }
        ]
      },
      {
        "title": "Test expression from more than one angle",
        "text": "The face studies compare expression shapes head-on and at an angle. In the implemented voice system, the mouth follows playback loudness and includes blinking. The outfit panel lets players inspect choices on a turning character preview.",
        "paragraphs": [
          "A face that reads in a straight-on sheet can flatten in a three-quarter view. The side-by-side expression material exposes which mouth shapes and facial features are still easy to see when the head turns. The wardrobe preview applies the same principle by letting the player inspect the model in motion from several angles.",
          "The voice-driven mouth movement in the implemented build is tied to playback loudness. It gives a visible response while a player speaks, and blinking adds another independent movement. These are small, observable animation choices that help the selected model feel part of the room."
        ],
        "visuals": [
          {
            "url": "/project-media/dead-broke-expressions.webp",
            "alt": "Expression tests for the player face.",
            "width": 1600,
            "height": 498
          },
          {
            "url": "/project-media/studies/dead-broke-face-angle.webp",
            "alt": "Expression study viewed from an angle to check the silhouette.",
            "width": 1680,
            "height": 523
          },
          {
            "url": "/project-media/studies/dead-broke-lineup.webp",
            "alt": "A development lineup explores differences in outfits, proportions and head shapes.",
            "width": 1600,
            "height": 900
          }
        ]
      },
      {
        "title": "Fix stairs at the collision layer",
        "text": "The development log records a capsule snagging on individual step risers. The stairs kept their visible treads but gained a continuous invisible ramp through the step edges. This also helps physically carried objects pass over stairs more smoothly.",
        "paragraphs": [
          "The stairs exposed a problem where the visual and physical designs wanted different things. Individual treads give a staircase its character, yet a capsule moving over every collision riser can snag. The invisible ramp keeps the drawn staircase in the farmhouse and changes the surface used by movement.",
          "Physical loot makes that adjustment worth checking beyond a player walking upstairs. A carried object also crosses the join between flat floor and stair collision. The development log’s reproduction and the follow-up checks make this a concrete example of scene art, movement and item handling converging on the same small part of the level."
        ],
        "visuals": [],
        "steps": [
          "Reproduce the snag with the capsule",
          "Replace the stepped collision surface with a ramp",
          "Verify carried objects and thresholds"
        ]
      }
    ],
    "result": "The development report records work through the M9 character and cosmetics follow-up, including a playable farmhouse case and networked co-op."
  },
  "eakcraft-bosses": {
    "headline": "Build an encounter that reads before the first hit",
    "intro": "The EAKCraft bosses are authored encounters for a shared SMP world. A boss needs an entrance that establishes where to look, attacks that can be read under pressure, and sequences that suit the particular character. Bart, Jos and Yarno provide three different examples. The arena footage shows the setting and camera choices, while the development captures let you inspect a single pose or transition much more closely.",
    "focus": "Encounter design, staging and animation",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/eakcraft-bosses-bart-encounter.webp",
      "alt": "Bart enters during the in-game cinematic.",
      "width": 854,
      "height": 480
    },
    "chapters": [
      {
        "title": "Establish scale, then introduce the boss",
        "text": "The opening view shows Bart’s arena before the camera closes the distance. Dialogue, motion and effects lead into the encounter. Jos’s introduction uses lighting and the surrounding machinery to build a different tone.",
        "paragraphs": [
          "Bart’s wide establishing view makes the arena legible while the encounter still has room to build. When the shot moves closer, movement and effects have a frame of reference: the viewer has already seen the size of the space that contains them. The arena capture and the intro clip show the difference between designing a location and choosing how to reveal it.",
          "Jos’s entrance comes from a different kind of place. Machinery and lighting are part of the shot, so the setting can establish the encounter’s tone before the player sees an attack. The shared encounter framework leaves room for that difference in direction."
        ],
        "visuals": [
          {
            "url": "/project-media/eakcraft-bosses-bart-arena.webp",
            "alt": "The opening view establishes the shape of Bart’s arena.",
            "width": 854,
            "height": 480
          },
          {
            "url": "/project-media/eakcraft-bosses-bart-encounter.webp",
            "alt": "Bart enters during the in-game cinematic.",
            "width": 854,
            "height": 480
          },
          {
            "url": "/project-media/eakcraft-bosses-jos-intro.webp",
            "alt": "Lightning frames the machinery during Jos’s introduction.",
            "width": 854,
            "height": 480
          }
        ],
        "video": {
          "src": "/project-media/studies/eakcraft-bosses-bart-intro-v2.mp4",
          "poster": "/project-media/studies/eakcraft-bosses-bart-intro.webp",
          "caption": "Bart’s full intro cutscene, from the hangar fly-through to the title card and the start of the fight, with sound.",
          "sound": true
        }
      },
      {
        "title": "Check the windup in a plain test world",
        "text": "Yarno’s avatar moves were captured in a flat scene so timing and pose could be inspected without the arena getting in the way. The captures show separate attack states during development.",
        "paragraphs": [
          "The flat-world captures remove most of the competing detail from a test. It becomes easier to compare the direction of the avatar’s body, the silhouette of the raised arm and the space that a boomerang motion occupies. Each of those is easier to adjust while it can be inspected on its own.",
          "A windup has to carry information into the playable encounter. The important part for the player is the change they can identify before they have to respond. Capturing the individual states gives an animator a way to inspect what the pose is communicating, then compare that with what survives once the arena, camera and effects return."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eakcraft-bosses-avatar-windup.webp",
            "alt": "Captured windup pose from Yarno’s avatar moveset.",
            "width": 854,
            "height": 480
          },
          {
            "url": "/project-media/studies/eakcraft-bosses-avatar-boomerang.webp",
            "alt": "Runtime capture of an avatar attack during animation review.",
            "width": 854,
            "height": 480
          }
        ]
      },
      {
        "title": "Stage the interludes as separate environments",
        "text": "The version 0.74 review captures show a funfair lineup and a separate rider view for the sky interlude. Each asks for a different camera distance and point of view. These tests complement the earlier flat-world passes where individual attacks were inspected.",
        "paragraphs": [
          "The funfair lineup can be evaluated as an ensemble, with characters and objects sharing the frame. The rider view has a different constraint: enough of the scene has to stay visible while the point of view moves with the action. Keeping them as separate review environments made it possible to judge staging at the scale each sequence actually uses.",
          "The tracker also provides useful boundaries on what was finished at that point. A client-and-server milestone can be recorded while additional attacks and phase choreography are still being developed. The clips show specific sequences and review passes from that wider process."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/bosses-funfair.webp",
            "alt": "Runtime capture from the funfair interlude lineup.",
            "width": 854,
            "height": 480
          },
          {
            "url": "/project-media/studies/bosses-sky.webp",
            "alt": "Runtime camera check from the sky interlude.",
            "width": 854,
            "height": 480
          }
        ]
      }
    ],
    "result": "Custom EAKCraft encounters for Bart, Jos and Yarno, built on Finderfeed’s FDBosses. The EAKCraft tracker records a 0.90.3 client-and-server milestone on 1 December 2026. Finishing the remaining attack branches and phase choreography was still queued, with final boss skins listed in the backlog.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        },
        {
          "slug": "eak-origins",
          "title": "EAKCraft Origins"
        }
      ]
    }
  },
  "the-wall": {
    "headline": "Design a world boundary you can recognize and explore",
    "intro": "A world border normally answers one question: how far can players go? The Wall also has to work as a landmark and as a space players can enter. The project therefore combines three design problems. Its silhouette has to hold up at a distance, its rooms have to feel coherent from the inside, and its generation has to cope with a boundary that may be expanded in a running world.",
    "focus": "Procedural architecture and world generation",
    "tone": "rust",
    "hero": {
      "url": "/project-media/the-wall-fortress-corner.webp",
      "alt": "Exterior render of the Watching Fortress corner.",
      "width": 1400,
      "height": 1050
    },
    "chapters": [
      {
        "title": "Build the silhouette out of repeatable pieces",
        "text": "The outer corner and wall panel show how repeated sections create one continuous fortress. The carved eyes break up the stone fields, while the tower shaft extends above the wall before its horned crown begins.",
        "paragraphs": [
          "Repeating the wall panel gives the perimeter a consistent rhythm. The fortress corner has a different job because it has to connect two runs of that pattern and read as a distinct landmark. The horned crown, taller tower shaft and carved eyes help those forms stay identifiable even though both use the same material vocabulary.",
          "The exterior renders give the geometry a useful review scale. At a distance, the blocks group into a readable mass. Closer to the wall, the relief and bands give players smaller details to follow. A single section therefore has to work both as a piece of architecture and as a repeatable world-generation unit."
        ],
        "visuals": [
          {
            "url": "/project-media/the-wall-fortress-corner.webp",
            "alt": "Exterior render of the Watching Fortress corner.",
            "width": 1400,
            "height": 1050
          },
          {
            "url": "/project-media/studies/the-wall-inner-corner.webp",
            "alt": "Inside corner showing how the wall wraps the tower.",
            "width": 1400,
            "height": 1050
          },
          {
            "url": "/project-media/the-wall-wall-detail.webp",
            "alt": "Repeating wall section with the carved-eye motif.",
            "width": 1500,
            "height": 1050
          }
        ]
      },
      {
        "title": "Design rooms inside the perimeter",
        "text": "The cutaway reveals beacon, stair and gallery spaces hidden by the exterior. Library, study and archive levels vary furnishings and keep openings for the spiral stair. These are development renders of the generated block geometry.",
        "paragraphs": [
          "The cutaway allows several floors to be inspected together. Openings must align with the spiral stair, and the beacon needs a coherent vertical space. Those constraints run through the whole tower, while each floor can vary its shelves, furniture or circulation.",
          "The library interior illustrates the trade-off. Giving it a distinct purpose makes the tower feel like somewhere to explore, but furnishings still have to leave a clear way to the next level. Viewing generated block geometry before testing it in a world helps catch interruptions in that route."
        ],
        "visuals": [
          {
            "url": "/project-media/the-wall-beacon-cutaway.webp",
            "alt": "Cutaway of the beacon hall and its stacked floors.",
            "width": 1200,
            "height": 1000
          },
          {
            "url": "/project-media/studies/the-wall-library.webp",
            "alt": "Library floor shown in a close architectural render.",
            "width": 1300,
            "height": 1000
          }
        ]
      },
      {
        "title": "Keep the center stable as the world changes",
        "text": "The Overworld center is captured at world creation and persists through expansion, even if spawn moves later. The Nether scales that center by 1:8. The End remains centered on its main island. Tests covered translated geometry and an isolated smaller enclosure was built and expanded.",
        "paragraphs": [
          "Saving the construction center makes the border independent of later changes to the general spawn point. If an expansion used a new spawn coordinate, the new geometry could shift relative to the walls that were already in place. The saved center acts as the shared point for both the original boundary and the enlarged one.",
          "That rule still needs a definition per dimension. The Nether relationship follows the game’s scaled coordinates and the End follows the main island. The smaller isolated enclosure made an expansion and restart practical to run while exercising the same center logic."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/the-wall-guardian-test.webp",
            "alt": "Runtime capture from the guardian flight check.",
            "width": 854,
            "height": 480
          }
        ],
        "steps": [
          "Save the center",
          "Admit edge chunks",
          "Expand around the same point"
        ]
      },
      {
        "title": "Keep a generation stall reproducible",
        "text": "An isolated expansion test exposed a case where a chunk request completed but the immediate lookup still returned nothing. Using the completed request allowed construction to resume. The test notes record the remaining 60 chunks finishing and a restart preserving the saved center.",
        "paragraphs": [
          "The isolated test exposed a distinction between the requested chunk being ready and a second lookup being able to see it immediately. Continuing from the completed request solved that case directly. With the test enclosure already set up, the resumed work could be observed all the way through the remaining chunk queue.",
          "Restarting was a separate check. Completion tells you the builder made it through the current run. A restart checks whether the saved world information still gives the next run the same center. Together those checks connect the generation fix to the experience of maintaining a live world."
        ],
        "visuals": [],
        "steps": [
          "Reproduce the stalled expansion",
          "Consume the completed chunk request",
          "Check expansion and restart"
        ]
      }
    ],
    "result": "A configurable fortress boundary for Fabric. The default Overworld enclosure is 8,000 by 8,000 blocks. The EAKCraft tracker records that version 1.7.0 passed the spawn-centered world and expansion checks on 28 November 2026.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        },
        {
          "slug": "eak-origins",
          "title": "EAKCraft Origins"
        }
      ]
    }
  },
  "notula": {
    "headline": "Keep meeting capture, transcription and draft notes local",
    "intro": "Notula began with an upload workflow and became a Windows app people could start at the beginning of a meeting. Its work is to capture what happened, turn it into a transcript and offer draft minutes while keeping the files local. Designing that workflow meant deciding what to show while the meeting is still running, what to revisit when it ends, and what can be recovered when a processing stage fails.",
    "focus": "Windows audio capture and transcription",
    "tone": "cyan",
    "chapters": [
      {
        "title": "Move capture to a native desktop workflow",
        "text": "The initial upload page became a WinForms app with a local Python worker. WASAPI captures the microphone and system playback separately, preserving which track a line came from. Live batches feed the transcript as the conversation proceeds.",
        "paragraphs": [
          "System playback and microphone input are recorded as separate tracks. That gives the app a stable distinction between the sound coming from the computer and the local microphone even when several remote participants talk through the same speakers. Capturing the two sources separately also keeps one track available to inspect if a problem is isolated to the other.",
          "The desktop app and local Python worker have distinct responsibilities. The native application handles the recording workflow while the worker handles transcription. The live transcript shows what the pipeline has managed to process so far, which is useful when a meeting is still underway and there is no finished recording to upload."
        ],
        "visuals": [],
        "steps": [
          "Microphone + system playback",
          "Live Whisper batches",
          "Final pass after stopping"
        ]
      },
      {
        "title": "Label evidence at the level the app knows",
        "text": "The two tracks are labeled by source. Individual speakers require identification the app does not have. Draft actions and decisions are derived from transcript cues and remain reviewable. The user can choose whether to retain raw audio after successful processing.",
        "paragraphs": [
          "Track labels communicate the piece of evidence the recorder can actually establish. A line from system playback may be anyone on the call. A line from the microphone usually says more about where the sound was captured than who spoke it. Keeping those labels at the source level helps a reviewer verify an attribution before including it in minutes.",
          "The same principle applies to actions and decisions. Transcript cues can suggest something worth following up, and the draft keeps those suggestions reviewable. The meeting record can be checked against the transcript before a reader relies on an item as an agreed action."
        ],
        "visuals": [],
        "steps": [
          "Transcript",
          "Draft minutes",
          "Optional audio retention"
        ]
      },
      {
        "title": "Make the final pass recoverable",
        "text": "The live preview runs in batches of roughly ten seconds. Stopping triggers another pass over the saved audio for the final transcript. If processing fails, audio stays available for recovery. After success, retention follows the user’s selection.",
        "paragraphs": [
          "A live preview and a final transcript serve different moments in the workflow. Short live batches get readable text onto the screen during a meeting. The final pass can work through the saved tracks after recording stops. The stored WAVs are the recovery point between those two stages.",
          "Retention is tied to successful processing. That prevents a preferred cleanup action from taking away the only useful input when a transcript fails. Once processing has succeeded, the user’s retention setting can decide whether there is still a reason to keep the raw audio."
        ],
        "visuals": [],
        "steps": [
          "Write separate WAV tracks",
          "Process saved batches after stopping",
          "Keep audio on failure"
        ]
      }
    ],
    "result": "A desktop workflow for capturing a Teams conversation and producing a local transcript and draft minutes."
  },
  "eak-ai-highlight-creator": {
    "headline": "Turn a long gameplay recording into a shortlist a creator can review",
    "intro": "A long gameplay recording can contain a memorable line, a visual surprise or a reaction worth cutting into a short. Finding those moments and turning them into a clip are distinct jobs. The Highlight Creator starts with a shortlist and a searchable transcript, then lets the creator carry the chosen moment through trimming, subtitles and export.",
    "focus": "Local video analysis and editing workflow",
    "tone": "cyan",
    "hero": {
      "url": "/project-media/eak-ai-highlight-creator-project-lockup.webp",
      "alt": "The EAK Clip Lab wordmark and mascot artwork.",
      "width": 1600,
      "height": 900
    },
    "chapters": [
      {
        "title": "Show why a clip was surfaced",
        "text": "Local analysis uses the transcript alongside audio and visual activity. The review interface exposes the signals behind a candidate and supports transcript search, so the creator can also find a moment by what was said.",
        "paragraphs": [
          "The analysis has several kinds of evidence to work with. A transcript can reveal a joke or a particular line, while changes in sound and motion help identify moments with less dialogue. Displaying the signals beside the suggestion gives the creator a way to understand a high rank and decide whether the proposed clip fits the recording.",
          "Search gives speech a use outside ranking. A creator who remembers part of a conversation can find the surrounding passage directly. Keeping the transcript and candidate view together supports both revisiting a known moment and discovering one that was easy to miss in the full recording."
        ],
        "visuals": [],
        "steps": [
          "Import and transcribe",
          "Review candidate moments",
          "Find lines in the transcript"
        ]
      },
      {
        "title": "Keep decisions in the editor",
        "text": "Clip selection leads into a trimming and subtitle workflow. Export supports horizontal and vertical MP4. Keeping review, editing and export in the same app means a suggested moment can become a usable clip without rebuilding the cut elsewhere.",
        "paragraphs": [
          "A useful suggestion still needs a beginning and an ending. A line may only work with the previous sentence, or the payoff may come after a draft cut. The editor keeps the recording available around the candidate so the creator can make that judgment and adjust the trim.",
          "Subtitles and aspect ratio are decisions about the finished piece. The same source can work as a horizontal clip or in a vertical export with a different viewing context. Keeping both outputs attached to the edit gives the creator a shorter path from a reviewed candidate to the occasion where it will be used."
        ],
        "visuals": [
          {
            "url": "/project-media/eak-ai-highlight-creator-project-lockup.webp",
            "alt": "The EAK Clip Lab wordmark and mascot artwork.",
            "width": 1600,
            "height": 900
          }
        ]
      },
      {
        "title": "Leave an explanation next to candidate rankings",
        "text": "The analysis notes distinguish what a proposed moment contains from how it was ranked. Speech, sound and visual activity contribute signals. The review flow also keeps favorites and transcript search available so the creator can choose an alternative to the ranking.",
        "paragraphs": [
          "Favorites preserve choices made during review, and transcript search makes quieter passages reachable even when louder or busier sections rank above them. In practical terms, the candidate list becomes one way to explore the recording alongside two other ways of getting back to a useful moment.",
          "That arrangement also makes rankings easier to review during development. A surfaced segment has inspectable signals, an available transcript and an editable cut. Those are different things to check when a suggested moment feels wrong: the analysis may have noticed something real even if the opening or ending of the proposed clip still needs work."
        ],
        "visuals": [],
        "steps": [
          "Inspect candidate signals",
          "Use transcript search or favorites",
          "Trim the chosen moment"
        ]
      }
    ],
    "result": "A local-first Windows workflow for gaming clips in Dutch, English and mixed-language speech."
  },
  "minecraft-ai-companion": {
    "headline": "Separate conversation from work in a Minecraft companion",
    "intro": "A companion inside Minecraft has to share a world with the player. A line in chat may refer to a completed action, ask the character to do something new or simply continue a conversation. A job then has to survive movement, obstacles and changes in inventory. The mod treats those as two kinds of interaction and uses observable game state to tell whether the practical work is progressing.",
    "focus": "AI interaction and world behavior",
    "tone": "cyan",
    "hero": {
      "url": "/project-media/studies/minecraft-ai-companion-skin.webp",
      "alt": "The original texture sheet for the companion’s configurable Mimikyu skin.",
      "width": 512,
      "height": 512
    },
    "chapters": [
      {
        "title": "Make chat and jobs behave differently",
        "text": "A casual line goes to dialogue. A job request starts a game behavior with its own progress and recovery rules. The dialogue layer can interpret a reference to a recently crafted item without resending the current task.",
        "paragraphs": [
          "Dialogue can refer to what the companion recently did. When a player mentions an item in conversation, that reference stays meaningful without automatically starting the same crafting task again. A new job has a different lifetime and can keep running after the original chat message is gone.",
          "The separation gives each side a useful record to work from. Conversation can use recent context, and the behavior layer can use a current goal and navigation step. Players still communicate through the same game, while the implementation can reason about a reply and an action independently."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/minecraft-ai-companion-skin.webp",
            "alt": "The original texture sheet for the companion’s configurable Mimikyu skin.",
            "width": 512,
            "height": 512
          }
        ]
      },
      {
        "title": "Recover when the world gets in the way",
        "text": "The companion checks whether it is moving or making progress and attempts bounded recovery if it stalls. Its optional progression mode stores confirmed milestones and lets the player stop or resume the expedition.",
        "paragraphs": [
          "A job can stall for ordinary Minecraft reasons. A route may be blocked or the companion may keep moving without getting closer to a task. Progress checks make that distinction visible to the behavior layer. Bounded attempts give it a chance to recover and put a stopping point on retries that keep encountering the same obstacle.",
          "Optional progression carries confirmed milestones across runs. When the player stops an expedition, that record supplies a point to resume. Each milestone has to come from something the game can observe, such as the companion actually acquiring the required item."
        ],
        "visuals": [],
        "steps": [
          "Interpret the request",
          "Start a game task",
          "Check progress",
          "Recover or stop"
        ]
      },
      {
        "title": "Verify progress against the actual game state",
        "text": "The companion checks inventory milestones and tracks a goal and navigation step. Stalled tasks have bounded recovery, and a full inventory can trigger a trip to a nearby chest. The debug screen shows goal, route recovery and inventory when a run needs investigation.",
        "paragraphs": [
          "An inventory milestone is more useful evidence than a response that claims a task is done. A full inventory is also actionable: the companion can use a nearby chest to recover space and then continue. The debug screen puts the relevant layers together so a stalled run can be inspected with the current goal, inventory and route recovery visible.",
          "These checks make development failures more concrete. The goal can be correct while the route fails, or the route can work while the inventory leaves no room for progress. Inspecting those states separately gives the next review a specific behavior to reproduce."
        ],
        "visuals": [],
        "steps": [
          "Read current goal and inventory",
          "Try a recoverable action",
          "Pause when attempts are exhausted"
        ]
      }
    ],
    "result": "A configurable Fabric companion that connects to a local language model through LM Studio."
  },
  "villager-news": {
    "headline": "Bring the add-on’s performances across to Java Edition",
    "intro": "The Villager News port brings performances from an existing add-on to Java Edition. The work ranges from keeping a character’s motion and dialogue recognizable to rebuilding the way Java renders attachments, effects and on-screen text. Model sheets, repeatable test scenes and small fixes tell different parts of that story. A model can look correct in isolation and still need work when attached to a moving character.",
    "focus": "Model conversion, animation and visual testing",
    "tone": "rust",
    "hero": {
      "url": "/project-media/studies/villager-news-sculk-roster.webp",
      "alt": "Sculk mob roster captured in the test world.",
      "width": 1440,
      "height": 810
    },
    "chapters": [
      {
        "title": "Bring the characters across without losing their timing",
        "text": "The port adapts the add-on’s models, animation and contextual voice lines while retaining ordinary villager behavior. Conversion and compatibility work make the original assets usable in Java Edition. The characters and source add-on are credited to their creators.",
        "paragraphs": [
          "A voice line and an animation both depend on what the character is doing at the time. Making the assets load is the first step. They also need to appear in the intended context, with ordinary villager behavior still available around the performance. This is where an asset conversion becomes integration work.",
          "The roster capture puts several converted characters in one scene. That makes it possible to review relative silhouettes and readable details together. The original source add-on and characters retain their creator credits, while the Java work is documented through the conversion and integration shown here."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/villager-news-sculk-roster.webp",
            "alt": "Sculk mob roster captured in the test world.",
            "width": 1440,
            "height": 810
          }
        ]
      },
      {
        "title": "Give the dragon forms different silhouettes",
        "text": "The three form studies compare wing, neck and head geometry from multiple views. The slender Aetherwyrm, armored Bastion and three-headed Hydra each carry their own visual profile before effects and camera work are added.",
        "paragraphs": [
          "Each model study asks how much of the form can be recognized by outline. Aetherwyrm has a slender shape, Bastion carries its mass in armor, and Hydra reads through several heads and necks. Looking at the wings and heads from multiple angles helps check whether each distinction survives away from its most flattering view.",
          "These studies also establish a useful order of work. Geometry can be reviewed while the shapes are still easy to compare. Camera work, effects and the motion of the body can be evaluated against those silhouettes once they are added."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/villager-news-dragon-first.webp",
            "alt": "Aetherwyrm model shown from two angles in a development comparison.",
            "width": 1440,
            "height": 810
          },
          {
            "url": "/project-media/studies/villager-news-dragon-second.webp",
            "alt": "Bastion model comparison showing its armored silhouette.",
            "width": 1440,
            "height": 810
          },
          {
            "url": "/project-media/studies/villager-news-dragon-third.webp",
            "alt": "Hydra model comparison showing a multi-headed silhouette.",
            "width": 1440,
            "height": 810
          }
        ]
      },
      {
        "title": "Compare the potion visuals against the same grid",
        "text": "The paired test captures put the potion assets in a repeatable scene. Keeping the setup consistent makes variations in the glass and liquid easier to compare between revisions.",
        "paragraphs": [
          "Keeping the display grid fixed makes a side-by-side comparison useful. The camera, spacing and scene remain comparable while the bottles and their contents change. That makes small differences in glass and liquid easier to judge than they would be across unrelated gameplay screenshots.",
          "The paired images show one piece of a repeatable visual review workflow. A viewer can follow the same positions across both frames and see what changed across the group. That is particularly helpful for assets that spend much of a session appearing at small scale."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/villager-news-potion-before.webp",
            "alt": "Before the revision, the same potion inventory is shown in a visual test screenshot.",
            "width": 1440,
            "height": 1000
          },
          {
            "url": "/project-media/studies/villager-news-potion-after.webp",
            "alt": "After the revision, the same potion inventory shows the changed icons.",
            "width": 1440,
            "height": 1000
          }
        ]
      },
      {
        "title": "Keep visual fixes local to the feature",
        "text": "Detached skin layers were corrected by preserving the parent pose and keeping inherited local transforms neutral. The fishing bobber moved to a dedicated model renderer while retaining Minecraft’s fishing-line submission. Other verification captures check visible details such as long subtitle lines.",
        "paragraphs": [
          "A detached skin layer is a different kind of problem from a mismatched model. It has to follow its parent’s pose as the character moves, and inheriting another transform can shift it unexpectedly. Neutral local transforms preserve the intended relationship with the parent.",
          "The fishing bobber illustrates a separate integration choice. Its model can use a dedicated renderer while Minecraft still draws the line through its usual path. Long subtitle captures put another Java-facing detail under review by making text wrapping easy to inspect in the actual game."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/villager-subtitle-wrap.webp",
            "alt": "In-game capture used to check the wrapping of casino subtitles.",
            "width": 640,
            "height": 480
          }
        ]
      }
    ],
    "result": "A Fabric port with model and animation conversion, contextual dialogue and Java-specific visual work. The EAKCraft tracker records the source build artifact for version 1.4.96 on 1 December 2026.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        }
      ]
    }
  },
  "eak-minigames": {
    "headline": "One shared lobby, a different world for every round",
    "intro": "EAK Minigames uses a persistent terminal as the starting point for several games that need very different spaces. Players arrive, vote and move into a round, then return to somewhere familiar. The terminal, the match worlds and each map’s markers have different jobs. Building them separately made it possible to work on how people find a game and how each game actually plays.",
    "focus": "Lobby design, map generation and play validation",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/studies/eak-minigames-terminal.webp",
      "alt": "Generated terminal from the lobby arrival point.",
      "width": 1440,
      "height": 900
    },
    "chapters": [
      {
        "title": "Make the vote visible from arrival",
        "text": "In the Plasmid terminal, players need to be able to see the vote while they are still arriving. The waiting area also has to support a group returning from a match and moving across the same route together.",
        "paragraphs": [
          "A voting station needs to be visible while leaving space for everyone else to move. The recessed bays let the controls sit just off the main route, where players can walk over to make a choice without filling the central passage. The terminal images show how that decision changes the layout of the architecture.",
          "The lobby round-trip GameTest checks both that routes stay walkable and that the controls remain usable. The persistent lobby and separately loaded match worlds give that test more meaning. The terminal is an interface players need to be able to return to after using it once."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-minigames-terminal.webp",
            "alt": "Generated terminal from the lobby arrival point.",
            "width": 1440,
            "height": 900
          },
          {
            "url": "/project-media/studies/eak-minigames-ticket-hall.webp",
            "alt": "Terminal ticket hall and voting area in an environment preview.",
            "width": 1440,
            "height": 900
          }
        ]
      },
      {
        "title": "Use map shape to change how a round plays",
        "text": "The built-in Duels arenas use distinct footprints and scenery. The pit marker stores each footprint so the match is clipped to the actual fighting area. Server map overrides take precedence over the built-in layouts.",
        "paragraphs": [
          "A duel in a tight pit should feel different from a duel in a broader arena. The built-in maps vary their footprints and scenery, so the boundaries need to follow the real fighting surface. Saving the pit footprint on a marker lets map geometry inform the rules the game applies to that round.",
          "Operator-owned maps can take precedence over the built-in choices. That gives a server a way to use its own arena while keeping the built-in layouts useful as defaults. The screenshots illustrate the actual spaces whose sizes and boundaries the game has to respect."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-minigames-duels.webp",
            "alt": "Overview of generated Duels arenas and their distinct footprints.",
            "width": 1260,
            "height": 540
          }
        ]
      },
      {
        "title": "Turn a course into a repeatable round",
        "text": "Party Show loads the stage first, then each course in a temporary level. Slime Climb adds spawn, checkpoint, finish and recovery markers to the imported course. Previews let the route and obstacles be inspected before running the map.",
        "paragraphs": [
          "Party Show places an introduction on a stage and loads each course into its own temporary level. The imported block geometry defines what players see. Markers give that geometry the information gameplay needs, such as where a player starts, what counts as a checkpoint and where the round finishes.",
          "Slime Climb is a clear example because the course also needs a recovery point. Previewing the imported path lets the development pass inspect obstacles and marker placement alongside the visual layout. A course can look right while still putting a checkpoint or recovery position in the wrong place."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-minigames-party-stage.webp",
            "alt": "The Party Show stage before players enter a round.",
            "width": 1440,
            "height": 900
          },
          {
            "url": "/project-media/studies/eak-minigames-party-courses.webp",
            "alt": "Overview of the Party Show course previews.",
            "width": 1260,
            "height": 810
          },
          {
            "url": "/project-media/studies/eak-minigames-slime-climb.webp",
            "alt": "Slime Climb course preview used in map iteration.",
            "width": 1280,
            "height": 800
          }
        ]
      },
      {
        "title": "Validate minigames as their own maps",
        "text": "BedWars and Smash use different spaces and feedback. BedWars test material shows purpose-built island layouts, with Clockwork Foundry using orange terracotta so the brass treatment stays consistent. The Smash item models were reviewed as a separate set before judging feel and readability with real clients.",
        "paragraphs": [
          "In BedWars the island composition is part of the match layout, and material choices such as orange terracotta help Clockwork Foundry read as a coherent place. The source previews show how the islands are arranged as well as how an individual build looks. Smash calls for a different kind of evidence, with item models that need to read in the hands of players during a fast exchange.",
          "Those separate review materials reflect the differences between games. A course needs a dependable route through its checkpoints. An arena needs the right fighting boundaries. An item needs to be intelligible at match speed. The shared terminal gives those projects one place to live while each keeps the checks its own play requires."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/minigames-bedwars-clockwork.webp",
            "alt": "Generated Clockwork Foundry map from the BedWars test material.",
            "width": 1500,
            "height": 598
          },
          {
            "url": "/project-media/studies/minigames-bedwars-coral.webp",
            "alt": "Generated Coral Reef map from the BedWars test material.",
            "width": 1500,
            "height": 590
          },
          {
            "url": "/project-media/studies/minigames-smash-models.webp",
            "alt": "Development sheet of the Smash minigame item models.",
            "width": 1046,
            "height": 1100
          }
        ]
      }
    ],
    "result": "A Fabric party hub with generated Duels layouts and a separate Party Show course pipeline. The EAKCraft tracker records that version 0.1.0 was installed on the EAKCraft1 client and server on 1 December 2026.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-origins",
          "title": "EAKCraft Origins"
        }
      ]
    }
  },
  "eak-origins": {
    "headline": "Make player height a visible choice",
    "intro": "EAKCraft Origins makes player size a choice someone can see before entering the world. The choice has practical consequences in a Minecraft base, where a doorway or passage might be easy for one player and require a change of route for another. The work couples those consequences to a picker that can explain four options and preserve a player’s saved choice through revisions.",
    "focus": "Character selection and world state",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/eak-origins-underground-base.webp",
      "alt": "Jos’s underground base, used as the current chooser background.",
      "width": 1600,
      "height": 856
    },
    "chapters": [
      {
        "title": "Put the comparison directly in the chooser",
        "text": "The final screen uses a live character preview in front of Jos’s underground base. It uses Minecraft’s standard typeface and shows four distinct sizes without scaling or wrapping the names. The gate artwork shows an earlier visual direction.",
        "paragraphs": [
          "The illustrated gate and the final chooser show different approaches to the same decision. The gate can establish the theme before a player clicks anything. The final in-game screen uses a character preview, Jos’s base and Minecraft’s standard typeface to make the options easier to read in context. Putting the sizes beside a body makes them meaningful before the player sees a numeric scale.",
          "Keeping names unwrapped and at a consistent size makes the four options easier to compare. The player can focus on the differences between character sizes, with the background providing a setting in which those sizes matter."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-origins-gate.webp",
            "alt": "Gate artwork from an earlier visual direction.",
            "width": 1536,
            "height": 1024
          },
          {
            "url": "/project-media/eak-origins-underground-base.webp",
            "alt": "Jos’s underground base, used as the current chooser background.",
            "width": 1600,
            "height": 856
          }
        ]
      },
      {
        "title": "Let the size alter the route",
        "text": "A tall player may need to crouch through the doorway. A shorter player can use tighter routes. The native scale attribute supplies the height change, and the world saves the selected size per player.",
        "paragraphs": [
          "The native scale attribute lets size carry through into the way the body occupies space. A door can require a tall player to crouch. A compact route can become useful to a character whose standing shape fits. Those are visible differences a player can encounter in the same world as their friends.",
          "This also makes location important when a choice is applied. A character can be standing somewhere suitable at their current height while there is too little space for their next one. Checking the future hitbox gives the server a way to handle that change at the point where it matters."
        ],
        "visuals": [],
        "steps": [
          "Choose one of four sizes",
          "See the player preview",
          "Apply and save the scale"
        ]
      },
      {
        "title": "Iterate the chooser without losing saved picks",
        "text": "The interface moved from colored columns to an illustrated gate and later to a restrained in-game screen using the native font. The old selection identifier remains an alias. When changing size, the server replaces only its own scale modifier and checks that the future standing hitbox fits.",
        "paragraphs": [
          "The presentation changed more than once, from colored columns to gate artwork to the final chooser. A player’s saved choice outlives that presentation. Preserving the old selection identifier as an alias lets earlier saved worlds still resolve it after the menu changes.",
          "The server replaces the modifier it owns when applying a size. That keeps repeated selection from stacking its own changes and leaves unrelated modifiers available. The final workflow therefore connects a visible comparison in the chooser to two practical checks in the world: whether an older choice still resolves and whether the new body has room to stand."
        ],
        "visuals": [],
        "steps": [
          "Keep the saved choice readable",
          "Check space at the new size",
          "Replace the existing scale modifier"
        ]
      }
    ],
    "result": "A Dutch-language Fabric chooser with a stored choice and an in-game command for later changes.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        }
      ]
    }
  },
  "eak-enchanting": {
    "headline": "Make enchantments something you build through play",
    "intro": "EAK Enchanting revisits the part of Minecraft where a player gets stronger equipment. In this version the first enchantment begins at level one and develops while the item is used. Books, the table, the grindstone and the anvil each have a continuing purpose in that progression, so there is a reason to consider what to do with an enchantment after it has landed on an item.",
    "focus": "Game progression and enchanting interactions",
    "tone": "rust",
    "hero": {
      "url": "/project-media/eak-enchanting-mod-icon.webp",
      "alt": "EAK Enchanting project icon.",
      "width": 512,
      "height": 512
    },
    "chapters": [
      {
        "title": "Start with a useful baseline",
        "text": "Enchantments start at level one and grow through use. The tier changes cover vanilla and modded enchantments, with anvil adjustments to fit the new progression.",
        "paragraphs": [
          "A level-one starting point gives the player a useful item and leaves its growth tied to play. The item’s history then matters when deciding whether to keep using it or move its enchantment elsewhere. That creates a longer relationship between the first visit to the table and the eventual equipment the player carries.",
          "The tier rules also have to make sense across the modpack. Vanilla and modded enchantments share this loop, and anvil adjustments are part of making the resulting items behave coherently when they meet the rest of the equipment system. The development diagram shows that cycle as a whole."
        ],
        "visuals": [],
        "steps": [
          "Enchant",
          "Use the item",
          "Build enchantment levels"
        ]
      },
      {
        "title": "Give the station a visible setup",
        "text": "Chiseled bookshelves and a lectern power the table, and the book is visibly consumed. The grindstone lets players extract enchantment books as part of the revised loop.",
        "paragraphs": [
          "The station uses objects a player can see in the room. Chiseled bookshelves and a lectern belong to the setup, and the book is visibly consumed. Those visual cues make the state of the enchanting setup easier to follow than a change that only appears in a number at the end of the interaction.",
          "The grindstone adds a useful return path. Extracting a book gives a player a way to preserve something from an item whose role is finished. That makes the enchanting area useful again after the first investment, and gives the recovered book a recognizable place in the equipment loop."
        ],
        "visuals": [
          {
            "url": "/project-media/eak-enchanting-mod-icon.webp",
            "alt": "EAK Enchanting project icon.",
            "width": 512,
            "height": 512
          }
        ]
      },
      {
        "title": "Tie progression to the rest of the item loop",
        "text": "The table, grindstone and anvil each have a separate role. The table creates a starting enchantment, play grows it, and the grindstone can return it to a book. Enchantment tiers organize both vanilla and modded entries.",
        "paragraphs": [
          "The path through the stations depends on what the player is trying to do. Starting an enchantment, growing one through use and recovering a book are separate actions with separate consequences. Keeping those roles clear helps the player reason about a decision such as whether to continue investing in an item or extract what it has already earned.",
          "It also gives development a way to check the system from beginning to end. A new enchantment should start at the expected level, the item has to represent growth during play, and the recovered book then needs to fit the next equipment decision. The anvil changes matter at that final stage as much as they do during an initial upgrade."
        ],
        "visuals": [],
        "steps": [
          "Start with a book and a station",
          "Grow the enchantment through play",
          "Extract or reuse it during the next upgrade"
        ]
      }
    ],
    "result": "An EAKCraft Fabric mod for enchantment progression, station feedback and item recovery.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "wheel-of-fortune",
          "title": "Wheel of Fortune"
        },
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        }
      ]
    }
  },
  "tiktok-obs-reactions": {
    "headline": "Turn live audience events into cues a streamer can test",
    "intro": "A streamer needs to know what an audience reaction will look and sound like before it appears in the broadcast. The TikTok reactions tool puts event setup and testing in a dashboard while giving OBS separate pages for the alerts and chat on screen. This leaves room to inspect the connection and adjust an effect even while using an existing OBS scene layout.",
    "focus": "Live events, alert configuration and OBS overlays",
    "tone": "rust",
    "hero": {
      "url": "/project-media/studies/tiktok-obs-reactions-dashboard.webp",
      "alt": "Local dashboard showing browser-source setup and connection controls.",
      "width": 1440,
      "height": 940
    },
    "chapters": [
      {
        "title": "Separate the control panel from the broadcast overlay",
        "text": "The dashboard is where the streamer connects and monitors events. A separate OBS browser source displays configured reactions on stream. That separation keeps setup controls away from the captured output.",
        "paragraphs": [
          "The dashboard and the alert overlay have different audiences. The streamer needs connection state, recent events and settings. The viewer needs only the alert or chat that belongs in the scene. Making the overlay its own browser-source page allows both views to share a workflow without showing the audience the controls.",
          "The dashboard screenshot shows setup state with the connection disconnected. That view is part of the production workflow because an operator has work to do before a live session begins. It also explains why the eventual OBS source is a stable separate destination the streamer can configure in advance."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/tiktok-obs-reactions-dashboard.webp",
            "alt": "Local dashboard showing browser-source setup and connection controls.",
            "width": 1440,
            "height": 940
          }
        ]
      },
      {
        "title": "Let a streamer test the settings before going live",
        "text": "Gifts, follows and other interactions can be configured independently. The project includes controls for duration, sound and uploaded media, plus a separate chat reader that uses browser voices.",
        "paragraphs": [
          "A follow and a gift can need different screen time, sound or artwork. Independent settings let each reaction fit its own role. A test event makes those choices visible and audible before a real audience interaction is needed. It gives the streamer a way to check a clip’s length and volume with the scene it will actually appear in.",
          "The chat reader adds another sort of timing. Browser voices and theme settings belong to a continuous chat surface, while an alert arrives as a discrete event. Giving each its own settings lets the streamer make decisions about how much space and attention each should take up in the same show."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/tiktok-obs-reactions-settings.webp",
            "alt": "The settings page with event types and alert test controls.",
            "width": 1440,
            "height": 940
          },
          {
            "url": "/project-media/studies/tiktok-obs-reactions-reader.webp",
            "alt": "Chat Reader screen with browser-source and theme settings.",
            "width": 1440,
            "height": 940
          }
        ],
        "steps": [
          "Configure the alert",
          "Preview a test event",
          "Display it in OBS"
        ]
      },
      {
        "title": "Use separate browser sources for separate jobs",
        "text": "The alert overlay responds to configured events while the Chat Reader manages how chat appears, with its own theme and browser-source settings. The dashboard can be opened locally without appearing on stream. The captured screens show disconnected setup state.",
        "paragraphs": [
          "A separate chat source can be placed where it makes sense in an OBS scene. The alert source can occupy a different region and come into view only when the configured event occurs. The two surfaces can be adjusted independently even though the same person sets both up.",
          "That separation makes troubleshooting more specific. The streamer can check whether an event reaches the dashboard, whether the test is shown by the alert source, and whether chat appears with the intended theme. Each step corresponds to a place that can be inspected without involving the audience."
        ],
        "visuals": []
      }
    ],
    "result": "A local Node.js dashboard and an OBS browser overlay for TikTok Live interactions."
  },
  "eak-stream-setup": {
    "headline": "Move a complete stream setup to another PC",
    "intro": "An OBS scene collection captures part of a production setup. EenAllesKanaal also relies on transitions, vertical output, dock arrangements, overlays and Streamer.bot actions. The installer project collects those pieces and gives another computer a practical way to adopt them. The work begins with the production workflow itself and continues through the choices and files that an installer has to handle.",
    "focus": "Broadcast design and Windows installation",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/studies/eak-stream-landscape.webp",
      "alt": "A frame from the landscape OBS stinger preview.",
      "width": 1280,
      "height": 720
    },
    "chapters": [
      {
        "title": "Build a setup around the live and editing workflows",
        "text": "The OBS collection combines landscape and vertical production, separate screen and camera recordings, and scene transitions. Dockie provides Live and Edit dock sets. The local project also supplies overlays, alerts, offline Dutch voice commands and Streamer.bot actions.",
        "paragraphs": [
          "Live production and editing create different needs at the desk. In a live scene the priority is access to the controls that matter while switching and monitoring a broadcast. Editing can use a separate dock arrangement and isolated screen and camera recordings. Dockie provides Live and Edit sets so the arrangement of the app can reflect the work being done.",
          "Landscape and vertical production also need graphics that match their frames. The two stinger captures show the mascot artwork in different canvases, and the playable transition demonstrates timing that a still image cannot show. These are parts of the production system that the installer needs to carry over along with the scenes."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-stream-vertical.webp",
            "alt": "A frame from the vertical stinger preview.",
            "width": 540,
            "height": 960
          }
        ],
        "steps": [
          "OBS scenes and profiles",
          "Live and Edit dock layouts",
          "Overlays, rewards and voice commands"
        ],
        "video": {
          "src": "/stream/eak-stinger-landscape.mp4",
          "poster": "/stream/eak-stinger-poster.webp",
          "caption": "The landscape stinger used as the OBS scene transition."
        }
      },
      {
        "title": "Resolve the choices that belong to the new PC",
        "text": "The WinForms wizard asks for a themed variant, optional tools, camera and audio devices, and stream and recording encoders. Output settings distinguish live bitrate from recording quality and keep landscape and vertical configuration separate. The PowerShell stage applies those choices to the imported setup.",
        "paragraphs": [
          "A scene collection may have been built around one camera and sound setup, while the destination PC uses something else. The wizard asks which devices are present, as well as which encoders to use for streaming and recording. Keeping those answers in the installation step lets the reusable material stay together while the new computer supplies settings that depend on its hardware.",
          "Output choices have different consequences. A stream bitrate affects what goes out live. A recording quality setting affects a local file the creator may edit later. The wizard preserves the difference, including separate landscape and vertical settings, before handing those choices to the PowerShell stage."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-stream-mascot.webp",
            "alt": "Mascot artwork included in the installer project.",
            "width": 442,
            "height": 445
          }
        ],
        "steps": [
          "Choose the variant",
          "Map camera and audio",
          "Select stream and recording encoders"
        ]
      },
      {
        "title": "Rebuild the package without carrying over sign-ins",
        "text": "The package builder collects the chosen OBS profile, scene collection, dock sets, plugins, and Streamer.bot files. It strips account fields from the exported configuration. The installer locates an existing OBS install and backs up files it replaces. New owners sign in after installation.",
        "paragraphs": [
          "The builder gathers assets from several places, including OBS, the dock setup and Streamer.bot. The collected files are a starting point for the package. Account fields are stripped during export so the destination can sign in under its own setup. This is one of the distinctions the builder has to understand about the files it is collecting.",
          "Installing onto another machine can also mean writing over an existing OBS configuration. The installer detects an existing installation and backs up the files it replaces. The package builder answers what travels with the production setup, while the wizard and its backup answer how that setup is applied to an individual machine."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/eak-stream-landscape.webp",
            "alt": "A frame from the landscape OBS stinger preview.",
            "width": 1280,
            "height": 720
          }
        ],
        "steps": [
          "Collect the production files",
          "Remove account-specific settings",
          "Back up and apply the new configuration"
        ]
      }
    ],
    "result": "A repeatable Windows setup with its own artwork, stingers and a single launch shortcut for the broadcast tools."
  },
  "wheel-of-fortune": {
    "headline": "Put a configurable prize wheel in a shared world",
    "intro": "Wheel of Fortune brings a prize wheel into a multiplayer Minecraft world as a placed object. It has to remember what is on it, show the same spin to everyone nearby and work for players who join through Bedrock. A single block therefore brings together configuration, multiplayer state, animation and two distinct rendering environments.",
    "focus": "Multiplayer synchronization and cross-edition rendering",
    "tone": "ochre",
    "hero": {
      "url": "/project-media/studies/wheel-of-fortune-wheel.webp",
      "alt": "Pixel-art front-face texture shipped with the wheel mod.",
      "width": 512,
      "height": 512
    },
    "chapters": [
      {
        "title": "Give every placed wheel its own configuration",
        "text": "A wheel can use a public Wheel of Names snapshot or an in-game list with up to 32 entries. In-game custom entries have colors and optional destination coordinates. Shared pictures are fetched asynchronously and appear on the Java wheel’s front face.",
        "paragraphs": [
          "A public Wheel of Names snapshot can bring an existing set of entries into the world. The in-game editor provides another path for wheels designed on the spot, including individual colors and optional destinations. Settings live with the placed wheel, which lets two wheels in the same build run different events.",
          "Shared pictures introduce timing to the rendering side. They are fetched separately from the configuration so the wheel can be represented while image work is in progress. The face artwork shows how the front of the block carries the visible content that bystanders will use to follow the spin."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/wheel-of-fortune-wheel.webp",
            "alt": "Pixel-art front-face texture shipped with the wheel mod.",
            "width": 512,
            "height": 512
          }
        ],
        "steps": [
          "Choose a public share or enter names in-game",
          "Store the settings on that wheel",
          "Render the entries on its front face"
        ]
      },
      {
        "title": "Keep the outcome on the server",
        "text": "The server chooses the weighted result. Players nearby see the same rotation, effects and winner. Custom entries can teleport the player who triggered that spin after the reveal, subject to world height and boundary checks.",
        "paragraphs": [
          "The spin is a shared event, so the server establishes the result and nearby clients render the reveal from that common decision. If everyone chose independently, an animation that looked consistent on one screen could disagree with the winner seen on another. Keeping the decision in one place also gives the optional effect a clear trigger.",
          "Some custom entries point to a destination. That action is tied to the player who started the spin and takes place after the reveal, once the chosen location is checked against the world’s height and boundaries. Separating the selection, animation and action gives each step a defined place in the experience."
        ],
        "visuals": [],
        "steps": [
          "Server chooses the winner",
          "Clients show the same reveal",
          "Apply the entry’s optional action"
        ]
      },
      {
        "title": "Use a distinct Bedrock rendering path",
        "text": "Geyser, Floodgate and Hydraulic let Bedrock players use the wheel through native forms and a generated resource-pack model. The static Bedrock model keeps the segment colors. Shared photos remain a Java renderer feature.",
        "paragraphs": [
          "Java can render shared photos on the front face. Bedrock players use a static resource-pack model with the segment colors and configure the wheel through their own native forms. That implementation keeps the recognizable shape and the interaction available through the Bedrock connection.",
          "The two paths also make the parity question concrete. Entry configuration and a shared outcome are part of playing the same game together. The way the face is drawn can vary between platforms. Geyser, Floodgate and Hydraulic connect the Bedrock representation to the same server-side wheel."
        ],
        "visuals": []
      }
    ],
    "result": "A multiplayer Fabric mod with Minecraft 26.2 and 26.3 builds and optional Bedrock support.",
    "related": {
      "title": "More from the EAKCraft SMP modpack",
      "projects": [
        {
          "slug": "eakcraft-bosses",
          "title": "EAKCraft Bosses"
        },
        {
          "slug": "the-wall",
          "title": "The Wall"
        },
        {
          "slug": "eak-minigames",
          "title": "EAK Minigames"
        },
        {
          "slug": "eak-origins",
          "title": "EAKCraft Origins"
        }
      ]
    }
  },
  "zephikyu-pngcalls": {
    "headline": "Give each guest a place on stream without carrying their mic audio",
    "intro": "Zephikyu PNGCalls gives a stream its own visual representation of a call. Participants can appear as an image that changes when they speak, or use a webcam tile. The host can arrange those tiles in a scene, and OBS can watch that arrangement from a separate link. The project spans the setup guests see, the layout the audience sees, and the data that needs to survive when the service is updated.",
    "focus": "Private rooms, avatar state and deployment",
    "tone": "rust",
    "hero": {
      "url": "/project-media/studies/pngcalls-share.webp",
      "alt": "The PNGCalls share artwork from the repository.",
      "width": 1500,
      "height": 785
    },
    "chapters": [
      {
        "title": "Separate the invitation from the broadcast view",
        "text": "The host creates a room and receives a guest link and a separate read-only OBS link. Guests choose idle and speaking images or a webcam tile. For PNG mode the browser measures microphone volume locally and sends speaking state with the participant identifier.",
        "paragraphs": [
          "The guest link is the place to set up a participant. The OBS link is a viewing surface for the broadcast. Separating the two gives a host something predictable to add to a scene while participants continue changing or joining through their own interface.",
          "For PNG mode, the browser checks microphone volume locally and shares a speaking state associated with the participant. That state is enough to choose between idle and speaking artwork without transporting the guest’s microphone recording for that feature. A webcam tile is another available way to present a participant when the scene calls for it."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/pngcalls-share.webp",
            "alt": "The PNGCalls share artwork from the repository.",
            "width": 1500,
            "height": 785
          }
        ],
        "steps": [
          "Host creates a room",
          "Guest configures the avatar",
          "OBS displays the room"
        ]
      },
      {
        "title": "Store a layout that survives a scene change",
        "text": "The preview supports automatic layouts and manual placement. Position and size are saved as percentages, so the same arrangement can be reused at another canvas size. Named layouts recover matching participants by stable ID first.",
        "paragraphs": [
          "An automatic layout gives the host something usable at the start of a room. Manual placement lets the host make choices about who sits where once there is a specific stream composition. Saving percentages keeps those choices tied to proportions on the canvas, which is more useful across scene sizes than positions saved in pixels.",
          "Named layouts also need to restore the arrangement to the people it was intended for. Matching by stable participant ID first makes a saved slot more dependable than assuming the same sequence of joins every time a room is opened."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/pngcalls-activity.webp",
            "alt": "Artwork for the optional Discord Activity entry point.",
            "width": 1024,
            "height": 576
          }
        ]
      },
      {
        "title": "Migrate rooms and make updates recoverable",
        "text": "The Express application uses Prisma and SQLite. An empty database can import rooms from its previous JSON state. The Proxmox updater stages the new version, checks its startup, and restores the previous version if it fails.",
        "paragraphs": [
          "Moving room storage to SQLite introduced a handover from the existing JSON store. The import is available on an empty database, which gives old rooms a route into the new application and avoids importing them again in an already populated database.",
          "The update script addresses continuity at another level. A new copy is staged and checked for startup. The previous version is available to restore if the check fails. Both choices are part of keeping room and layout work usable after a change to the software that hosts it."
        ],
        "visuals": []
      }
    ],
    "result": "A browser-source workflow with a host dashboard, guest join flow, persistent layouts, and Docker or native LXC deployment."
  },
  "lazyaf": {
    "headline": "Make repeatable input automation easy to configure and stop",
    "intro": "LazyAF is a small Windows utility for repeating a mouse or keyboard action. The workflow begins with configuring a run, moves into another app where that input is needed, and ends with a stop or a completed repeat count. Treating that whole sequence as the product puts as much emphasis on understandable controls and a reachable stop as on sending the input itself.",
    "focus": "Desktop controls, timing and release packaging",
    "tone": "cyan",
    "chapters": [
      {
        "title": "Put Mouse and Keyboard on the same timing model",
        "text": "The dashboard separates mode-specific inputs from the shared interval and repeat settings. The mouse can use a selected point or the current cursor. Keyboard mode can capture a key directly. Both modes use the same start and stop controls.",
        "paragraphs": [
          "Mouse mode has to distinguish between clicking at a fixed point and using the current position. Keyboard mode needs a way to pick up the key the user wants directly. Both modes still share questions about the timing and number of repeats, which is why the dashboard keeps those settings in the same place.",
          "The run controls also retain their meaning when the input type changes. Someone can configure a different action while still knowing where to start, what to watch and how to end the run. The workflow diagram shows that small set of common decisions."
        ],
        "visuals": [],
        "steps": [
          "Choose the input mode",
          "Set interval and repeat count",
          "Start and monitor the run"
        ]
      },
      {
        "title": "Keep the stop controls reachable",
        "text": "Input playback runs in a worker while the interface exposes state and a count. A system-wide hotkey and the mouse-corner failsafe give the user a stop path when another app is in front. Settings can be saved and loaded between runs.",
        "paragraphs": [
          "Playback usually matters in another application, which may have focus once the automation starts. A system-wide hotkey and the mouse-corner failsafe give the user ways to stop from that context. The interface remains available as a place to see the current count and state.",
          "Playback runs in a worker so the UI can stay available while an action repeats. Settings can be saved between runs, allowing a repeated setup to start with known values. The user can see and adjust those values before choosing to start again."
        ],
        "visuals": []
      },
      {
        "title": "Package a portable Windows release",
        "text": "The build script packages the Python desktop application as an executable. A tag-triggered GitHub Actions workflow builds and attaches the Windows artifact to the release.",
        "paragraphs": [
          "The build script turns the Python desktop application into a Windows executable. That makes the release usable on a machine without asking its owner to assemble the source runtime as part of setup. The project’s release workflow also builds that artifact in response to a version tag.",
          "Automating the artifact ties the download to a specific release. The source remains available for reviewing input behavior and stop controls. The executable is the practical form of the same workflow for someone who wants to run it on Windows."
        ],
        "visuals": []
      }
    ],
    "result": "A desktop utility with two automation modes, shared timing controls and a portable Windows artifact."
  },
  "anime-quotes-manager": {
    "headline": "Turn text in reference images into a reviewable quote collection",
    "intro": "A reference image can contain a quote worth keeping, but the path from an image search to a useful archive involves several decisions. The Anime Quotes Manager splits that work into downloading reference images, recognizing text and reviewing what was extracted. Its central design choice is to preserve where the text came from all the way through that process.",
    "focus": "Image intake, OCR and local review",
    "tone": "rust",
    "hero": {
      "url": "/project-media/studies/anime-extractor.webp",
      "alt": "The repository screenshot of the OCR extraction and quote review interface.",
      "width": 895,
      "height": 627
    },
    "chapters": [
      {
        "title": "Keep image search separate from quote extraction",
        "text": "The image fetcher accepts a search term and a result count, stores downloads on disk, and shows the imported files. The OCR tool can then be run separately over the folder, so a saved batch can be inspected before extraction.",
        "paragraphs": [
          "The fetcher groups downloaded files on disk and makes the imported material available for inspection. Someone can review the batch before investing time in extraction, rerun OCR on those files, or begin with an existing folder. The images remain available even after the initial search is over.",
          "That separation is useful because a search can return images that match its theme without containing legible or suitable text. The fetch screen and the extraction screen show the different decisions an operator makes at each point. The first is about gathering material. The second is about what can be recovered from it."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/anime-fetcher.webp",
            "alt": "The repository screenshot of the separate image fetcher.",
            "width": 889,
            "height": 622
          }
        ]
      },
      {
        "title": "Keep a link between the extracted quote and its image",
        "text": "The extractor runs PaddleOCR, cleans the text, and stores each result with its filename in SQLite. The table keeps the source visible when reviewing entries. JSON export makes the reviewed collection usable from another tool.",
        "paragraphs": [
          "PaddleOCR produces text from an image, then the cleanup step prepares it for storage. The database keeps the source filename alongside the recognized text. When a line seems incomplete or a character looks wrong, that reference gives a reviewer somewhere to look before deciding how to use it.",
          "The table makes the pairing visible during review. JSON is the handoff for using the collection elsewhere after that review. The stored text can travel into another tool, while the filename preserves where someone can look for the context and typography in the original image."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/anime-extractor.webp",
            "alt": "The repository screenshot of the OCR extraction and quote review interface.",
            "width": 895,
            "height": 627
          }
        ],
        "steps": [
          "Recognize text",
          "Store the quote and filename",
          "Review and export"
        ]
      },
      {
        "title": "Keep the full export available after review",
        "text": "The extractor builds one text string per image from the lines returned by PaddleOCR. The cleanup step normalizes spaces and punctuation before the text is saved.",
        "paragraphs": [
          "For long results, the table initially shows a preview capped at 100 characters. The database keeps the full quote, and the export reads the saved value. That difference makes the two views serve different jobs: the table helps scan a batch, and the file preserves the full result with its origin.",
          "The export writes a filename and quote for each stored row. A downstream tool can read those fields directly, while a human can still retrace the result to the original reference image. The source also exposes a clear operation on the database for starting a fresh collection after an export."
        ],
        "visuals": []
      }
    ],
    "result": "Two desktop tools sharing a folder-based workflow, with a durable local quote database and JSON export."
  }
}
