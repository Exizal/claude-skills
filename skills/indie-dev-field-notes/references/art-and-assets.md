# Art and assets

Art direction, the asset method, Blender, AI 3D, textures, looks, animation, rigging and free sources.

## 1. Art direction lessons (newest rulings win)
- **One art director, one look.** Code-drawn art made by many agents with no single director was rejected as "AI generated, unpolished, low quality" (2026-11-28, a 3D kart game). What worked: one art director; CC0 packs (KayKit, Kenney) restyled to one look; a fresh reviewer agent then said "AI-generated: no". Do not accept "a mix of old and new look".
- **The right art method depends on the game.** 2D stylised creatures can be code-drawn. A 3D world needs real models. Timeline of one owner's rulings: 2026-11-13 "no visuals by code, always GPT art" (puzzle game); 2026-11-21 "all art in code" (kart game); 2026-11-28 code art rejected, switch to CC0 packs; 2026-12-02 code-drawn art preferred for a 2D creature game; 2026-12-03 "mix": painted backgrounds allowed, creatures and animation stay code-drawn but much finer.
- **Process for a look change.** Freeze the old look with a git tag (`v2-final`), work on a branch (`v3-look`), and do no mass conversion until one target slice is approved (camera, one character, about 10 s of road, a hazard, a minimal HUD, lighting), shown as 2-3 stills and a clip.
- **Score a look against reference games with numbers** (character height as a share of the screen, shading, shadows, sky, HUD element count), not "looks good". Free packs reach clean cohesive low-poly, not top-studio fidelity. Say so.
- **Leftovers cause the "AI look" after a re-skin:** pixel-art icons in a smooth 3D game, stair-stepped streaks, square particles, stock pack names on characters, a stray serif font, flat unlit void past the world edge, an unfinished fail sequence. Audit every icon and particle after a style switch.
- **Pack rules:** CC0 only, verify each pack's licence, keep sources in a non-git `assets_src/` with a README. Retheme gameplay to fit the pack.
- **Camera.** A close 3/4 camera (about 50 degree fov, about 11% of screen height for karts) beat a chase camera because the chase made the hazard a side detail.
- **Style references are for principles only.** Never copy another game's assets, shapes or code. Verify a style with the developer before you build on it: an unapproved first style was rejected outright.
- **Evolution and creature design:** each stage gets its own body plan and silhouette, not swapped attachments; keep continuity through one face, paint colour and an old detail; family-friendly, no gore.
- **Never send an unverified style guess.** A cartoon project failed three times by copying a reference's rendering. Two references, two jobs: STYLE (how things are drawn) and IDENTITY (who the characters are). Measure the style: gridded zoom of reference frames, about 80 landmarks, side-by-side at identical scale. Line widths measured at 1080 px wide: contour about 4.6 px, features 3.6, thin 2.
- **Do not copy anything with unclear rights; keep identity corrections** (hair colour, skin tone) as cast rules in a cast-model folder.
- **Everything painted by agents needs a human taste check** before volume. Show one sample first. Procedural shading kits lost to hand-tuned textures ("original is much better"). Ask which textures a complaint means.
- Keep the juice, cut the clutter: celebratory pop-ups stay; static HUD clutter goes.
- Bloom subtle, lamps soft, glowing parts dimmed, white globes turned cream.

## 2. The asset method that works
1. A reference sheet first (turnaround, plain background, labelled cells; up to 9 props per sheet saves image quota).
2. A 1:1 model checked by silhouette IoU 0.95 or better from the sheet's camera, plus 3/4 views and close-ups.
3. A texture projected or painted from the sheet.
4. A side-by-side before the final style conversion.
- Fit bodies by measured landmarks. Fit uniform scale plus translation only. Identify views from image content, not grid position. Check that comparison cameras are not mirrored.
- Match the reference's detail level: count its plates, tufts, lobes and ornaments. Plants must be lush.
- A base-mesh re-rig beats visual-hull carving for quadrupeds (carving gave a doubled head).
- **Sand3D** (3D as Python over bpy) is a blockout tool for primitive props, not organic shapes. Its dataset meshes are too heavy to drop in; write small programs (a barrel took 224 tris in 14 lines).
- **Textures are authored, not projected.** Projecting a 2D sheet onto a non-identical 3D mesh gives splatter, leaks and broken faces. Use a paint spec painted by zone with sheet-sampled colours, symmetric by construction. Symmetry must not cost fidelity.
- Draw small features (nostril, eye) as one connected shape on one face. Exactly two eyes, each existing once in 3D.
- **Colour from rendered pixels, not sheet pixels:** lit sheet colours land darker and duller on side faces. Match hue and chroma first.
- Decals: symbols and logos are flush textures, never 3D geometry.
- Hair, plants and heraldry made from a sheet: hair planes with painted locks and alpha cut; plants as 9-12 separate items per image so each can be cut out.
- **Locked-base image edits** (portrait pipeline): every part is a masked edit of one clean base painting, never of a previous edit. Compositing separately generated heads and bodies failed. Restate identity (including skin tone) in every age prompt. Pack 9 head items or 4 outfits per image to stretch daily image caps.
- Starter kits: every asset must serve a game system or the roadmap ("no useless asset"). Build base kits of interchangeable parts, and make variants as recolours.

