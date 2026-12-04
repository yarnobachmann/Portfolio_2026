// Excerpts copied from each project's own source files.
import type { ProjectExample } from './cms/projects'

export const projectExamples: Record<string, ProjectExample[] | undefined> = {
  "kathara-nova": [
    {
      "title": "Throttling the contact form",
      "language": "TypeScript",
      "source": "app/(frontend)/contact/submit/route.ts",
      "explanation": "A public form on a small practice site needs protection that does not get in a visitor's way. Each sender gets a key from the forwarding headers, a counter with a reset time decides whether the next submission is accepted, and expired entries are swept out at most once per window.",
      "note": "The counter lives in memory, which suits a single server instance. Several instances would need a shared store.",
      "code": "const getClientKey = (request: Request) =>\n  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||\n  request.headers.get('x-real-ip') ||\n  'unknown'\n\nconst isRateLimited = (key: string, max = rateLimitMax) => {\n  const now = Date.now()\n  cleanupRateLimits(now)\n\n  const current = rateLimits.get(key)\n\n  if (!current || current.resetAt <= now) {\n    rateLimits.set(key, { count: 1, resetAt: now + rateLimitWindowMs })\n    return false\n  }\n\n  current.count += 1\n  return current.count > max\n}\n\nconst cleanupRateLimits = (now: number) => {\n  if (now - lastRateLimitCleanup < rateLimitWindowMs) return\n  lastRateLimitCleanup = now\n\n  rateLimits.forEach((current, key) => {\n    if (current.resetAt <= now) rateLimits.delete(key)\n  })\n}"
    }
  ],
  "pocketcam": [
    {
      "title": "Dropping frames before they cost anything",
      "language": "Swift",
      "source": "ios/PocketCam/.../CameraService.swift",
      "explanation": "This is the start of the capture callback. If the previous frame is still on its way out, the new one is released before any encoding happens. In the high rate H.264 mode a minimum interval also spaces the output.",
      "note": "The lock is released on every exit path, including both early returns.",
      "code": "func captureOutput(_ output: AVCaptureOutput, didOutput sampleBuffer: CMSampleBuffer, from connection: AVCaptureConnection) {\n    guard let pixelBuffer = CMSampleBufferGetImageBuffer(sampleBuffer) else { return }\n    let captureTimeNs = captureTimestampNs(for: sampleBuffer)\n    let cameraCallbackTimeNs = DispatchTime.now().uptimeNanoseconds\n    qualityLock.lock(); let codec = selectedCodec; qualityLock.unlock()\n    frameSendLock.lock()\n    guard !isSendingFrame else {\n        frameSendLock.unlock()\n        return\n    }\n    if codec == \"h264\", highRateCaptureEnabled {\n        let minimumOutputIntervalNs: UInt64 = 15_600_000\n        if lastHighRateFrameTimestampNs > 0,\n           captureTimeNs >= lastHighRateFrameTimestampNs,\n           captureTimeNs - lastHighRateFrameTimestampNs < minimumOutputIntervalNs {\n            frameSendLock.unlock()\n            return\n        }\n        lastHighRateFrameTimestampNs = captureTimeNs\n    }\n    isSendingFrame = true"
    }
  ],
  "dead-broke": [
    {
      "title": "The ghost reads who you are with",
      "language": "GDScript",
      "source": "scripts/ghost/haunt_director.gd",
      "explanation": "Starting a hunt records how the target was chosen. Being alone, or being the most frightened player, each register as a behaviour the investigating team can use to identify what they are dealing with.",
      "note": "Isolation is a tuning value, so the distance can change without touching the hunt logic.",
      "code": "func is_isolated(a: PlayerController, living: Array) -> bool:\n    for other: PlayerController in living:\n        if other != a and other.global_position.distance_to(a.global_position) < tuning.isolation_distance:\n            return false\n    return true\n\n\n# --- Hunts ---------------------------------------------------------------------------\n\nfunc start_hunt(a: PlayerController) -> void:\n    target = a\n    _armed = false\n    _last_known = a.global_position\n    _lost_time = 0.0\n    hunts_started.append(now)\n    var living := _avatars().filter(func(x: PlayerController) -> bool: return x.in_play())\n    if is_isolated(a, living):\n        _note_behaviour(\"hunted_isolated_target\")\n    # The Mourner's tell: it goes for whoever is the most frightened.\n    var lowest := true\n    for x: PlayerController in living:\n        if x != a and x.vitals.sanity < a.vitals.sanity:\n            lowest = false\n    if lowest and a.vitals.sanity < 60.0:\n        _note_behaviour(\"hunted_despairing_target\")\n    _set_state(GState.HUNT)\n    hunt_started.emit(a)"
    }
  ],
  "eakcraft-bosses": [
    {
      "title": "Refusing a portal without a loop",
      "language": "Java",
      "source": "arena/ArenaSessionManager.java",
      "explanation": "A player who may not enter an arena would otherwise stay inside the portal and be refused again every tick. The method works out which side they came from and pushes them back out of the portal plane.",
      "note": "Two fallbacks cover a player standing exactly in the middle: another reference point, then their look direction.",
      "code": "/**\n * Refuses a portal and pushes the player straight out of its plane (to the side they came from, or toward\n * {@code fallbackSide} when they stand right in it) so the refusal is not repeated every tick.\n */\nprivate static void refusePortal(ServerPlayer player, BlockPos portalBlock, Direction.Axis axis, Vec3 fallbackSide, String messageKey) {\n    player.sendSystemMessage(Component.translatable(messageKey), true);\n    Vec3 centre = Vec3.atCenterOf(portalBlock);\n    Vec3 normal = axis == Direction.Axis.X ? new Vec3(0, 0, 1) : new Vec3(1, 0, 0);\n    double side = player.position().subtract(centre).dot(normal);\n    if (Math.abs(side) < .1 && fallbackSide != null) side = fallbackSide.subtract(centre).dot(normal);\n    if (Math.abs(side) < 1e-3) side = -player.getLookAngle().dot(normal);\n    player.setDeltaMovement(normal.scale(Math.signum(side) * .7).add(0, .2, 0));\n    player.connection.send(new net.minecraft.network.protocol.game.ClientboundSetEntityMotionPacket(player));\n}"
    }
  ],
  "the-wall": [
    {
      "title": "Growing the boundary safely",
      "language": "Java",
      "source": "thewall/WallWorld.java",
      "explanation": "The wall is built per chunk, so a requested radius is first validated and then rounded up to a multiple of 16 blocks. Every later step of an expansion can then assume the boundary lines up with chunk edges.",
      "note": "Expansion also refuses to start while a build or an earlier expansion is still running.",
      "code": "public static int alignRadius(int radius) {\n    if(radius<64 || radius>1000000)throw new IllegalArgumentException(\"Radius must be 64 to 1000000 blocks\");\n    return (radius+15)/16*16;\n}"
    }
  ],
  "notula": [
    {
      "title": "Merging two recordings into one timeline",
      "language": "Python",
      "source": "meeting_assistant/transcription.py",
      "explanation": "Microphone and system audio are transcribed separately, so the same sentence can show up twice. Segments are sorted by time, and identical text from a different source within a small window is folded into one entry that remembers both sources.",
      "note": "Only exact text matches after whitespace and case normalisation are merged, which errs on the side of keeping words.",
      "code": "def merge_timeline(segments: Sequence[TranscriptSegment]) -> list[TranscriptSegment]:\n    ordered = sorted((s for s in segments if s.text.strip()), key=lambda s: (s.start, s.end))\n    result: list[TranscriptSegment] = []\n    for segment in ordered:\n        text = re.sub(r\"\\s+\", \" \", segment.text).strip().casefold()\n        duplicate_index = next((i for i, old in enumerate(result)\n                               if old.source != segment.source\n                               and abs(old.start - segment.start) <= 1.5\n                               and abs(old.end - segment.end) <= 2.0\n                               and re.sub(r\"\\s+\", \" \", old.text).strip().casefold() == text), None)\n        if duplicate_index is not None:\n            old = result[duplicate_index]\n            old.source = \"+\".join(dict.fromkeys((old.source + \"+\" + segment.source).split(\"+\")))\n            if old.speaker is None:\n                old.speaker = segment.speaker\n            continue\n        result.append(segment)\n    return result"
    }
  ],
  "eak-ai-highlight-creator": [
    {
      "title": "Penalising repetitive transcripts",
      "language": "Rust",
      "source": "src-tauri/src/analysis.rs",
      "explanation": "Speech recognition sometimes produces the same word over and over, and that should not rank as an exciting moment. When one word makes up more than 45 percent of a segment, the score is reduced, with a much smaller reduction when laughter was detected.",
      "note": "Laughter is allowed to be repetitive, which is why it softens the penalty.",
      "code": "fn transcript_repetition_penalty(normalized: &str, laughter_score: f64) -> f64 {\n    let words = normalized.split_whitespace().collect::<Vec<_>>();\n    if words.len() < 6 {\n        return 0.0;\n    }\n    let mut counts = HashMap::<&str, usize>::new();\n    for word in &words {\n        *counts.entry(word).or_default() += 1;\n    }\n    let repetition_ratio = counts.values().copied().max().unwrap_or(0) as f64 / words.len() as f64;\n    if repetition_ratio <= 0.45 {\n        0.0\n    } else {\n        let penalty = 45.0 + ((repetition_ratio - 0.45) / 0.55).clamp(0.0, 1.0) * 35.0;\n        if laughter_score >= 70.0 {\n            penalty * 0.35\n        } else {\n            penalty\n        }\n    }\n}"
    },
    {
      "title": "Cutting a clip around a scare",
      "language": "Rust",
      "source": "src-tauri/src/analysis.rs",
      "explanation": "The loudest sentence is rarely where the moment begins. The function looks back up to 22 seconds for an earlier reaction, adds four seconds of padding and keeps the clip within 36 seconds.",
      "note": "When the window is too long it trims from the start, so the payoff stays in.",
      "code": "fn fear_reaction_window(\n    segments: &[TranscriptSegment],\n    fear_segment: &TranscriptSegment,\n    game: &str,\n    duration_seconds: f64,\n) -> (i64, i64) {\n    const CONTEXT_LOOKBACK_MS: i64 = 22_000;\n    const MAX_CLIP_MS: i64 = 36_000;\n    const PADDING_MS: i64 = 4_000;\n\n    let preceding_reaction_start = segments\n        .iter()\n        .filter(|segment| {\n            segment.id != fear_segment.id\n                && segment.start_ms <= fear_segment.start_ms\n                && fear_segment.start_ms - segment.start_ms <= CONTEXT_LOOKBACK_MS\n        })\n        .filter(|segment| {\n            let normalized = normalize_text(&segment.text);\n            let (category, hits) = classify_highlight(&segment.text.to_lowercase(), Some(game));\n            (category == \"shock\" && hits > 0) || explicit_fear_callout(&normalized)\n        })\n        .map(|segment| segment.start_ms)\n        .min();\n\n    let reaction_start = preceding_reaction_start.unwrap_or(fear_segment.start_ms);\n    let clip_start = (reaction_start - PADDING_MS).max(0);\n    let clip_end =\n        (fear_segment.end_ms + PADDING_MS).min((duration_seconds.max(0.0) * 1000.0) as i64);\n    let clip_start = if clip_end - clip_start > MAX_CLIP_MS {\n        clip_end - MAX_CLIP_MS\n    } else {\n        clip_start\n    };\n    (clip_start, clip_end)\n}"
    }
  ],
  "minecraft-ai-companion": [
    {
      "title": "Never trusting the model output",
      "language": "Java",
      "source": "llm/LmStudioClient.java",
      "explanation": "A local model can wrap its answer in a code fence, add text around the JSON or invent an action. The parser extracts the object, accepts only actions from an allow list, caps the count at 64 and falls back to plain chat when anything is wrong.",
      "note": "The game only ever receives a validated record, never the raw model text as a command.",
      "code": "private static Reply parseReply(String raw) {\n    String json = raw.trim();\n    if (json.startsWith(\"```\")) {\n        int firstNewline = json.indexOf('\\n');\n        int lastFence = json.lastIndexOf(\"```\");\n        if (firstNewline >= 0 && lastFence > firstNewline) json = json.substring(firstNewline + 1, lastFence).trim();\n    }\n    int objectStart = json.indexOf('{');\n    int objectEnd = json.lastIndexOf('}');\n    if (objectStart >= 0 && objectEnd > objectStart) {\n        json = json.substring(objectStart, objectEnd + 1);\n    }\n    try {\n        JsonObject object = JsonParser.parseString(json).getAsJsonObject();\n        String reply = cleanReply(hasValue(object, \"reply\") ? object.get(\"reply\").getAsString() : raw);\n        String action = hasValue(object, \"action\") ? object.get(\"action\").getAsString().toLowerCase() : \"none\";\n        if (!ALLOWED_ACTIONS.contains(action)) action = \"none\";\n        String target = hasValue(object, \"target\") ? cleanTarget(object.get(\"target\").getAsString()) : \"\";\n        int count = hasValue(object, \"count\") ? object.get(\"count\").getAsInt() : 0;\n        count = action.equals(\"none\") ? 0 : Math.max(0, Math.min(64, count));\n        if (action.equals(\"none\")) target = \"\";\n        return new Reply(reply, action, target, count);\n    } catch (RuntimeException ignored) {\n        return new Reply(cleanReply(raw), \"none\", \"\", 0);\n    }\n}"
    }
  ],
  "villager-news": [
    {
      "title": "Deciding which line may interrupt",
      "language": "Java",
      "source": "dialogue/ContextualDialogueController.java",
      "explanation": "A villager that is on fire or stuck should not carry on with small talk. While a condition is active only the matching reaction may play, with exceptions for baby villagers and for cast members who have their own hurt and attack lines.",
      "note": "The short ids are the dialogue group names used by the sound assets.",
      "code": "private static boolean canSpeakDuringCondition(Villager villager, String dialogue) {\n    PendingConditionRelief relief = PENDING_CONDITION_RELIEF.get(villager.getUUID());\n    List<String> active = activeConditionDialogues(villager);\n    if (active.isEmpty()) return relief == null || relief.dialogueId.equals(dialogue);\n    if (active.contains(dialogue)) return true;\n    if (villager.isBaby()) return dialogue.equals(\"ahcvzd\") || dialogue.equals(\"ecslqo\");\n    CastProfile profile = cast(villager);\n    return profile != CastProfile.VILLAGER && (dialogue.equals(profile.hurt) || dialogue.equals(profile.attack));\n}"
    }
  ],
  "eak-minigames": [
    {
      "title": "Building a fair ballot",
      "language": "Java",
      "source": "core/VoteTally.java",
      "explanation": "Between rounds the party votes. Again only appears when the last game still fits the player count, Next is always offered, and up to six other eligible games are shuffled in.",
      "note": "The random source is a parameter, so tests can reproduce a ballot exactly.",
      "code": "public static List<VoteOption> ballot(List<MinigameInfo> eligible, String lastGameId, Random rng) {\n    List<VoteOption> ballot = new ArrayList<>();\n    if (lastGameId != null && eligible.stream().anyMatch(g -> g.id().equals(lastGameId))) {\n        ballot.add(new VoteOption.Again());\n    }\n    ballot.add(new VoteOption.Next());\n    List<MinigameInfo> others = new ArrayList<>(eligible);\n    others.removeIf(g -> g.id().equals(lastGameId));\n    Collections.shuffle(others, rng);\n    for (int i = 0; i < Math.min(MAX_PICKS, others.size()); i++) {\n        ballot.add(new VoteOption.PickGame(others.get(i).id()));\n    }\n    return ballot;\n}"
    },
    {
      "title": "Settling a wish list",
      "language": "Java",
      "source": "core/VoteTally.java",
      "explanation": "Players can wish for a game. Only wishes for games that can run right now are counted, and a tie is broken at random.",
      "note": "Returning an empty value makes the caller handle the case where nobody wished for anything playable.",
      "code": "public static Optional<String> wishWinner(Map<UUID, String> wishes, Collection<UUID> voters,\n        Collection<String> fitting, Random rng) {\n    Map<String, Integer> counts = wishCounts(wishes, voters);\n    counts.keySet().retainAll(new HashSet<>(fitting));\n    if (counts.isEmpty()) {\n        return Optional.empty();\n    }\n    int max = Collections.max(counts.values());\n    List<String> tied = new ArrayList<>();\n    for (String game : fitting) {\n        if (counts.getOrDefault(game, 0) == max && !tied.contains(game)) {\n            tied.add(game);\n        }\n    }\n    return Optional.of(tied.get(rng.nextInt(tied.size())));\n}"
    }
  ],
  "eak-origins": [
    {
      "title": "Four heights, one enum",
      "language": "Java",
      "source": "origins/Origin.java",
      "explanation": "Each character is a row of data: its identifier, Dutch copy, the player scale and the standing and crouching heights shown in the chooser.",
      "note": "Keeping the text next to the scale prevents the screen and the game from drifting apart.",
      "code": "public enum Origin {\n    DOORPOST(\"deurpost\", \"De Deurpost\", \"Groot van stuk. Klein probleem met deuren.\", \"Je moet bukken voor een normale deuropening.\", 1.2, \"2,16\", \"1,80\"),\n    STANDARD(\"blokstandaard\", \"De Blokstandaard\", \"Heb helemaal geen zin in deze ongein.\", \"De vertrouwde Minecraft-grootte. Lekker normaal.\", 1.0, \"1,80\", \"1,50\"),\n    POCKET(\"zakformaat\", \"Zakformaat\", \"Klein genoeg voor grootse plannen.\", \"Anderhalf blok hoog. Past niet onder één blok.\", 5.0 / 6.0, \"1,50\", \"1,25\"),\n    GNOME(\"kruipkabouter\", \"Kruipkabouter\", \"Groot avontuur. Kleine verpakking.\", \"Buk om onder één blok door te kruipen.\", 0.6, \"1,08\", \"0,90\");\n\n    public final String id, title, tagline, detail, standing, crouching;\n    public final double scale;\n    // constructor and lookup follow\n}"
    },
    {
      "title": "Saving choices without corrupting them",
      "language": "Java",
      "source": "origins/ChoiceStore.java",
      "explanation": "The new state is written to a temporary file and then moved over the old one. The in-memory maps only change after the write succeeded.",
      "note": "File systems without atomic moves fall back to a normal replace.",
      "code": "Files.createDirectories(file.getParent());\nPath temporary = file.resolveSibling(file.getFileName() + \".tmp\");\nFiles.writeString(temporary, JSON.toJson(root), StandardCharsets.UTF_8);\ntry {\n    Files.move(temporary, file, StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);\n} catch (AtomicMoveNotSupportedException exception) {\n    Files.move(temporary, file, StandardCopyOption.REPLACE_EXISTING);\n}\nchoices.clear();\nchoices.putAll(updated);\nusage.clear();\nusage.putAll(updatedUsage);"
    }
  ],
  "eak-enchanting": [
    {
      "title": "Experience from mining",
      "language": "Java",
      "source": "progression/UsageTracker.java",
      "explanation": "Using an enchanted tool is what levels it. After a block breaks, creative players and unenchanted tools are skipped, the block decides how much progress it is worth, and every enchantment on the tool receives it.",
      "note": "Combat, blocking and movement have their own hooks in the same class.",
      "code": "// 1. Block breaking -> progresses enchantments on main-hand tool\nPlayerBlockBreakEvents.AFTER.register((world, player, pos, state, blockEntity) -> {\n    if (!(player instanceof ServerPlayer serverPlayer) || serverPlayer.isCreative()) return;\n    ItemStack tool = serverPlayer.getMainHandItem();\n    if (tool.isEmpty() || !EnchantmentHelper.hasAnyEnchantments(tool)) return;\n\n    int amount = computeBlockProgress(state);\n    awardAllEnchantments(serverPlayer, tool, amount);\n});"
    }
  ],
  "tiktok-obs-reactions": [
    {
      "title": "Reconnecting with backoff",
      "language": "JavaScript",
      "source": "server/src/server.js",
      "explanation": "A live connection can fail for temporary reasons. The server tries up to three times and doubles the wait after each failure before passing the error to the dashboard.",
      "note": "The delays and the attempt count are parameters with defaults.",
      "code": "async function connectWithRetry(username, options = {}, maxRetries = 3, initialDelay = 2000) {\n  let connection = new WebcastPushConnection(username, options);\n  let retries = 0;\n  let delay = initialDelay;\n\n  while (retries < maxRetries) {\n    try {\n      console.log(`Connecting to TikTok Live for user: ${username} (Attempt ${retries + 1}/${maxRetries})`);\n      await connection.connect();\n      console.log(`Successfully connected to TikTok Live for user: ${username}`);\n      return connection;\n    } catch (error) {\n      retries++;\n      if (retries >= maxRetries) {\n        console.error(`Failed to connect after ${maxRetries} attempts:`, error.message || error);\n        throw error;\n      }\n\n      console.log(`Connection attempt ${retries} failed: ${error.message || error}`);\n      console.log(`Retrying in ${delay/1000} seconds...`);\n\n      // Wait for the delay period before retrying\n      await new Promise(resolve => setTimeout(resolve, delay));\n\n      // Exponential backoff - double the delay for the next attempt\n      delay *= 2;\n    }\n  }\n}"
    }
  ],
  "eak-stream-setup": [
    {
      "title": "Keeping what was already there",
      "language": "PowerShell",
      "source": "Install-EAK.ps1",
      "explanation": "Before the installer writes over a folder it renames the existing one with a timestamp. If something holds the folder open, the installer reports that instead of stopping halfway.",
      "note": "A re-run of the installer therefore never silently destroys a customised setup.",
      "code": "function Backup($path) {\n  if (Test-Path $path) { $n = \"$path.oud-$ts\"\n    try { Rename-Item $path $n -ErrorAction Stop; Warn \"bestaande map/bestand bewaard als $n\" }\n    catch { Warn \"kon $path niet hernoemen (in gebruik?) - nieuwe bestanden worden eroverheen gekopieerd\" } }"
    }
  ],
  "wheel-of-fortune": [
    {
      "title": "Validating a wheel in one place",
      "language": "Java",
      "source": "wheeloffortune/WheelData.java",
      "explanation": "Wheels can come from a link or from players, so the record constructor normalises everything. Spin time is clamped, oversized or unsupported background images are dropped and the entry count is bounded.",
      "note": "Because this is the compact constructor, no code path can create an invalid wheel.",
      "code": "public WheelData {\n    title = title == null || title.isBlank() ? \"Wheel of Fortune\" : title.strip();\n    entries = List.copyOf(entries);\n    spinSeconds = Math.clamp(spinSeconds, 2.0, 30.0);\n    backgroundImage = backgroundImage == null ? \"\" : backgroundImage.strip();\n    if (backgroundImage.length() > 7_000_000 || !(backgroundImage.startsWith(\"data:image/\") || backgroundImage.startsWith(\"https://\"))) backgroundImage = \"\";\n    if (entries.size() < 2) throw new IllegalArgumentException(\"The wheel needs at least two entries.\");\n    if (entries.size() > 1000) throw new IllegalArgumentException(\"At most 1000 entries are supported.\");\n}"
    },
    {
      "title": "Accepting only sensible sources",
      "language": "Java",
      "source": "wheeloffortune/WheelData.java",
      "explanation": "A pasted share link is checked before anything is fetched: it must normalise successfully and stay under 2048 characters.",
      "note": "Loading then happens asynchronously so the server tick is not blocked.",
      "code": "public static boolean isSupportedSource(String source) {\n    try { normalize(source); return source != null && source.length() <= 2048; }\n    catch (Exception ignored) { return false; }\n}"
    }
  ],
  "zephikyu-pngcalls": [
    {
      "title": "Speech detection in an AudioWorklet",
      "language": "JavaScript",
      "source": "public/speech-detector-worklet.js",
      "explanation": "The avatar talks when the microphone does. Each audio block is reduced to its root mean square level, and a hold of 300 quiet blocks stops the mouth from flickering between words.",
      "note": "State is posted on a change, or every 30 blocks to keep the level meter fresh.",
      "code": "process(inputs) {\n  const channel = inputs[0]?.[0];\n  if (!channel?.length) return true;\n  let energy = 0;\n  for (const sample of channel) energy += sample * sample;\n  const level = Math.sqrt(energy / channel.length);\n  const detected = level > 0.035;\n  this.silentBlocks = detected ? 0 : this.silentBlocks + 1;\n  const nextSpeaking = detected || (this.speaking && this.silentBlocks < 300);\n  this.reportBlocks += 1;\n  if (nextSpeaking !== this.speaking || this.reportBlocks >= 30) {\n    this.speaking = nextSpeaking;\n    this.reportBlocks = 0;\n    this.port.postMessage({ speaking: this.speaking, level });\n  }\n  return true;\n}"
    }
  ],
  "lazyaf": [
    {
      "title": "A worker thread that can be stopped",
      "language": "Python",
      "source": "auto_clicker.py",
      "explanation": "Clicking runs on its own thread so the window stays responsive. The loop checks a flag before every action, counts toward an optional limit and hands the final interface update back to the main thread.",
      "note": "Emergency stop only has to clear the flag.",
      "code": "def click_worker(self):\n    \"\"\"Worker thread for clicking\"\"\"\n    click_count = 0\n    max_clicks = None\n\n    if self.repeat_mode_var.get() == \"repeat\":\n        try:\n            max_clicks = int(self.repeat_count_var.get() or 1)\n        except ValueError:\n            max_clicks = 1\n\n    while self.clicking:\n        try:\n            self.perform_click()\n            click_count += 1\n\n            # Update status\n            if max_clicks:\n                self.status_label.configure(text=f\"🔄 Automating... ({click_count}/{max_clicks})\")\n                if click_count >= max_clicks:\n                    break\n            else:\n                self.status_label.configure(text=f\"🔄 Automating... ({click_count} actions)\")\n\n            # Wait for next click\n            interval = self.get_click_interval()\n            time.sleep(interval)\n\n        except Exception as e:\n            print(f\"Click worker error: {e}\")\n            break\n\n    # Reset state\n    self.clicking = False\n    self.root.after(0, self.update_ui_after_stop)"
    }
  ],
  "anime-quotes-manager": [
    {
      "title": "Cleaning up OCR text",
      "language": "Python",
      "source": "quote_extract_gui.py",
      "explanation": "Raw OCR output has uneven spacing and words that run together. A short chain of regular expressions repairs punctuation spacing before the quote is saved.",
      "note": "The rules are tuned for short single quotes. The capitalize call also lowercases the rest of the sentence.",
      "code": "def clean_text(text):\n    \"\"\"Clean and format the extracted text.\"\"\"\n    # Replace extra spaces and fix punctuation spacing\n    text = re.sub(r\"\\s+\", \" \", text)\n    text = re.sub(r\"([.,!?])([a-zA-Z])\", r\"\\1 \\2\", text)\n    text = re.sub(r\"([a-zA-Z])([.,!?])\", r\"\\1 \\2\", text)\n    text = text.replace(\" .\", \".\").replace(\" ,\", \",\").replace(\" !\", \"!\").replace(\" ?\", \"?\")\n    text = re.sub(r\"\\s+([.,!?])\", r\"\\1\", text)\n    text = re.sub(r\"([a-z])([A-Z])\", r\"\\1 \\2\", text)\n    return text.strip().capitalize()  # Capitalize the first letter of the cleaned text"
    }
  ]
}
