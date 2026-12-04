# Shaders and VFX (GLSL, WebGL2, particles, hit feel)

Studied 2026-12-05 from gokayfem/glsl-studies (prompt.md, AGENTS.md, wind module, three shaders), gokayfem/shader-skills (workflow, pipeline, frame budgets), patch-gg/pixelfx, three.quarks and the MengTo combat-VFX skills. Benchmarks in glsl-studies ran on an Apple M4; phones are much slower, so profile on a real mid-range phone.

## 1. Workflow for a new shader
1. **Target:** write subject, camera, forms, materials, light and motion in one short block.
2. **Route:** look for an existing study first (glsl-studies has 454 MIT shaders), then pick the model: 2D distance fields, SDF raymarch, heightfield march or volume integration.
3. **First image fast:** coordinates, background, ONE primitive, ONE light. Then debug views.
4. **Refine in this order:** proportions, composition, material separation, lighting, atmosphere, colour, anti-aliasing, performance. "Do not add noise to hide weak structure."
5. **Check:** compile, run the QA gates below, look at the pictures. Report which example you started from, what you changed and how it was checked.
- Debug switch: `#define DEBUG_MODE 0` with 1 distance, 2 normals, 3 ids, 4 steps, 5 masks, 6 lighting terms. Inspect fields, not guesses.

## 2. Contracts that keep shaders portable
- **WebGL2 standalone:** `#version 300 es`, `precision highp float; precision highp int;`, no external textures. Uniforms `uResolution`, `uTime`; the shader must render a balanced frame with only `uResolution` set.
- **Shadertoy:** no `#version`, no custom uniforms, no `gl_FragColor`/`texture2D`/`iGlobalTime`, no `?:` on structs, float literals everywhere (`2.0*PI`).
- Coordinates: `uv = (2.0*fragCoord - iResolution.xy)/iResolution.y` (one pixel = `2.0/iResolution.y`). Scene contract `vec2 map(vec3 p)` returns (distance, materialId).
- Test modes worth copying: hero, macro close-up, grazing light, backlit, and neutral grayscale where R == G == B exactly.

## 3. Bugs that bite every agent
- **No `fract(sin(x)*43758.5453)` hashes:** results differ per GPU. Use integer hashes (PCG, or `p.x*1597334677u ^ p.y*3812015801u`).
- `pow(negative, y)` is NaN in GLSL ES 3.00 (black rings on some GPUs): write `d*d`, and `pow(max(x,1e-6), y)`.
- Guard every NaN source: `atan(0,0)`, `sqrt` of negatives, `normalize(vec3(0))`. Keep `dFdx`/`fwidth` out of non-uniform branches and loops.
- Tetrahedral normals: `const vec2 k = vec2(1,-1); normalize(k.xyy*map(p+k.xyy*e) + ...)`. Do not multiply by e a second time (eps squared underflows). Use `e = 0.0005*t`.
- Concentric depth rings: keep `minStep < 0.5*hitThreshold`; step factor 0.30-0.55 on displaced SDFs; 4-5 bisection steps after a crossing. If a deformation breaks the distance bound, divide the distance or lower the step scale.
- Soft shadows: the triangulated version bands into zebra stripes on non-exact SDFs. Use `res = min(res, k*h/t)` with normal bias `p + N*0.014`, `tMin 0.025`, `t += max(h, 0.015)`; k 8 soft, 32 crisp.
- Procedural sparks must stay inside their grid cell, or check the 2x2/3x3 neighbour cells, or they clip at cell borders.
- **Seamless loops:** `float phase = fract(uTime/3.0);` and only integer harmonics `sin(n*TAU*phase)`.
- Smooth-union radius larger than the feature scale makes mushy shapes.

## 4. Light and colour pipeline
- Light in linear space: decode picked sRGB colours, add light, exposure, tonemap per AA sample, average, encode to sRGB ONCE, then dither. A washed-out low-contrast image usually means double encoding.
- Tonemapper: AgX default for 3D, glows and volumes; Neutral for 2D or palette-faithful art; ACES is darker (raise exposure ~1.6x).
- Albedo 0.05-0.7 linear (snow ~0.85, charcoal 0.04): brighten the lights, not the albedo. Warm key, cool fill, bounce = ground colour. AO darkens the fill, never the sun.
- Colour temperatures: 1800 K candle, 3200 K tungsten, 5500 K sun, 6500 K overcast, 10000 K blue sky. Mix colours in Oklab.
- Fog must use the sky colour, or distant objects go grey against a blue sky. Clamp the aerial-perspective direction at the horizon: `normalize(vec3(rd.x, max(rd.y, 0.02), rd.z))`.
- Keep exposure inside limits: under 2% pure black, under 1% clipped. Use a non-black "ink" for darks and clamp final colour to about 0.025-0.975 on stylised VFX.

