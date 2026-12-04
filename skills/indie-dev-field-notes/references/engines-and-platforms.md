# Engines and platforms

Unity, Godot, Roblox, Minecraft (Bedrock and Java), Skyrim, web 3D and HTML5 canvas. Versions go stale fast: check the current version before you quote one.

## Unity
**Setup that worked**
- Unity 6.6 (6000.6.6f1) with URP was used. Unity 6.3 is the LTS (support to Dec 2027). Unity Personal is free under $200k revenue and funding; the Runtime Fee was cancelled.
- Free official packages: glTFast (GLB import), Cinemachine, Input System, Animation Rigging (IK, foot placement, look-at), AI Navigation (NavMesh), Addressables, ProBuilder, Polybrush, Shader Graph, VFX Graph.
- Unity Companion License packages (Entities, Burst, Behavior, AI Navigation, Addressables, Terrain Tools) are free and not GPL. Do not copy their sample code into your scripts.
- Free replacements for paid assets: Animation Rigging instead of Final IK; the Playables API and your own clip player instead of Animancer; Yarn Spinner or Ink for dialogue; your own JSON or binary saves. Motion Matching for Unity (MxM) is free through a community fork (check its LICENSE).
- Avoid account-bound middleware: Wwise, FMOD, Unity Localization's Google Sheets sync. Use the Audio Mixer and CSV or XLIFF.
- The GPU Resident Drawer needs Forward+ and the SRP Batcher, and does not work with static batching.
- A pure C# core (a Sim tested with `dotnet test`) let agents build and test mechanics with no editor open.

**Import gotchas**
- glTFast multiplies a GLB's `COLOR_0` into the base colour. A vertex-colour data mask turned characters red. Use URP Lit material copies.
- glTFast characters already face -Z. Greyscale hair needs a material tint.
- Blend-shape weights: hair had full weight 1 while the body used 100. One shared `SetKeys` pushed hair 100 times too far. Scale by each shape's own last-frame weight.

**Batchmode testing (Unity 6.6)**
- `WaitForEndOfFrame` never resumes in `-batchmode`. Use a plain frame wait there. Mark screenshot tests editor-only (`Assert.Ignore` in batchmode). Do not use `-nographics` for PlayMode tests.
- **Never unload the scene that holds the test runner.** A clean-up helper unloaded every scene, so every batch run stalled forever (in-editor runs survived). It took days of bisecting. Skip scenes holding `UnityEngine.TestRunner` components.
- The Unity AI Assistant relay logs errors into batch runs. Suppress it by reflection (`SuppressAutoStart()`) only under `-batchmode -runTests`.
- Run long suites detached and watch the log. Mark slow perf flights `[Explicit]` so the normal suite stays near 15 minutes.
- `git add -A` committed leftover test-scene files. Untrack them and ignore them.
- **Run hidden.** Launch Unity `-batchmode` and Blender `-b` hidden (PowerShell `Start-Process -WindowStyle Hidden`), never on the user's screen. No editor or player windows.
- **GPU hang on D3D12.** Captures died with exit 21 (D3D12 887a0006, DXGI_ERROR_DEVICE_HUNG) while Unity said memory was fine. Driver resets showed in the Windows log. Capturing with `-force-d3d11` gave 0 device losses in 9 runs against about 1 in 2 on D3D12. The first frame after a graphics API switch is a warm-up; discard it.

