# Prototyping, playtesting and game feel

Studied 2026-12-05 from Donchitos/Claude-Code-Game-Studios (`/prototype` skill and rules, MIT), gamedev-skills/awesome-gamedev-agent-skills (game-feel and router, Apache-2.0), pixelfx's hit rule, and MengTo's combat, testing and changelog skills (MIT).

## 1. Prototype one question
- Write a falsifiable hypothesis: "If the player [does X], they will feel [Y]; we will know because [measurable signal Z]". Good: "chains 3+ grapple swings without stopping within 2 minutes". Bad: "is it fun?".
- Ask "what is the riskiest assumption?" and test that first.
- One mechanic per concept prototype, capped at one day. More than 2 hours of engine work without something playable: reframe, or switch to paper.
- Pick the medium by the question: feel (platformer, action, racing, shooter, horror) needs the engine; rules, economy, puzzles, cards, strategy, idle and roguelike systems start on paper or a spreadsheet sim; narrative starts in Twine/Ink/Yarn (metric: time to the first emotional beat; more than 3-4 exchanges = the opening is too slow). A local build of a networked game proves "interesting", never "feels good".
- Building 2-3 concept variants and keeping the best beats polishing one to death. Three PIVOT verdicts on the same concept force a KILL decision.
- Prototype code is throwaway: a header `PROTOTYPE - NOT FOR PRODUCTION / Question / Date`, hard-coded values and placeholder art allowed, no imports between prototype and production. On PROCEED, rewrite production cleanly.
- Spike mode for a technical question: one question, hard cap ~4 hours, a short note, no verdict.
- End with PROCEED / PIVOT / KILL (or NOT ASSESSED if nobody played it) and one sentence why.

## 2. One-shot browser game rules (from the `/prototype` one-shot route)
- One round of at most 8 questions, then a one-screen brief the person approves.
- Brief fields: their words verbatim; look (view, camera, shapes, palette with roles, ONE signature detail); first minute step by step, taught by doing, ending on the first payoff; challenge (when real trouble starts, what a loss costs; never trivial, never a wall in minute one); core loop; build order (step 1 = a tight short slice with a goal and a way to lose); out of scope. Mark guessed fields `(guessed)` or `(provisional)`. Priority when sources clash: Avoid list > their words > references > genre defaults.
- Hard rules: no emoji or plain shapes standing in for figures; each enemy kind has its own silhouette; no cloning (named games give VALUES like timing and counts, not signature mechanics; write "Nearest game: X; this differs in Y" before building); keep the brief's look words as built (a miss needs a reason); playable start-to-win/lose.
- Tech rules: every tuning value in one config with value/min/max/step; logic on a fixed step, never the wall clock; a seeded RNG instead of `Math.random`; plays offline with libraries vendored; every asset listed in a provenance file (placeholders marked); expose a test hook (`window.game` with state, press, hold, step).
- Day-one screens: start (title + controls) always; pause if real-time; game over + restart if you can fail; results if there is an end; mute if there is sound. Controls shown on screen, standard defaults, nothing inverted.
- Small check (~5 min smoke test, not a fun judge): boots with no errors or blank screen; a screenshot of play exists AND was looked at; text >= 14 px at 1080p with >= 3:1 contrast and no overlap; the game responds to input (replay with no input and compare); every enemy has its own outline. One fix round, then recheck.
- Brief checklist: every line gets pass / missing / broken / not_assessed, with evidence (a screenshot path or code line). Pass = "there and does what the line says", never "feels right".

## 3. Playtest protocol
- Explain the rules once, hand over a rule sheet, step back. Do not explain or help: confusion is data. Note every slow-down, re-read and question.
- Ask ONE question after: "What was confusing?", not "Did you like it?". Fresh testers each round; if 3+ testers stall at the same point, the rule is broken.
- No testers: step away 2-3 days, or speedrun your own prototype for 5 minutes without fixing anything. Think-aloud for UI and onboarding; silent play for raw feel. Wizard of Oz (a human secretly drives the NPC) to test AI behaviour before coding it.
- Debrief one question at a time: hypothesis confirmed/partial/refuted; best moment; worst moment (specific); surprise; verdict.

## 4. Game feel numbers
| Tier | Trauma | Hit-stop | Particles | Extras |
|---|---|---|---|---|
| Small (footstep, light hit) | 0.10-0.20 | none | 0-4 | - |
| Medium (solid hit) | 0.30-0.50 | 0.04-0.06 s | 6-12 | flash |
| Large (kill, explosion) | 0.70-1.00 | 0.10-0.15 s | 20-40 | flash + zoom + damage number |
- **Shake:** offset = max_offset * trauma^2; trauma decays linearly ~1.0-1.5 per second in REAL time; offsets from summed sines at unrelated rates (never per-frame random); max_offset 8-16 px (6-10 on small screens), max roll 0.05-0.12 rad; shake the camera, never the physics body.
- **Hit-stop:** only the newest call restores time; wait in real time (Godot `create_timer(..., ignore_time_scale)`, Unity `WaitForSecondsRealtime`); one per impact; keep freezes under 0.15 s and buffer input during them. Freeze the effect AND the characters together (pixelfx); the attacker winds up before the effect starts.
- **Squash:** (1.3, 0.7) easing back over ~0.18 s; kill or reuse tweens and snap to rest at the end.
- Accessibility: shake slider 0-100% (default 60-80%), a reduce-flashing toggle, max 3 flashes per second.
- Headless check: fire the event twice 30 ms apart, then assert time scale is back to 1.0, trauma reaches 0 within 1/decay seconds, and scales end exactly at rest.

## 5. Combat as data
- Every verb is a state machine entry: startup, active window, recovery, cancel rules, resource cost, contact shape, damage/posture result, cooldown, feedback.
- Outcomes come from authoritative collision events with direction, range, phase and state checks; apply each contact once (stable action + target ids); visuals follow the resolved simulation, never the other way round.
- Each defence has a distinct purpose. No unpunishable attacks, recovery loops, unavoidable damage or dominant spam. Boss phases must change decisions, not just numbers.
- Test early and late timing, wrong direction, out of range, multiple targets, interrupts, phase changes, cooldown edges, pause/frame-step, equipment swap and repeated input.
- Gameplay values live in data, delta time everywhere, UI never owns state, explicit state-transition tables, AI budget ~2 ms per frame with telegraphed intentions.

## 6. Proof of a playable build
- "A green build is not gameplay proof." Test matrix: launch, new game, controls, core action, encounter, reward, inventory, save/continue, loss/retry, pause, settings, completion, on each device class.
- Add seedable fixtures and debug routes (query params for combat phase, loadout, tutorial step, low health, save migration, error states) so any state can be reached in seconds.
- After each action, verify feedback visible on screen. Bug reports: repro steps, expected vs actual, severity, device and viewport, shortest proof. Separate new regressions from old issues.
- Every bug fix gets a regression test, and you must WATCH IT FAIL on the unfixed code before trusting it.
- "Do not call an asset implemented until gameplay loads it." Verify in the game, not in an asset viewer.
- Versioning (MengTo changelog rule): one successful player-visible deployment = one version; local commits and failed builds never bump; a new pre-1.0 game starts at 0.9.0 and adds a patch number per release; "release complete only when the live game shows the version".
- Mobile three.js games: a clear move control, reachable main actions, a non-drag alternative for inventory, controls outside safe areas, a HUD readable in both orientations, orientation change keeps state; test multi-touch, audio unlock, background/return, long sessions and low-end quality on real devices.
