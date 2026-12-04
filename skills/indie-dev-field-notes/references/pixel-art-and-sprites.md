# Pixel art and sprites (AI generation, cleanup, QA, fake 3D)

Studied 2026-12-05 from aldegad/sprite-gen, gamedev-skills create-game-assets, danielwh2/sprite-stacking, siliconjungle/shapeshift-labs-ink-studio, trinity-works/frostwind (incl. its notes on pixel-art tutorials) and lemo-opuscar's pixel-rpg style guide. Numbers are the authors' measurements; re-check on your own art.

**The rule under all of it:** let an image model (or an artist) make the picture, and let deterministic scripts do everything after: key out, cut, snap to a grid, quantise, align, pack, and measure. An LLM should write tables, prompts and checks, not freehand pixels. "Nothing is drawn that can be derived; nothing is chosen that can be measured; nothing is claimed that cannot be checked." (frostwind)

## 1. Lock the frame before any asset
- Fix the technical frame first: native canvas (e.g. 320x180 shown x6 to 1080p, or 480x270 x4), sprite height, pixels per unit, view angle, palette size.
- **One scale authority.** frostwind: player = 26 px = 1.70 m, everything else derived from that constant (a 1.18 m deer = 20 px). Never size things from the window.
- Name the look with concrete properties (outline yes/no, ramp length, light direction, dither yes/no), not artist names.
- Approve ONE visual target (the "seed"). Make every family from that seed. **Edit from the approved seed, never from the last output** (drift), and change one variable per pass.

## 2. Prompting an image model for sprites
- Block order: ROLE/PURPOSE, SUBJECT, VIEW, ART DIRECTION, GAME-SCALE READ, TECHNICAL OUTPUT, LOCKS, EXCLUDE (text, labels, mock-up frames, scenery, duplicates, cropped edges, signatures).
- Say a thing once. If a tool option already sets "facing right", do not repeat or contradict it in prose.
- Sheets: "exactly COLS x ROWS figures, full body per cell, shoe soles fully visible, identical size and foot line, flat key background, no grid lines, labels or numbers". Generators crop top-row feet unless told.
- Request a whole animation as ONE strip with the seed attached, not frame by frame.
- Text in generated images comes out as near-letters: keep all text code-native.

## 3. Chroma key and cleanup (sprite-gen rules)
- **Pick the key away from the subject's main hue.** Pink, purple, red or warm subjects: green `#00FF00`. Green, teal or olive subjects: magenta. Blue subjects: never a cyan/blue key. Keep the key far from wispy effect colours.
- Generators do not paint the pure key colour (green comes back near `(8,162,24)`), so detect the painted border colour instead of assuming it.
- Unmix the anti-aliased fringe into despilled RGB + partial alpha (keeps hair and 1 px outlines) instead of peeling edge pixels.
- **Never generate on white/cream and flood-fill:** trapped background pockets stay opaque and light clothing gets holes.
- Cut frames by component centroid, not equal-width slices. Drop debris smaller than ~30% of the main figure that touches a cell border. Empty cell = regenerate the sheet.
- Normalise every frame of a character to one target height and one baseline; align by **foot centroid** (bottom 20% of alpha), not bbox centre, or arms reaching out make the body jitter and mirrored flips pivot wrongly.
- Reject a frame with fewer used pixels than `ceil(sqrt(cellW*cellH))` (half that for effects).

## 4. Real pixel grids
- AI "pixel art" is not on a grid: blocks wobble, edges anti-alias, the lattice drifts. Fix it: measure one grid per subject across all frames (consensus), resample with a centroid method that keeps 1 px dark outlines (nearest drops off-grid outline pixels; Lanczos blurs), quantise to a fixed palette (e.g. 48 colours), no non-integer resampling afterwards.
- No mipmaps, nearest filtering, integer camera scale (`imageSmoothingEnabled=false`, CSS `image-rendering: pixelated`; Godot `default_texture_filter = Nearest` + snap 2D transforms; Unity Point filter, consistent PPU).
- Tiles: pad/extrude 1-2 px and test a 3x3 repeat. Block-compressed textures need sizes that are multiples of 4. Normal/data maps are not sRGB.
- Pixel-art 3D post (Noxe pipeline): render at output/pixelSize, ortho camera 45 deg azimuth / 30 deg elevation, snap the camera to whole pixels every frame, outline from depth, Bayer or OKLab palette quantise, nearest upscale.

