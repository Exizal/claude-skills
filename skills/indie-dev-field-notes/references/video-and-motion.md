# Video and motion

Code-made short videos, trailers, music videos, cartoon animation and social content.

## 1. Free stack for code-made video
- Node, headless Chrome (puppeteer) or Edge, ffmpeg, three.js or p5.js, Kokoro TTS (local). No paid API is needed if you avoid keyed services (Higgsfield, Runway, Seedance, fal, ElevenLabs, Gemini TTS).
- A real in-game or Blender capture plus motion graphics over it also works.
- Rendering 4K60 locally is heavy (one project needed about 23 GB RAM); analysis tools may download about 4 GB of models.
- Windows Task Scheduler can run a hidden tick (`node run.js tick` every 15 min) to post due items and collect insights. Use official APIs only; some comment endpoints return empty until a permission is enabled.

## 2. Pipelines and repos worth studying (see `links.md` for licences)
- **lemo-opuscar:** director, technique and styleboard docs, then a frame-by-frame render. Code MIT; its style docs are CC BY-NC (write your own). Use local TTS; skip the styles that need image generators.
- **mg-styles-15:** 15 ten-second motion-design films with prompt, style notes and full source (MIT). Reusable for 10-second clips and stings.
- **pdoom-video** (MIT, code only, not the song): timeline, post-processing (bloom, grain) and beat sync. **PDoomVideo**: painterly p5.brush look, no licence (study only).
- **ClaudeAnimationBase** (MIT): hand-painted cartoon starter with 31 emotions. Draw your own character.
- **awesome-opus5-5-videos** (MIT) and **awesome-claude-5-5-videos** (CC BY 4.0): prompt libraries and style research. Check each prompt for paid services and credit authors.
- **opus-video-prompts:** no licence; study the storyboard-first idea and its "banned effects list".
- **glsl-studies** (MIT, 454 shader studies): use it for volumetrics rather than faking fog.
- **three.js r169 gotcha:** `material.envMapIntensity` is ignored with `scene.environment`; set `envMap` explicitly.
- **Archive footage and music:** the Internet Archive's Prelinger and 78rpm collections via archive.org's API. Check each item's rights. Do not ship 78rpm recordings (US recordings are free only from 1925 or earlier); perform pre-1930 compositions fresh.
- **Normal maps for 2D pixel sprites:** spritefusion-sprite-normals CLI (MIT, local only; skip its hosted site).

## 3. Method lessons
- **Treatment first,** then a directing guide, then render. An independent reviewer that did not make the film scores it against a jury rubric before the owner sees it.
- **Measure, do not guess.** Matching a reference style worked only after gridded zoom of reference frames, about 80 landmarks, and a side-by-side at identical scale. Never send work that has not passed a side-by-side.
- **Pipeline for a hand-drawn look:** Python to SVG (one `ink()` function, never SVG stroke), rsvg-convert, Pillow and NumPy, ffmpeg, with approval gates: script, design sheet, shot list with a contact sheet, then render.
- **When code-only motion cannot match a reference,** local free AI animation (ComfyUI with Wan 2.2 TI2V-5B) plus image generation for keyframes was approved for one project: 98 s from 37 clips plus captions and score. Re-render a flickering shot by deleting the clip, changing the seed, and rerunning the batch.
- **Choose-one formats** (doors, planets, birth months): open with all options visible side by side for about 12 s with a countdown; about 18 s per option (arrive, breathe, 3 narrated beats, a visible twist, a survival-chance meter); end on a results grid and a comment question. Slow pacing. Every option unique, never palette swaps. At least one survivable.
- **Animate in a review scene** (see `art-and-assets.md`).
- **Blender character from concept art with an agent** (a shared workflow): concept art as target, part by part, separate rig pass, one clip at a time, secondary motion, a review scene, one FBX.
- **Photoreal rock and moss from one reference:** top-down flat base, derive roughness, AO, normal and 16-bit displacement, pull a moss mask from colour; moss is its own material; use a dense mesh with real displacement; two masks.

## 4. The slop verdict (2026-11-30)
- Volume, reusable templates, primitive 3D people (box and capsule) and one TTS voice read as **slop** to the owner. About 3 posts a day from one kit saw views fall to about 130-150. Stats did not override the taste verdict: a generator that recombined 23 environments about 140 times had the best numbers and was still rejected as palette swaps.
- Diagnose which layer failed (look, voice, writing, templating) before you propose anything.
- New cadence: fewer, much better; one every 1-2 days, hand-built. Review a pilot of each format before any batch. Approve only what is watched: show short rendered clips, never concept menus. Batch only when each item is hand-reviewed.
- Direction after the verdict: real science content (astronomy, lesser-known facts, captions and music, no voice), then mysteries explained scientifically, and a second account for engagement formats in the same 3D style, fully fantasy from episode 35.
- Tool permissions are per project: one cartoon project allowed local ComfyUI and Codex images (2026-12-01); the social accounts still disallowed Blender, AI images and paid tools. Never assume approval carries over.

