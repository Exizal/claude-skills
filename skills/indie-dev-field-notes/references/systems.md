# Systems knowledge

Physics and water, AI and locomotion, UI, saves, performance, world building, game design checks.

## 1. Physics and water (sea simulation)
- **Gerstner waves** (Gerstner 1802; GPU Gems 1 ch. 1) over FFT: analytic, cheap on CPU and GPU, deterministic for tests and saves.
- **One shared wave function** for the hull and the vertex shader, so boats sit on the drawn water. A GPU mirror matched the CPU sim within 1 cm at 1,000 points.
- **Precision:** compute each component's phase on the CPU in double, wrap to 2 pi, upload per frame. It survives a floating origin and long sessions.
- Height at a point needs a small fixed-point inversion (2-3 iterations) because Gerstner moves points sideways.
- Dispersion: deep water `omega^2 = g k` (wavelength about 1.56 T^2 m); shallow `omega^2 = g k tanh(k d)`; Hunt's approximation gives k directly. Shoaling by Green's law. Breaking by McCowan, `H > 0.78 d`; in deep water at H over wavelength above about 1/7.
- Wind sea from fetch (SPM 1984 formulas). Whitecaps about `3.84e-6 U10^3.41` (Monahan and O'Muircheartaigh 1980). Swell is long, regular and from far away. A 300 km fetch cap is too small for a 900 km sea.
- Look: depth colour by Beer-Lambert; Fresnel by Schlick with F0 = 0.02; foam where shallow, in the surf zone, and where the surface compresses. Rivers at range reflect the sky colour, not grey fog.
- Added resistance in waves: the short-wave form is wrong for long waves (at about 7.5 boat lengths real added resistance is 10-25% of peak: Faltinsen 1980; Gerritsma and Beukelman 1972). Using it everywhere stalled rowing boats.
- Boats: launch at the local wave height; auto-trim that spills wind past a heel angle stops knock-downs; anchors hold where depth is at most rode/5.
- Rower stamina: critical-power model (Monod and Scherrer 1965; Skiba 2012): cruise at about 80 W, sprint drains a W' reserve of about 25.5 kJ, recovery constant about 400 s.
- Tides: semi-diurnal; spring tides at new and full moon; enclosed seas have small tides.

## 2. AI and locomotion
- NavMesh (Unity AI Navigation) for paths; Yuka for steering and state-machine study; foot IK on slopes with Animation Rigging; procedural stepping extends it. Test procedural locomotion in a sandbox first.
- Stealth design (from mods): enemies track footprints and scent, search where the trail breaks, react to bodies.
- Combat and creature locomotion: see `art-and-assets.md` section 7.

## 3. UI
- SkyUI-style menus: item lists with sortable columns, a category bar with icons, text search, an item card with stats, favourites, dark translucent panels with light text.
- Accessibility: text-size settings, 44 px touch targets, a visible focus ring, colour-blind safety, UI scale, photosensitivity limits on shake and flashes.
- Washed-out glass panels make text unreadable. Menus must work with gamepad and touch. Text scaling and safe areas for phones and consoles.
- Celebratory pop-ups stay; notices go on the action bar, not chat. Keep a project font across restyles.
- Web readability on a bright wallpaper: near-white muted text, a text halo, dark wells only behind inputs and lists, more frost.
- Audit every icon and particle for style after a look change.

## 4. Saves
- A container format: header, sections and CRC32; JSON plus GZip; versioned migrations; atomic writes with `File.Replace`; 3 rotating autosaves plus 2-hour and 12-hour copies; separate settings files.
- Versioned player data with migrations. Keep old fields when you remove a feature. Save at any moment, even mid-conversation.
- Cloud save merge: further-along progress wins. Yandex `setData` is throttled to 5 s; flush on hide. Never let a stale cloud save overwrite newer local progress.
- Old saves must migrate (bench fields to a stable array) and chapter triggers must fire once: test it.

## 5. Performance
- Budget per platform: Bedrock phones (cubes, bones, one atlas); Roblox districts in placed triangles (a nature fill once reached 48M); props 50-600 tris with 64-256 px textures.
- Measure draw calls in gameplay scenes, not showcase rows. Optimise by code first: culling, streaming, adaptive quality, instancing, flags off on decoration. GPU instancing (`Graphics.RenderMeshInstanced` in URP) for grass.
- Measure the cause, not a guess. Use a before/after on the same camera.
- Web: meshopt-compressed models and a loading screen cut a first load from 13-15 s to the target on Slow 4G. Measure after every art switch.
- VRAM is the limit on 8 GB cards for heavy mod lists.

## 6. World building and scale
- Derive scale by triangulating several lore sources (a day's ride about 40 km, a ship day about 120 km) and list the outliers. Compress game time (15:1 in one project).
- Lore terrain wins over generated terrain: edit terrain to fit the lore (an oasis for an oasis capital), not the reverse.
- Ecology feels real when plants and rocks follow ground, water, slope, height and light, with clumps, edges and clearings, and many small water sources around big rivers. Add a stream tier (catchment 6 km2 or more) because named rivers alone left valleys dry. A realm raster lets flora follow realm, not biome class alone.
- Roads obey a grade cap (15%): switchbacks around ravine heads, cut-and-fill beds where contour paths fail.
- Keep macro maps compact (150 MB or less) and generate micro detail deterministically from shared profiles that two engines reproduce bit for bit. End each phase with a lore check (0 placed locations off-land or outside their realm).
- Lore-accurate populations: a people appears only where a lore source puts it. Mark anything invented as NEW.
- A map readable by AI tools: a vector PDF with machine-readable labels plus a Markdown gazetteer.

## 7. Game design checks
- Hook in 10 seconds; depth over breadth; one twist mechanic.
- Retention takes character development (watch a creature improve, hub care, evolution, customisation, story), not just a mechanic.
- Ads: no interstitial in the first 3 minutes or before the third round; only on leaving results, never into a story beat; the game paused and muted; optional rewarded "+half coins".
- Daily reward features: free fixed daily chest with a streak cap, once per UTC day.
- Level and balance bots: a greedy player must lose but levels stay solvable; cohort sims check no one is stuck. Re-measure guessed tables before trusting them.
- Fair play: no match coins without input; leaving counts as a loss; server-validated purchases.
- When a feature is removed mid-life, keep its data field so old saves stay valid.