## 5. Animation frames (what survives generation)
- **4 frames is the stable default** for idle (4 fps loop), attack (8 fps, one-shot), jump (8 fps), wave (6 fps). 6 is the upper edge for humanoid one-shots. 8 only for compact mascots or locomotion that passes QA. 9-12 frames from a generator gave duplicate bodies, empty frames and failed extraction.
- Walk/run are experimental from generators (they need exact foot-contact alternation); label them so until motion QA passes.
- End-pose one-shots end held on the ground or final form (death prone, land crouch, cast with raised implement). Ask for a 0.4 s hold.
- **Motion QA is blocking:** build a contact sheet and a GIF per state and watch the loop. Check every humanoid frame for drifting knees/elbows, extra limbs and limb-length change. The loop seam (last to first) must not jump. On failure regenerate the row; never "repair" motion by hand-retiming.
- Hand-animation craft (frostwind's tutorial notes): pose-to-pose; one driver with followers (head leads, body 1 frame later, weapon more lag, bag most lag + overshoot: two numbers per appendage, lag frames and overshoot). Idle 4 frames doubled to 8 at ~75 ms. Run 4 frames (low, mid, high, mid); far leg one ramp step darker than the near leg.

## 6. Pixel craft rules that keep coming back
- Silhouette first, by volume. Make 10-20 silhouettes, discard weak ones, never rescue one.
- Two values carry a design; keep value count small. Shade as a separate layer over flat colour; pick ONE light direction and hold it; shading stays inside the silhouette; rim light sparingly.
- 3-6 rung ramps, hue-shifted (cool deep shadows, warm highlights). A palette is a floor, not a ceiling; a scene uses a locked subset (frostwind: 55 colours total, 40-42 per scene).
- A surface paints ONE tone. A second state (wet, slip face) is a rim at the edge that causes it, not a scattered second colour. Measured: area-wet hollows put 20% of a floor on a second colour, rims only 6%. "When true state and a quiet frame conflict, the frame wins."
- Buildings: show three faces (top lightest, side darkest, front middle) or it reads as a rectangle; roof 1-2 px wider than the walls with a darker eave row; windows on a bay rhythm; openings recessed 1-2 px; glazing is a lit warm rung, not a black hole; doors sized against the player.
- Curves: force non-increasing run lengths (4,3,2,2,1,1); naive rounding gives ragged 1,2,1,1,2. Exposed slopes only 1:0, 1:2, 2:1.
- Outlines everywhere spend the dark rung and flatten objects; outline selectively and check against light, dark and moving backgrounds.
- Common readability traps (pixel-rpg guide): a hair dome reads as a helmet (use 2-3 spikes), pale clothing reads as skin, a dark plank door reads as a jail.

## 7. Measured QA gates for a pixel PNG (re-implementable in ~300 lines)
From ink-studio; measure at the picture's own pixel size, background removed (flood fill from the frame edge), luminance `0.299R+0.587G+0.114B`.

| Check | Definition | Fail / target |
|---|---|---|
| Values | split content luminance range into thirds | FLAT if range < 90/255; ONE TONE if one third > 72%; TWO TONES if one third < 8% |
| Stray | pixel with 0 of 8 neighbours the same colour | target <= 2% (reference median 1.2%) |
| Specks | pixels in same-colour clusters of <= 3 px | target <= 7% |
| Flat | pixel whose 8 neighbours are all its colour | target >= 25% (big flat clusters are good) |
| Fine | share of spectral power in the high-frequency half (32x32 Hann patches) | target <= 0.21 |
| Edges | adjacent pairs differing in luminance by > 0.125 | floor >= 6% |
| Spread | 95th minus 5th percentile luminance | floor >= 0.45 |
| Cool | hue of darkest 20% vs lightest 20% relative to blue | positive = cool shadows, warm lights (hue shift present) |
| Jaggies | staircase steps whose run lengths differ by >= 2 | reference 13% |
| Doubles | L-shaped inside corners on 1 px dark lines | reference 3.2% |
| Banding | 1 px middle-tone ribbon between darker and lighter tones, >= 3 px long | reference 2.4% |
| Pillow | rim darker than interior on every side regardless of light | reference 0 |
| Shimmer | pixels that go A,B,A over three frames of a smooth camera move | should be ~0 |

- Output a dimmed map with coloured marks (orphans red, doubles magenta, jaggies yellow, banding cyan) so a person or agent can fix a region.
- Keep named exceptions in the fixtures, so lowering a lint count cannot delete the drawing's strongest accents.
- Simpler gate (gamedev-skills `asset_report.py`): `--expect-size 64x64 --require-alpha --max-colors 48`. `--require-alpha` catches the fake checkerboard "transparency" generators love.
- Judge at three distances: thumbnail/native, working zoom, and in the real scene. A shader that fails to compile draws nothing while every colour test still passes, so also print the distinct colour count; a sudden fall means a pass broke.

## 8. Sprite stacking (fake 3D from slices)
danielwh2/sprite-stacking (MIT): four orthographic views (TOP, SIDE, FRONT, BACK) are carved into a strip of horizontal slices (the visual hull).
- Render loop per slice z, ground first: rotate about `((w-1)*0.5, (h-1)*0.5)` (using `floor(w/2)` wobbles at 90/180/270 deg), scale y by `squash` (0.75 for angled top-down; = sin(elevation)), lift by `z*spacing` (1.0; = cos(elevation)), nearest filter. Keep motion in float screen pixels and snap once at the final blit with an integer scale.
- Outline ONCE on the finished stack (render at 1x, trace alpha, upscale). Per-slice outlines give seams and speckle.
- Y-sort whole stacks by their ground point; never interleave two objects' slices. Bake static stacks to plain sprites at load (200 trees x 30 slices = 6,000 draws per frame otherwise).
- Density by the closest camera shot, not file size: chunky 15-20 slices (~25x48 px, shown 8-10x), hi-bit 26-44, showcase 36-56 at 4-6x, hero 40-64. "A 50 px hull enlarged to 450 px still has 50 px of design."
- Carving traps: cavities hidden in all four silhouettes fill in; background gaps must reach the view's edge; 1 px parts blink as the stack turns (draw them >= 2 px wide); protrusions carve a ledge along the whole wall; centre the object or it orbits.
- 4-view sheet prompt: one row TOP, SIDE (front points left), FRONT, BACK on flat white, identical scale, strictly orthographic, 3-tone hue-shifted shading, 1 px dark outline, no anti-aliasing, no shadows, no text.
- Shadows: vehicles = footprint at z=0 offset (+2,+3); tall props = slices projected along the sun with Bayer 4x4 dithered edges, not an oval.
- Sway: `sin(t*freq - z*wave + phase) * amp * (z/(n-1))^2` (base pinned). Spheres: `R_z = R_xy*sqrt(1-squash^2)/spacing`.
- Done when: subject, facing and action read unlabelled at phone width; no stripes or dark speckle at 45 deg; watched at every angle, not four.

## 9. Engine import
- Export an atlas + Aseprite-style JSON (frames, tags, per-frame durations) or a manifest with `frame_layout`; the runtime reads the manifest instead of guessing the grid from alpha. Loop policy lives in the manifest.
- Phaser: `this.load.aseprite('hero','sheet.png','sheet.json'); this.anims.createFromAseprite('hero')`.
- One-shot moves can carry root motion (take-off, apex, landing) in a sidecar for game physics.
- Record provenance per asset: source, tool/model, prompt, licence, date, edits, and whether it was pre-generated or generated live (store AI-disclosure forms ask). "Free", "royalty-free" or "model-generated" is not a licence. Attribution must survive atlas packing.
