# Principles and workflow

Read this before you start any build, and again before you call anything done.

## 1. Coding rules (four, from Karpathy's agent guidelines)
1. **Think before coding.** State assumptions. If there are several readings, show them. If something is unclear, stop and ask. Push back when a simpler way exists.
2. **Simplicity first.** The minimum code that solves the problem. No speculative features, no abstraction for one use, no unrequested options. If 200 lines could be 50, rewrite.
3. **Surgical changes.** Touch only what the task needs. Match the existing style. Mention unrelated dead code; do not delete it. Remove only the orphans your own change made.
4. **Goal-driven execution.** Turn each task into a check you can run ("write a test that reproduces the bug, then make it pass"). For multi-step work, write a short plan with one check per step.

## 2. Reference first
- Every model starts from a reference sheet: an orthographic turnaround (front, side, back) on a plain background. The model must match it 1:1.
- Check it by silhouette overlap (IoU about 0.95 or better) from the sheet's own camera angle. Then project or paint the texture from the sheet.
- From-scratch models without a sheet failed again and again, on every project.
- **Numbers are not enough.** IoU missed a doubled head, a misplaced medallion, melted shapes and floating parts. Check 3/4 views, small details and part placement by eye, at player eye height.
- **Silhouette fit has a ceiling.** Tubes and hulls fitted to a silhouette cannot carry heads, wings or character pieces. Those need hand-shaped forms or a sculpt. Never stretch axes independently to raise a score.
- **Prove your metric first.** A scorer must give about 1.0 for a perfect match before it gates anything. A "don't care" mask must be excluded from both intersection and union. If a score drops after you re-derive masks or cameras, suspect the objective, not the geometry.
- Before you say a model is wrong, render it from the sheet's exact camera. Do not change geometry to fix a camera mismatch.
- Judge against the reference cell, not a background-removed cut-out (a cut-out once lost a sail and the "fix" was wrong).

## 3. Research first
- **Real games first.** Before any mechanic (controls, physics, AI, scoring, camera), write a short brief on how 2-4 successful games do it, with citations. Then build and compare. Sports built "blindly" in a Roblox game needed endless patching: endless rallies, too-easy goals, no strikes.
- **Real life too.** Write a research note on real-world sources (nature, history, anatomy, physics) and on how engines, mods and papers solve it.
- **Study, do not copy.** Read open-source code and reimplement the idea. Study closed software only through its manuals, settings text and shader files; never decompile it. Never use another game's assets or extracted data.
- **Research agents need checking.** One agent wrote 38k words from 8 web fetches. A second-model gap review of a Roblox handbook found 10 errors, 4 contradictions and 11 gaps. Cheap agents gather. The lead verifies key claims against sources.
- **Tag certainty:** [V] verified, [S] secondary, [U] unverified, [Est] estimate from memory.

## 4. QA gates
- **Nothing advances until it is 100% done.** The coordinator is QA for every worker. At each gate: re-run tests, look at every image, play the feature, read the console. Say "QA PASS" or "QA FAIL" with notes.
- **Play it. Do not trust logs.** Offline tests and renders hid unreadable UI, glare, walk-through objects, floating props, wrong scale and weightless movement. A numeric audit passed while chairs faced away from tables.
- **Close-up class QA.** Walk up to every prop class at eye level: orientation (chairs face tables), mounting (wall items on walls), centring (tree in its planter), purpose (sign matches the building, a path reaches somewhere).
- **Fix the class, not the example.** When a complaint repeats, fix it everywhere, and put the rule in every agent brief.
- **Group-level float check.** Split a model into mesh islands, link touching islands, and flag any group that never reaches the ground. An island-by-island check misses whole hanging assemblies.
- **Review the build, not the data.** Render from the built pack and count what the game really picks. Two generic palettes made 31% of foals while the review sheets showed 4.4%. Enumerate what the built controller can show: file-name audits missed 580 of 1,616 wing files.
- **Full-resolution close-ups.** A small full-body render passed a garment with stretched textures. Always view a textured close-up at full resolution.
- **Judge looks in a real-time capture** at the target resolution with the game's own anti-aliasing. Supersampled review shots hid aliasing and a 5 fps game.
- **Never move a gate after you see the numbers.** Write the gate first. Change it only as a logged "gate change" with the reason and both readings. An old "pass" does not survive a stricter gate.
- **Negative controls.** A test built from the data it checks cannot fail. Add a control that must move the number (for example, blow a layer out by 1 cm and the poke-through count must rise). When a metric and the render disagree, the render decides.
- **Change method, not variants.** After many rounds of the same fix without converging, change the approach (hide the barely-seen faces instead of repairing them). Locate the faults first with a marked render.
- **Get approval before mass production.** Show a set (building sheets, a nature prototype) and wait for an explicit OK before you place thousands of copies.
- **Snapshot before every fix pass,** and put a complete set in the review folder before the next pass. A fix agent once made an asset worse.
- **Freeze approved assets.** Fix only the reported faults with a patch tool that asserts nothing else changed. Never regenerate an approved texture.
- **Second opinions are leads.** Another model's opinion on visuals or lore is useful, but verify it yourself. Models used as blind A/B critics can be order-biased (one picked "B" 17 of 18 times): run both orders and accept only wins in both.
- **A pilot that does not clearly beat the current asset at every tested distance is put on hold,** not adopted. Keep its useful by-products.
- **Make generated content match the approved scene.** You should not be able to tell old from new by style, only by species.