## 3. Blender (5.2, headless and live)
- Live through an MCP socket (only one agent may drive it) or headless `blender -b --factory-startup -t <threads> --python ...`. Extra agents always use headless.
- `materials.clear()` resets face material indices (every prop became one colour).
- `python -I` hides user site-packages.
- Linking a library .blend duplicates materials (`M_X.001`); remap them.
- EEVEE preview glass sparkle is noise.
- A global Blender lock (one at a time, fewer threads) when the user is on the machine.
- **Before calling a model done:** the asset-QA gate (z-fighting, floating parts, normals, non-manifold, UVs, weights, multi-angle sheets) plus the group-level float check.
- Z-fighting gate: no same-facing faces within 0.02 units may overlap. Embed joins at least 0.05 into the parent; stagger stacked planes by at least 0.1.
- Evidence tools must be readable and self-testing.
- Do not ship Blender code or the bpy module inside a game; a GPL tool is fine, a GPL brick in the wall is not.

## 4. AI 3D generation (what happened)
- **Hunyuan3D-2:** the free Space ran out of anonymous GPU quota after a few props. Local Hunyuan3D-2mini ran on 8 GB (Python 3.11, torch cu124, `transformers==4.46.3`, `diffusers==0.31.0`; newer versions break; about 100 s per prop). In game the results were "blobs": melted shapes, jagged colour zones. Clean hand rebuilds won. Gate used: IoU 0.95 or better on straight views, material agreement 0.70 or better. 147 hand rebuilds: 132 good, 15 redo.
- **Hi3D 1.0:** Linux only, flash-attn, shape only, attribution and revenue-cap licence.
- **TripoSR (MIT):** starting meshes, weaker than Hunyuan in a test.
- **Paid image-to-3D with commercial rights (Tripo):** raw exports are 0.6-4.9M triangles per figure, so spend no credits on retopology. Reduce locally in Blender to about 12k tris and keep the 2K texture. Generate only after a gate passes, in usefulness order. Several garments per generation if quality holds (prove it against a single-piece control). Only unique silhouettes; make variants as recolours. Stop at once on insufficient credits. Typical: about 30 sheet tasks for starter kits, about 4 tasks per unattended night.
- **Lesson:** image-to-3D gives starting shapes at best. What passed review was cleaned or rebuilt to the sheet. Shrubs from image-to-3D read as coarse flat planes; generate them with a code generator instead.
- AI-made asset sets (Scenario 3D collection, Pixel Art Atlas) carry the generators' terms. Use as placeholders only.
- Do not reword a prompt to slip past an image tool's safety filter. If it refuses, offer other routes.

## 5. Textures and materials
- **Deliberate pixel art,** not sampled noise: a limited named palette, solid regions, shading as connected intentional clusters, sharp edges, no isolated pixels, no muddy blends. Paint per UV face at exact coordinates. Paint at the reference's pixel size.
- **Never downscale pixel-art textures** (smeared UV faces, broke skins).
- **Colour maths:** mixing two hues in Oklab with chroma kept rotated orange through mauve and lavender. Render a swatch sheet of any colour resolver. "Brighter" means more chroma, not lightness. A hard hue/chroma gate beat blended quality weights (a khaki/olive ban).
- Seamless tiles: half-tile cross-fade. Gemini prompt that worked: "seamless tileable, flat straight-on (orthographic), evenly lit, NO baked shadows/highlights/vignette, tiles on all edges, no text".
- Roblox: built-in materials need UVs; painted textures go on `SurfaceAppearance`; flat SmoothPlastic looks plastic next to painterly references.
- Scanned materials suit tiling single surfaces (bark worked; forest floor and moss needed a hand pass; a rock was mush at 128 px). Photoreal moss: a separate material from rock, roughness 1.0, soft sheen, two masks (sharp for shading, blurred for height). A low-poly mesh with weak displacement looks like plastic; displacement 0.12 worked where 0.40 gave spikes.
- Texel density about 64 px per metre held for props. Texture flatten for scans: remove photo look, keep dyes, embroidery, seams and folds; painted copies in `<folder>_flat/`, originals untouched.
- Moss on the shaded (world-north) side, darker than lit bark, hue about 70-90, not sage.
- Material Maker (MIT) for tileable base textures.
- Never put another game's textures in a pack; check each pack's licence file.