## 5. Performance rules (keep only measured wins)
- **Biggest lever: no large local arrays** (`vec3 S[81]`). Keep the top few winners in scalars and recompute neighbours: 2.01x faster.
- Clip the ray to analytic bounds (box, sphere, plane) before marching. Empty-space steps are the most common cost.
- Exact lower-bound pruning before expensive geometry: inner 3x3 Voronoi first, then prune the outer ring (1.23x); a bounding-box test before a Bezier solver (1.06-1.37x).
- Split a distance-only SDF from the shading path: only the final hit needs IDs, UVs and tangents (1.17x).
- Centre-first neighbour order; early exits; reuse `floor(p)` and `p - i` instead of `fract`.
- Reverted as useless or harmful: hand-rewritten `exp`/`pow`, micro ALU tweaks, skipping runner-up distances, `m++` inside a branch. Skip `smin(a,b,k)` only when `b >= a + k`.
- Volumes: 48-64 steps (16-24 on phones, half resolution), smooth density fade at the bounds, exit at transmittance < 0.02, perspective-scaled step `dt = base + scale*t`, jitter under 0.35*dt (coarse dithering makes halftone stipple).
- **Benchmark honestly:** baseline and candidate on the same harness, one GPU job at a time, one warm-up + 3 timed runs, record median AND p95 frame times. Accept only bit-exact output or PSNR >= 65 dB, and look at any case with a max pixel difference above 10.
- Frame budgets: 16.67 ms at 60 Hz, 33.33 ms at 30 Hz. Measure a repeatable camera path including the first turn; a still FPS number hides hitches.
- Dynamic resolution (shader-skills): if GPU time leaves a 9.8-13.6 ms band, set the pixel multiplier to `11.7/measured_ms`, clamped 0.5-1.7; under load drop pixels first, then draw distance. Without GPU timers, step down after 3 reports under 28 fps or 2 under 14 fps, and cap DPR at 1 at the last step.
- Light shafts at half width AND height (one march per 4 pixels), bloom through 6 smaller targets, bake static shadows once, prewarm pipelines before a predictable effect burst.

## 6. QA gate for a shader
1. `glslangValidator -S frag file.glsl` exits 0.
2. Headless WebGL2 render in every mode: no link or runtime errors, no NaN pixels, under 2% black, under 1% clipped, grayscale mode strictly R == G == B; loops export a 12-frame 3 s cycle with visible motion.
3. Look at the hero image and a QA sheet. Reject banding, stipple, clipped framing, washed-out macros and flat plastic shading.
- A shader can unit-test itself: render a small target where every pixel writes booleans into RGBA (all 255 = pass), and run a negative control by flipping one expected value.
- Keep attribution: glsl-studies is MIT but lists adapted snippets (Hoskins hash, Quilez SDFs, Narkowicz ACES, Jimenez IGN) in THIRD_PARTY_NOTICES.md; carry those notices when you reuse them.

## 7. Wind on anything (shader-only)
- Bend and twist about one straight attachment axis; points behind the attachment stay fixed. Transform normals with the inverse-transpose Jacobian.
- For raymarched shapes, map the sample point back to its rest position and evaluate the ORIGINAL field there, so texture stays attached. Reduce the march step conservatively on primary and shadow rays.
- Share a travelling gust across many instances by hashing a persistent integer id (not the draw index); gust speed = wavelength / period. Wrap the clock on the CPU before float precision runs out.

## 8. Game VFX (2D and 3D)
- **A hit needs a body (pixelfx):** wind-up (the character moves before the effect starts), release on a pose change, freeze on contact 0.03-0.2 s (heavier = longer, freeze EVERYTHING), recovery, ~2 px shake. An effect alone looks like a sticker.
- Quality bar: lines and light, not fills (1 px rims, trails, sparks; white-hot core, tinted middle, deep colour only in shadow); a big soft light pool + tight hot core; translucent smoke (never a dithered checkerboard); sparks stretch with speed and bounce; fire rises, cools, becomes smoke; fast attack, slow release (hits 0.3-0.8 s, big effects linger 2-4 s); one focal point that reads at 1x; under 2 ms per frame.
- Troubleshooting: mushy at 1x = fewer colours, bigger shapes; floaty = fast-in slow-out easing + a 1-2 frame white hero frame; stiff = vary size/speed/delay/life per particle; washed out = darker edge steps, white only for the hottest core; one-shot pops off = shrink or dither out before the end.
- Method: write 3-5 genuinely different drafts, render all, fix the worst thing, at least 3 rounds, compare side by side with a reference at the same on-screen size. One-shot prompts make mediocre effects.
- Element language (MengTo combat skills): grow effects from a physical rule, not a texture on a shape. Fire rises with buoyancy (slow at the root, stretching upward); frost grows as a branching tree with barbs; lightning is trees of strips with a fine white core; water refracts and rings.
- Additive glow baked into a sprite sheet reads correctly only on dark scenes; on bright scenes recolour it or draw it on a dark layer.
- Particles in three.js: see `web-3d.md` (three.quarks, mobile profile). Game-feel numbers (shake, hit-stop tiers): see `prototyping-and-game-feel.md`.
- Accessibility: at most 3 flashes per second (WCAG 2.3.1), a reduce-flashing toggle, a 100% white frame reads as a blank frame (cap a flash at ~60%).