**Performance (measured on one 1080p laptop run)**
- Budget table at 16.6 ms GPU for 60 fps: terrain, grass and flora 9.0; trees, rocks and props 2.0; shadows 2.0; post, AA and SSAO 1.7; characters 1.0; UI and VFX 0.5; headroom 0.4. CPU: gameplay and AI 4 ms, render submit 6 ms, physics 1.5 ms.
- Fix waste first: redundant vertex work, overdraw, useless shadow casters, missing instancing and batching, missing LODs and impostors. Cut density, distance or shadows only where a game-view before/after shows no loss. Options with visible loss (SSAO off, shadows off, upscaling, fewer flowers) go to the owner as options, not fixes.
- Every new asset ships LODs (or is instanced or an impostor), a triangle and material budget, and an explicit cast-shadow choice.
- Systemic fix order: terrain cuts, flora, a shadow-caster size rule, mesh LODs for props and trees, then GPU Resident Drawer with DOTS-instancing copies of scene shaders (the biggest CPU win; check each copy's look).
- Shader work: do not edit the shared terrain shader for captures; generate a copy by script. Prototype shaders found with `Shader.Find` only work in the editor until a rollout adds them to Resources. New shader properties ship at neutral defaults.
- Rim light on terrain must be rim x albedo, not an additive sun colour (the additive version paled the far meadow).
- Perf went from about 5 fps (real play) to 38 fps (build) and 47 fps (editor) after waste was removed. Biggest costs were flowers (10 ms) and terrain (9.6 ms).

**Look and shader rules (cel-shaded or painterly style)**
- Study another game's principles, never its assets or shapes. Lift shadows with sky or ambient colour; do not crush them to black. Keep the shade near 35-45% of lit, near-black pixels few, lit value under about 0.85. Measure the cause: sun 2.79 against ambient 0.22 made shade 1/10 of lit, so the fix was ambient x2.5 (night unchanged).
- Grass: blades receive shadow but do not cast it; root-to-tip colour ramp instead of occlusion; tint blades from the ground and paint the ground under grass to match (no draw-distance line). A continuous carpet shader cost 0.58 ms against 1.16 ms for tufts and read better than separate blades.
- Measure hue, saturation and value on rendered pixels against leaf pixels in the same frames, day and gold hour. Keep variants labelled (grass_o, grass_q); change defaults only when a pass rule is met.
- Trees: full clumpy canopies from a few large leaf masses, each shaded as one soft volume, dark inside to light on top, soft edge light. A generated tree pilot was held because at 5 m it looked like dark smeared sheets. The working plan applied the same shading to the existing scene trees through a shader copy. Give species readable value targets (broadleaf lit leaves about 0.80, conifers about 0.60).
- Rocks keep their own hue family (sandstone, red-brown, limestone, granite, basalt, slate). Compress value only; remove photo noise; classify by measured colour, not asset name. Open-backed scans go slope-backed only.
- Ponds and streams from real drainage: water level from the lowest rim point of finished ground. Do not drop ponds when the owner asked for more water; log every drop.

**Clothing and character pipeline**
- Image-to-3D garments arrive as thick shells. Thin the shell first. Decimating to about 3k triangles causes most texture smear. Fix: decimate, fresh unwrap, bake the raw colour onto it (Cycles selected-to-active, 2048 px), fit, then relax with ARAP at low lambda (0.02). That cut shear p95 from 27-31% to about 2-8%.
- Slim fit: hide the body under a garment and fit close where the sheet shows a fitted garment. Loose shapes (flared sleeves, skirts) keep the sheet silhouette. Protect lacing, bows, cuffs and hems.
- Layer gates use visible defects, not raw geometry: visible poke-through 1% or less of under-layer faces from 9 views, bare skin under a hidden region 0.1% or less, flipped faces 0.5% or less. Texture stretch is measured against the source mesh.
- One reusable script fits a standard 65-bone Mixamo-style skeleton to each base body and transfers weights. Import as Humanoid.
- Mark garment layer pairs compatible, open or incompatible. Fix incompatibility at the source design.

## Godot
- A voxel game started in Godot 4.7 with Zylann's Voxel Tools, then moved to Unity because pixel sprites and a Morrowind low-poly look did not work for the project. Check engine facts directly: notes said double precision, but the build was single.
- After code arrives from a cloud sandbox, run `--headless --path <project> --import` first, or class names and textures are unknown. A cloud sandbox has no real GPU; re-check GPU-visual bugs on a real machine.
- Do not write script files with PowerShell 5.1 `Set-Content -Encoding utf8` (it adds a BOM).
- Run tests through one wrapper script: low graphics preset, capped fps, silent audio driver, faked mouse capture (never take the user's mouse). One or two Godot instances at a time.
- A sway shader that rounded each plant part's height froze flower heads. Each plant mesh must tell the shader where its base is.
- Godot's per-material `vertex_lighting` does not run a custom `light()` function.
- 3D to pixel sprites: a per-character SubViewport plus Camera3D, a Sprite3D in the world, a pixelate shader, a toon material. The repo that showed it had no licence, so the idea was reimplemented.

## Roblox
**Toolchain**
- Rojo syncs source into Studio. Lune runs offline unit tests (about 1,000 tests in one project). Studio's built-in MCP server drives the editor.
- **Studio caches `require()` per ModuleScript in Edit mode.** Rojo edits change `.Source` on the same instance, so build steps ran stale code and half-built a hall. Clone the ModuleScript, `require` the clone, print the result, destroy it. Play mode starts fresh. After this, reconnect Rojo and choose "files win".
- Never re-run one world-build step on top of later dressing. Park the later folders first.
- A hidden or minimised Studio draws no 3D and Play runs about 10x slower; screenshots go black. Studio does not save by itself. Never save over a user's place without a backup. After a "device removed" crash, copy the AutoSaves file before clicking OK. Keep build steps idempotent.
- Creator Store skybox searches returned spam. Make your own skybox. Audio must be licensed Roblox audio.
- `execute_luau` can read credentials loaded in Studio. Never load production keys into a test place. Set ScreenGui `ZIndexBehavior` to Sibling if UI text is unreadable.

**Design**
- Free movement (WASD or stick), not button timing. Tap-at-the-right-time mini-games felt too mobile-focused. PC keyboard and mouse is first-class.
- The selling point is smooth animation and readable hits: anticipation, follow-through, hit reactions, a camera that never lets the avatar block the view. Keep hype pop-ups ("Perfect!"); they are game feel. Declutter static HUD instead.
- Hide your own character locally only (`LocalTransparencyModifier`) for aim sports.
- Keep bloom subtle (high threshold, small size), night lamps soft, no near-white Neon.
- Dynamic, not modelled: clouds, rainbows, scoreboards and screens update live; water, rotors and flags move; logos are flush decal textures; fire and water are particles.
- World composition: dense purposeful groups ("vignettes"), not random scatter. Function before style. Real scale against a design avatar height (5.5 studs). Spread shops by theme so players travel. Measure empty space by the largest empty circle.
- Performance by code, not downgrades: client distance culling by object size with hysteresis, an adaptive quality governor, StreamingEnabled, collision/query/shadow flags off on decoration, instancing. Remove only truly invisible geometry. Skip sway for plants far behind the camera; one `BulkMoveTo` per frame.
- Loading: a ReplicatedFirst loading screen with a stage machine (game loaded, data ready, character, client init, `RequestStreamAroundAsync` plus floor raycast, batched `PreloadAsync`). Per-stage timeouts 8-12 s, hard cap 25 s. **The quality governor must hold its warm-up behind that screen:** join-time streaming hitches read as a slow device, lowered detail, then detail crept back at 5% per second for about 20 s of pop-in.
- Security: a server-side remote guard with rate limits; versioned player data with migrations; no match coins without input (idle-seat farming); leaving a match counts as a loss; code review found a timeout-scoring exploit and forfeit farming.
- Launch readiness: settings menu, softlock recovery, gamepad and touch menus, text scaling and safe areas, first-time experience, analytics, retention features, parties.
- Map audit tooling worth copying: terrain-versus-floor ray checks, way-end classification (joined, gap, dead, destination), prop overlap checks with `GetPartsInPart`; run before and after so counts compare.

**Monetisation recipe (one design, cosmetic only)**
- Skins (distinct look, finish, celebration) cost Robux only. Recolours of owned items cost coins only. No effect on stats, timing or earn rate. No paid random items, trading or ads.
- No fake scarcity: a "Featured" row shows items for discovery only; every Robux skin is buyable any day.
- Players keep what they own when an item moves from coins to Robux.
- Price ladder: celebration 25/49/79/149 R$; gear skin 49 (Rare), 99 (Epic), 199 (Legendary); weekly premium pass 99 R$. Typical in-experience cosmetics run 25-250 R$; a promoted pass must be 49-800 R$.
- Ship every product ID at 0 ("Coming soon"). A 0 ID grants nothing, so products can be created in batches. Show the live price from `GetProductInfoAsync`.
- Exactly one script sets `MarketplaceService.ProcessReceipt`. The client only asks the server to prompt. Write the grant and `PurchaseId` in one step. Answer `PurchaseGranted` only after saved data holds the ID; if the player left first, return `NotProcessedYet` and Roblox redelivers.
- Test in Studio: publish, create a product, enable "Studio Access to API Services", press Play, buy. Check: granted once, equipped, no warnings. Turn the toggle OFF on the live place.
- Launch: 13+ account, verified email, 2-step. Friends/Group permissions until soft launch ends. Re-do the maturity questionnaire whenever content changes. Badges: free limit 5 per 24 h. Never guess a badge ID (ship 0). Update with "Migrate to latest update", not "Shut down all servers". Soft launch 3-7 days with 10-30 people, no paid ads.
- Roblox handbook skill: there is a 38-file sourced Roblox handbook. Method used: cheap agents gathered, the lead verified, a second model reviewed gaps.

## Minecraft Bedrock add-ons
- **Phone budget:** about 120-180 visible cubes and 50-60 bones per mob, one 512x512 atlas. Herds multiply the cost. Stress-test 20-30 mobs on the weakest phone.
- **Render-controller `color` is ignored** on every material tested on a real device. `overlay_color` works. Pre-coloured palette textures plus an overlay nudge is the working tint path. Before relying on an engine feature, find it documented or used by vanilla in the same combination.
- A two-sided material (`entity_alphatest` with DisableCulling) fixed "broken" one-sided wing cards.
- Hybrid parts are picked by frame class in the render controller, not by file name. Audit what the game can pick.
- Keep vanilla parity (sounds, inventory, foals following parents, feeding). Check seat height against vanilla (1.1, not a guessed 1.35). No chat spam: use the action bar.
- Flight on a ridden mob needs a recent game version (1.26.30 or later in one project).
- Blockbench: it mirrors file X, so measure conventions in the tool. Duplicated cubes share texture space. It caches textures by path, so load from data. Bedrock Entity format is single-texture. `Codecs.bedrock.parse` can silently switch to an open tab; after many imports use `Codecs.bedrock.load`. Never reload a tab with unsaved edits. Geometry format 1.14.0 with explicit pivots; rotations are allowed.
- Hair: zero-thickness 2D planes with an alpha-cut ragged outline, thin from the front. Tails: a few 3D boxes from one root. Never approximate a slope with staircases; use one rotated cube.
- Keep removed features' fields in the data (a genome kept its sex field) so old saves stay valid.
- Gaits: real 4-beat walk, trot, canter, gallop blended by speed, stride growing with speed, neck counter-motion.
- Offline harness: a Node script runs the real `main.js` in a simulated world; add `/scriptevent` test mobs for in-game checks.

**Porting a Java mod to Bedrock**
- Pin exact mod and library versions. Decompile your own copy with CFR only if the licence allows. Verify an old "decompiled" folder matches the version it claims (one had 216 diffs).
- Port 1:1. No "closest equivalent", no invented features, no vanilla fallbacks. If the engine blocks it, research until you find a real technique (rawtext translate keys, component-group behaviours, geometry and material tricks). Report gaps with what you tried.
- Verify the packaged archive: every entity resolves render controller, geometry, textures, animations and bones; every Molang `q.property` is declared; every `triggerEvent` exists; scripts type-check against the real `@minecraft/server` definitions. Add an in-game banner and `/scriptevent` diagnostics.
- Never downscale pixel-art entity textures: it smeared 1-2 px UV faces and broke most skins. Reduce size by pruning content, capping skins per species, sampling animation at 5 Hz, and slow-ticking far entities (105 MB to 28 MB).
- Never overwrite a released `.mcaddon`. Same pack UUIDs upgrade a world in place. Guard projectile handlers against removed entities (`InvalidEntityError`). Empty-hand right-click repeats: implement hold-to-charge.

## Minecraft Java modding
- Fabric Loom 1.19 needs Java 25 as JAVA_HOME. Run `gradlew auditMixins`.
- **Bundling pitfall:** when many mods are merged into one jar, code that registers "under its own mod id" gets the bundle's id and clashes. That crashed the real game. Pass explicit ids and run the risky mod in the dev client.
- Remove a mod whose raw-OpenGL particle engine makes terrain or GUI invisible. Nest closed-source mods unchanged; never decompile them.
- **An irreplaceable world is never touched.** Test on copies with a unique server port. Never kill all `java.exe`; kill test servers by PID after checking the command line.
- Verify rendering with an automated test (fresh world, game-window screenshots) instead of asking the user.
- Engine bugs from a cubic-chunk port: tick containers that were no-op stubs dropped all ticks; light lookups must never block (worldgen deadlock); exports need the ring of decorated chunks around explored land.
- Update path for a converted world: export to vanilla on the old version, let vanilla upgrade it, re-convert.
- Tell users never to "Update modpack" or "Repair" a launcher profile that holds a custom bundle.
- Reimplemented connected textures taught one thing: a visible grid came from how tiles were painted (mortar on every edge), not from a shader seam.


## Web 3D and HTML5 canvas
- Plain three.js with no build step is enough for a standalone map-first tool: one continuous world zoomable from continent to buildings, local file saving, no login.
- Headless Edge or Chrome renders three.js scenes to video (used for social videos).
- three.js r169: `material.envMapIntensity` is ignored when lighting comes from `scene.environment`. Set `material.envMap` explicitly to dim interiors.
- The React Three Fiber stack (drei, react-three-rapier, three.quarks, react-postprocessing, Colyseus) did not fit Roblox or Unity: map the ideas to engine features. Yuka is useful study material for steering and state machines.
- Noxe pixel engine (MIT): whole-pixel camera snap and a 4x4 ordered dither. Polyfork's animals walk by procedural IK in a three.js script; the technique is worth copying.
- Web-game stack used for portal games: TypeScript, Vite, Canvas2D or three.js. Build size under 1 MB for a 2D game; first input in seconds. See `web-games-and-portals.md`.
- Firefox `file://` gotchas for local web apps: CSS `mask-image` and `url()` icons are CORS-blocked (use inline SVG or `<img>`); `backdrop-filter: url()` is unsupported; localStorage is tied to the file path; a `<button>` inside a draggable `<a>` routes the click to the anchor (act on pointerdown). Negative margins that pull content into the toolbar row make Windows treat it as the title bar.
- Python `http.server` for local previews: bind to 127.0.0.1 and stop it afterwards. Use `python -I` and `node --check` when handling downloaded data and scripts.

