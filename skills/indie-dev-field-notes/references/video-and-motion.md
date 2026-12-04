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

## 5. The render contract: a frame is a pure function of t (added 2026-12-05)
Studied from openfilm's SPEC 0.1, lemo-opuscar's technique notes, ClaudeAnimationBase and mg-styles-15. All four converge on the same contract.
- Each shot is a web page exposing `frame(t)` / `render(t)` plus a duration and a ready flag. **Same t = same picture**, in any order, on any worker. Never accumulate state across calls (`x += v`); compute from t, or precompute in `ready`.
- No `Date.now`, no unseeded `Math.random` (hash of an index or a seeded mulberry), no CSS transitions (they depend on history), no own animation loop while a host drives the clock. GSAP: `fromTo` with explicit start and end (`to`/`from` record whatever was on screen). Other libraries are driven by t (`timeline.seek(t)`, `p5.redraw()`, `video.currentTime` + await `seeked`).
- "Boil" (hand-drawn jitter) reseeds about 12 times a second, with a seed per element so one moving element does not re-roll everything drawn after it.
- Animate on twos (12 fps) for pixel or stop-motion looks, but keep camera and light smooth every frame: a stepped camera reads as lag.
- Capture gotchas: WebGL needs `preserveDrawingBuffer: true`; wait for the GPU before saying a frame is done (read one pixel or poll a fence; `gl.finish()` does not wait in Chromium); load each font face explicitly (`document.fonts.load('700 64px X')`), not just `fonts.ready`; lay out from `innerWidth x innerHeight` so 9:16 and 16:9 both work; text that follows a camera keeps one font size and scales by transform.
- Grain, encoding and loudness happen in ffmpeg, not in the page (drawn grain makes frames incompressible). JPEG screenshots and one browser per worker make capture fast. A path-traced frame takes several seeded samples inside `frame(t)` and averages them as light before tone mapping.
- Sound is never inside a page: each sound is a clip placed at a film time; beats, onsets and word timings are precomputed data files. Captions are WebVTT beside the audio, not drawn into frames.
- Editing etiquette when a person also edits: re-read the timeline file right before editing, change only what you mean, never re-encode or crop media into new files (trim with `#t=in,out`, crop with CSS), put new versions in a new timeline folder, never overwrite the main one, keep one shot per page.
- Do not run `npx some-tool@latest` installers without the owner's OK; they fetch and run new code.

## 6. Timing: model the viewer (ClaudeAnimationBase)
Models fail at timing: everything at one brisk speed, events stacked, moments over before they are understood.
- For each shot, write the READS: an ordered list of what the viewer must understand, each with a start and end time. One read at a time: cause, then reaction, in sequence, not overlapped.
- Fast actions, slow meanings: anticipation tells the eye where to look, a hold afterwards lets it land. Lead the eye first (the character looks at it, the camera moves to it).
- Shot length is set by its reads. Count frames: at 24 fps a read lasting a few frames, or sharing frames with another read, is missed. Worked example: an ending crammed into 1.3 s was not understood; the fixed version used wind-up 0.15 s, flight 0.8 s, payoff 0.45 s with nothing competing, reaction 0.6 s, new action 0.45 s, answer 0.4 s, hold + iris 1.2 s.
- No text to tell the story (a sign saying "I'm lost" is the classic failure); show behaviour, use painted marks (! ? sweat, hearts) for reactions.
- Every shot has an event (something changes from first to last frame); every seam gets a designed transition; props arrive on arcs, never pop in; nothing is ever fully still.
- Animation principles that also drive game feel: anticipation, squash and stretch keeping volume, slow-in/slow-out (never a plain lerp), arcs, overlapping action (eyes lead, body follows, appendages settle last), no twinning (offset paired limbs and crowds), exaggeration, readable key poses before in-betweens.
- Shoulder rig tip: abduct, then flex (the reverse crosses the arms into an X); do not outline the part of an arm that overlaps the torso.

## 7. Directing and review loop
- Judge in this order: sound, rhythm, camera, directing. Defaults: 30-60 s, 1080p, 24 fps, -14 LUFS.
- Before drawing: one subject, one goal, one turn; a hook in the first 3 s (never more than 0.3 s of black at the start); the hero moment at 60-75% of the runtime; an ending that rhymes with the opening; hold the end frame 0.8-1.2 s with micro-motion. Write a treatment with a shot list (framing, move, duration and WHY) and a cue map.
- Prove the look with real code (a model sheet and two style frames) before animating.
- At least 4 different camera moves and one signature shot; subject >= 1/3 of frame height at key moments; transitions designed inside the medium, not default fades.
- Signature features must be checkable: give a bezier (`cubic-bezier(0.34,1.56,0.64,1)`) and a 2-4 frame stagger, not "bouncy". Write the creative seed beat by beat in seconds with 3-6 hex colours.
- **Review at three zoom levels:** a contact sheet every 0.5-2 s (shape of the whole piece), strips of EVERY frame around key actions and transitions, full-resolution crops of faces, hands and contacts. Check pops, snaps, constant speed, feet on the ground, held things touching hands, first and last 0.5 s of each shot, white flashes and black frames. Finish with ffmpeg `ebur128`, `blackdetect` and ASR on the final mix, then watch once at full speed with sound.
- **Separate jury:** a reviewer session that did not make the film scores 1-10 on style fidelity, concept, motion craft, design/typography, finish, sound sync and technical quality (5 = student, 6 = template, 7 = pro, 8 = high-end agency; "most first renders deserve 5-7, do not inflate"), then lists 5-10 fixes ordered by impact, each with timecode, problem, why and a numeric how-to. Revise from a saved copy, never regress listed strengths. Original films needed two review rounds.
- "Not the demo again": compare your treatment with the tool's demo; at least 4 of 6 (structure, opening, signature shot, camera path, score shape, ending) must differ.
- Most common failures: subject too small or at the edge, too dark or colour on same colour, subtitles over the subject, a gag too fast to read, blank frames in transitions, an effect not tracking its subject after a camera move.
- Measuring visual QA (vork rules, useful for any render): compare positions per frame, never across a contact sheet (57% across a two-column sheet's right frame = 78% of the sheet); check that a face beside a red neon sign actually reads red on that side by cropping and measuring; script a contact audit (planted feet stay put, held props move with the hand, nothing passes through anything). "A script finds sliding feet that a contact sheet hides."
- Licences: lemo-opuscar's docs are CC BY-NC (write your own text); openfilm, ClaudeAnimationBase and mg-styles-15 are MIT. ClaudeAnimationBase's mascot belongs to Anthropic: draw your own character for products.