## 6. PS1, pixel and cel looks
**PS1 recipe:** low internal resolution (about 480x270 to 640x360), nearest upscale at an integer scale; vertex snap to a coarse grid, mild; affine texture mapping, mild; 15-bit colour with a 4x4 Bayer dither; per-vertex lighting and dense fog; textures 64-256 px, nearest, no normal maps; a pixel-snapped camera. Use PS1/PS2 budgets with realistic proportions. No screen filters: the feel must come from low-poly models and small painted textures under modern lighting with subtle bloom.
**HD-2D and pixel sprites** (tried, then dropped): render 3D characters live as pixel sprites. Baked sheets looked too low at 12 fps. Realistic motion turns to mush at 50 px: add an exaggeration layer. Judge on the pixel render from every orbit angle. Outlines: a shared near-black on the shadow side, selective on the lit side.
**Cel-shaded look:** see the Unity look rules in `engines-and-platforms.md`.

## 7. Animation and mocap
- Free sources: CMU mocap, 100STYLE (CC BY), Quaternius Universal Animation Library and ActionForge (CC0), Mixamo (free in games, raw files not redistributable; needs an Adobe login), MotionBricks (Apache-2.0 code, NVIDIA Open Model weights; bundled sample clips are evaluation-only).
- Retarget through a humanoid rig so clips share across bodies. Styles come from clip sets or layers.
- Combat cues from Dark Souls: committed wind-up, active and recovery, weight classes, rolls, guard and parry, poise.
- Insects and odd beasts: fully procedural (legs reach for the ground, feet stay planted). Mammals: a real gait rhythm (mocap or keyed) plus procedural foot IK. Semi-procedural locomotion: analyse cycles for foot timing, blend gaits, adapt legs to steps.
- Player movement weight: momentum, gradual starts, stops and turns, foot planting.
- **Get the model right before any animation work.**
- **Animate in a review scene, not in the game:** neutral floor, fixed camera, concept art pinned in a corner, clip name and number on screen (1/23). Play every clip and list what looks off before fixing. Build in order: concept art as target, part by part, rig in a separate pass with cloth and braid bones, one clip at a time (idle, turn, walk, run, combat), secondary motion, one FBX export.

## 8. Rigging and hair
- Proportion fitting without bone rotation (no candy-wrapper twist): find standard humanoid bones by name, re-bake rest joints and skinned meshes with smooth per-bone maps.
- Validate rigs with deformation stress tests, weights checked, engine skeleton exported. Academic-only rig datasets (TailorRig) cannot ship.
- Hair cards from AI (HairDeck) were rejected: gated models, Linux and CUDA only, anime output. Keep the idea of spring-bone chains on hair cards.
- Hide body parts under garments with a per-vertex hide value and a blend shape on the under-layer, switched on when the outer garment is worn.

## 9. Free asset sources and rules
- **Quaternius** (CC0 packs; Bestiary under its own free licence, no resale), **Kenney, ambientCG, Poly Haven** (CC0), **KayKit** (CC0). Use as placeholders, greybox, animation sources and checklists.
- **Megascans on Fab:** the Fab Standard Licence allows use in a game in any engine inside a larger project, not resold alone. Convert every asset to the current art bible before it enters a map. Do not reuse an old conversion made for a retired style.
- **Sand3D dataset:** CC-BY-4.0 per object; keep each object's attribution.
- **A dataset index** (codepawl asset-index) can be an internal search table: ship only rows flagged redistributable; do not run its scripts unread.
- Every third-party file copied into a project goes under a ThirdParty folder with its licence file next to it and a row in an asset catalogue.
- **Unknown source means do not use.** GLBs with no licence metadata were rejected.
- Banners and heraldry: where lore describes a banner, follow it; draw undescribed ones from the bearer's lore and mark them NEW in a DRAFT file for approval.
- See `links.md` for every library, with licence and verdict.

## 10. Image tools used by agents
See `ai-agents-and-tools.md` for the Codex and Gemini image details.