## 5. Logging and memory
- **One rulings file wins.** Record each decision with its date the moment it is given. Scattered answers get forgotten.
- **Log every judgement call** with its reason, and every piece of work. Work then survives usage limits and restarts.
- **Lessons file** per project: mistake, how it was caught, rule. Read it before modelling, and paste it into every agent brief.
- **Status and handoff files** let a fresh agent resume: roadmap checkboxes (`[x]`, `[~]`, `[ ]`), a HANDOFF with state, red tests, parked stashes, resume commands and ordered next steps. State lives in files, not in an agent's memory. A network drop stopped three agents at once; all restarted with nothing lost.
- **Own-error logging.** Log your own mistakes (judged from a small render, resumed an agent without reading STATUS, misjudged elapsed time). Rules that came out: read STATUS before you resume an agent. Take every timestamp from the machine clock, never from an estimate. Long captures get a watchdog and progress files.
- **Write "done and verified", not "written".** Tick a checkbox only when the item was checked (type-checked, tested, run).
- **When stopped mid-run by a restart or a limit,** the next session checks worker output and worktrees before redoing work. Partial edits are unreviewed and may not compile. Tell the restart agent: "review and finish, do not start over".
- **Version the design doc** (v0.1, v0.2...) when feedback rewrites it, and list the owner's decisions with dates.

## 6. Build and release process
- **Batch builds.** Do not build after each change when a build takes 10+ minutes. Verify offline (syntax checks, stubs, scripts). Build at milestones, bump the version every build, never overwrite a released file, and list what the build contains.
- **Compile-only per milestone, full test once at the end,** when long agent chains burn usage on tests. The price: each milestone's "weak:" note piles up. Make those notes the final checklist.
- **Phase gates for a new game.** Gate 0: a whole-loop demo. Gate 1: art bible and character rig approved. Then a vertical slice. Only then content. A mechanic demo alone does not prove retention: one demo was "solid but boring in 1-2 turns". The value was character development.
- **Roadmap format that worked:** milestones with deliverables, "done when" (verifiable numbers), "who", a tick box with commit hash, and owner check-ins only at marked points.
- **Gameplay first, then art as a separate pass,** but plan the art direction early. Late art on placeholder code looked "AI-made" and forced a rebuild.
- **Freeze rule changes** mid-milestone, or re-run the checks after the change.
- **Keep the scorecard fixed.** Workers must not loosen a test to pass. Record known shortfalls as expected-fail at the original threshold.
- **Do not park risky changes in the working tree.** A balance change shifted AI and broke readability tests; it went to a stash with the red tests named in the handoff.
- **Mod and port work:** port 1:1 from the original source, never "closest equivalent". Verify the packaged archive, not the source. When a diagnosis is a guess, reproduce first: a wrong "flatten the wings" fix shipped and was reverted a version later.
- **Never overwrite files the owner edited.** Treat any file newer than your export as theirs and write `<Name>_v2`.
- **Use what already exists.** For mobs a game already has, use its own model. Ask before replacing anything the owner made. Never invent restrictions nobody gave.

## 7. Testing
- **Engine-free core logic** (a pure C# sim, `dotnet test`, Lune for Roblox) runs fast with no editor. Hundreds of tests ran while RAM was too tight for the editor.
- **Fixture-only testing** for anything that touches a player's real save or world. Copies only.
- **Automated screenshot tests** in a fresh world, instead of asking someone to test each build.
- **Canary tests** guard balance: a smart bot must beat a random bot by a margin; fortune stays inside a band per generation. Flavour text must never draw from the game RNG.
- **Vary the bots.** A "careless human" bot at phone sizes found a dead end that skilled bots missed. Route tests per map found stranded creatures.
- **Softlock test per map:** assert a safe route exists without any special item, and that special items work.
- **Bisect stalls methodically:** stash work in progress, fresh clone, fresh project, a probe folder inside the project. That split "machine", "project" and "our code".
- **Check the harness.** A benchmark that did not wait for the GPU gave invalid fps. A test that drew every frame twice doubled the editor fps. Validate the tool before you trust a number.
- **Perf gate.** Keep a frame-budget table per area and run a hidden benchmark before and after each change. An over-budget area is debt. Block a change only if its area is over budget and it is worse than baseline by more than max(0.5 ms, 2x noise).
- **Fixed timestep.** Race physics differed at 120/144 Hz until stepped in 1/60 s quanta with interpolated render.
- **List what bots cannot verify** in the final report: frame rate on a weak phone, notches, iOS audio after backgrounding, real SDK consoles, proofreading, stranger playtests.

## 8. Frozen-experiment discipline (any measurement project)
- Never retune thresholds on the data you infer from. A rule change is a new version, calibrated on the calibration split only. Old verdicts must reproduce exactly.
- Define success so an honest "nothing found" is valid: report a calibrated bound and the controls.
- Run controls (known positive, inverted data, planted signal in held-out samples). A control whose sample depends on run order is a bug.
- State what was NOT run.
- Ask maintainers before any external submission or contact.
- Write for people with no background: define terms inline and put detail behind a "details" fold.

## 9. Web-product gates
Brief, explore, specify all states before code (rest, hover, pressed, focus, disabled, loading, empty, error, stress), build to design tokens only, design QA at 360/768/1440 px, dogfood with real data, gate review, log. Definition of done: contrast 4.5:1 by automated test, keyboard-only use, touch targets 44 px, CLS 0.05 or less, LCP 2.0 s or less on a mid phone, INP 200 ms or less, first-load JS 150 KB gzip or less per route, no API token in the client bundle (grep the bundle), row-level security on every new table. Test database policies without a live service (migrations on PGlite). Do not write copy that argues for the product.

