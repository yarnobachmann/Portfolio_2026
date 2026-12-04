// Orbital Railgun / EAK-Fix case study. Excerpts copied from the mod's source.
import type { CMSProject } from './cms/projects'

export const orbitalProject: CMSProject = {
  "id": "local-orbital-railgun",
  "slug": "orbital-railgun",
  "title": "EAK-Fix: Orbital Railgun",
  "desc": "A Minecraft 26.3 mod that extends the Orbital Railgun with new strike visuals, admin tools and server protection.",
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
      "label": "NeoForge"
    },
    {
      "label": "Shaders"
    }
  ],
  "image": {
    "url": "/project-media/studies/orbital-strike.webp",
    "alt": "The orbital strike forming a ring of pillars around the target",
    "width": 854,
    "height": 413
  },
  "screens": [
    {
      "url": "/project-media/studies/orbital-vortex.webp",
      "alt": "Red vortex opening in the sky while the railgun is held",
      "width": 854,
      "height": 480
    },
    {
      "url": "/project-media/studies/orbital-station.webp",
      "alt": "The superlaser cinematic with a block-built space station",
      "width": 854,
      "height": 480
    }
  ],
  "featured": false,
  "accent": false,
  "thumbnail": {
    "url": "/project-media/studies/orbital-strike.webp",
    "alt": "The orbital strike forming a ring of pillars around the target",
    "width": 854,
    "height": 413
  },
  "study": {
    "headline": "A half-minute orbital strike, and the server tools that grew around it",
    "intro": "EAK-Fix is a Minecraft 26.3 mod for the EAK server. It builds on Orbital Railgun by Mishkis and the enhanced fork by KingIronMan2011, and is listed as MIT licensed. This page describes the mod as a whole, so the base weapon comes from that earlier work.",
    "focus": "Minecraft mod development",
    "tone": "rust",
    "hero": {
      "url": "/project-media/studies/orbital-strike.webp",
      "alt": "The orbital strike forming a ring of pillars around the target",
      "width": 854,
      "height": 413
    },
    "chapters": [
      {
        "title": "Aim, fire, wait",
        "text": "The railgun marks a target, then a timed sequence builds up until the column is cleared.",
        "paragraphs": [
          "The strike runs on a fixed server tick timeline: the pull toward the centre starts at tick 400, the impact lands at tick 760 and the effects fade out until tick 1060.",
          "The targeted area is a vertical column with a radius of 24 blocks. Camera shake grows quickly after impact and weakens with distance."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/orbital-aim.webp",
            "alt": "Green targeting overlay with the aimed coordinates",
            "width": 854,
            "height": 480
          },
          {
            "url": "/project-media/studies/orbital-vortex.webp",
            "alt": "Red vortex opening in the sky while the railgun is held",
            "width": 854,
            "height": 480
          }
        ],
        "steps": [
          "Aim",
          "Build up",
          "Pull",
          "Impact",
          "Fade"
        ]
      },
      {
        "title": "Spectacle around the strike",
        "text": "Sky effects, beams, dancers and a cinematic sit on top of the original weapon.",
        "paragraphs": [
          "When several strikes run at once, the post-processing pass renders only the strongest one, while every strike still draws its own world geometry.",
          "The shared gameplay and rendering code lives in one common module with small adapters for Fabric, Quilt and NeoForge."
        ],
        "visuals": [
          {
            "url": "/project-media/studies/orbital-dancers.webp",
            "alt": "Figures dancing around the strike before impact",
            "width": 854,
            "height": 413
          },
          {
            "url": "/project-media/studies/orbital-station.webp",
            "alt": "The superlaser cinematic with a block-built space station",
            "width": 854,
            "height": 480
          }
        ]
      },
      {
        "title": "Admin tools and pranks",
        "text": "An operator panel behind /eak holds moderation tools and server pranks.",
        "paragraphs": [
          "Tools include inventory inspection, stealth, a player grabber, locked containers and a combat tag against logging out mid fight, with its messages in Dutch.",
          "Many pranks are drawn only on the target's own client, so no real mobs, damage or world changes are created. Panel actions are checked again on the server."
        ],
        "visuals": []
      },
      {
        "title": "Checked in a real game",
        "text": "Changes are verified with unit tests, an in-game smoke harness and screenshots.",
        "paragraphs": [
          "The validation notes record what was run and what was not. NeoForge and Quilt builds of several newer features were compiled and packaged but not played, and Forge is disabled until a 26.3 release exists.",
          "Server performance limits, such as mob density and an idle timer, ship with documented defaults. No benchmark improvement is claimed."
        ],
        "visuals": [],
        "video": {
          "src": "/project-media/studies/orbital-void.mp4",
          "poster": "/project-media/studies/orbital-void-poster.webp",
          "caption": "The void effect pulling a player's inventory away, recorded in game"
        }
      }
    ],
    "result": "A shared multiloader code base, version 2.7.1 for Minecraft 26.3. Original weapon by Mishkis, enhanced fork by KingIronMan2011, EAK-Fix version for the EAK server."
  },
  "examples": [
    {
      "title": "Fading out without a jump",
      "language": "Java",
      "source": "common/src/main/java/io/github/kingironman2011/orbital_railgun_enhanced/StrikeMath.java",
      "explanation": "A smoothstep over the last five seconds, so the effect reaches zero with zero slope.",
      "code": "/** Fade over the final five seconds; arrive at zero with zero slope. */\npublic static float effectStrength(float age) {\n  float t = Math.clamp((age - (END_TICK - 100)) / 100f, 0, 1);\n  return 1 - t * t * (3 - 2 * t);\n}"
    },
    {
      "title": "An idle timer that warns only once",
      "language": "Java",
      "source": "common/src/main/java/io/github/kingironman2011/orbital_railgun_enhanced/AfkTimer.java",
      "explanation": "One session deadline with five and one minute warnings. Times come from a monotonic clock.",
      "code": "public Event poll(long now, int timeoutMinutes) {\n  if (timeoutMinutes != lastTimeoutMinutes) {\n    lastTimeoutMinutes = timeoutMinutes;\n    warnedFive = false;\n    warnedOne = false;\n  }\n  long elapsed = Math.max(0, now - lastActivity);\n  long timeout = TimeUnit.MINUTES.toNanos(timeoutMinutes);\n  if (elapsed >= timeout) return Event.EXPIRED;\n  if (timeoutMinutes > 1 && elapsed >= timeout - TimeUnit.MINUTES.toNanos(1)) {\n    warnedFive = true;\n    if (!warnedOne) {\n      warnedOne = true;\n      return Event.ONE_MINUTE;\n    }\n  } else if (timeoutMinutes > 5 && elapsed >= timeout - TimeUnit.MINUTES.toNanos(5) && !warnedFive) {\n    warnedFive = true;\n    return Event.FIVE_MINUTES;\n  }\n  return Event.NONE;\n}"
    }
  ]
}
