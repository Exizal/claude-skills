# Web design without the AI look (landing pages, game pages, docs sites)

Studied 2026-12-05 from heydamir/unslop (CC BY 4.0: this file adapts its passes and tokens; credit "unslop by Damir Sokolovsky @heydamir"), Leonxlnx/taste-skill (MIT, `design-taste-frontend` v2.5.1) and MengTo's no-ai-design-slop / design-first-ui-prompting skills (MIT). The two big rulebooks disagree in places (fonts, centring); where they do, this file says so.

## 1. What "slop" is
- Slop = richness spread over the chrome (backgrounds, buttons, borders, labels). Craft = quiet chrome plus richness in ONE or TWO "moments" (a rendered object, a real chart, the game's key art).
- **Template check:** swap the product name for another. If the page still fits, push the direction harder.
- **Removal test (MengTo):** name the element, state its job, remove it in your head. If clarity improves and nothing is lost, delete it. Fixes are usually deletions and tighter tokens, not new effects.
- Judge the visible result, never guess whether AI made it. No technique is slop by itself; a choice is suspect when it could be pasted into an unrelated product, repeats a familiar generated pattern, says nothing about state or action, or competes with content.

## 2. Process
1. Look at the page (screenshot at 1440 and 390 wide).
2. Audit against the signs list (section 9).
3. Write a five-line DIRECTION and get it approved: Product (one plain sentence) / Character (2-3 concrete words; banned: clean, modern, sleek, minimal, premium) / World (the place or material the product belongs to: sets the neutral tint, accent and visual) / Moments (1-2 rich places) / Signature (ONE small detail, e.g. a live status dot or keycaps).
4. Write ALL copy before layout: headline length decides type size and position.
5. Run the passes in order across the whole page: spacing, colour, icons, copy, type, layout, details, visuals, motion.
6. Re-render and check at 1440, 1024, 768 and 390. At most three render rounds per run.

## 3. Spacing and layout
- 4 px grid for every margin, padding, gap and fixed height. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Kill one-offs like `mt-[13px]`.
- Same thing, same size: list rows one height, sibling cards one padding. Space inside a group < space between groups.
- Padding by density: compact panels ~16, cards 20-32 (never under 24 on a landing page), page edges 24-32 (desktop gutter up to 80). Sections 64-128 apart on landing pages.
- Row heights: 32 compact, 36 default, 40-44 touch; tap targets >= 44 px.
- One content width (`min(100% - 2*gutter, 1280px)`), equal left and right edges. Text left-aligned; centre only 1-2 short lines.
- **Hero:** fills the first screen, headline <= 3 lines, at most 2 buttons, buttons above the fold, no dead band at the bottom. Best hero is a scene (one image edge to edge, headline on its calm part) or an asymmetric split (visual >= half width).
- Section separation by a ground change or space only, no hairlines or shadows between sections. One section per screen is taste-skill's rule; unslop is looser.

## 4. Colour
- UI 90-95% neutral. One neutral ramp tinted to the world, three text roles (primary, secondary, muted), ONE accent used rarely (main action, selection, one key number), a few percent of the screen.
- Near-black ink, never `#000`. Hairline borders = text colour at 6-14% opacity. Dark depth = surface steps + hairline, not shadows.
- Dark ramps (deepest / page / card / raised / text1 / text2 / muted): Graphite `#0f0f10 #141415 #19191b #232325 #ededed #a1a1a6 #85858b`; Warm `#12110f #161513 #1c1a18 #262421 #efe9de #aaa398 #8a847a`; Ink `#07080d #0b0d14 #11141c #1a1e28 #eef0f5 #a3a9b8 #7a8296`.
- Light ramps (page / card / raised / text1 / text2 / muted): Graphite `#fafafa #fff #f4f4f5 #171717 #525252 #737373`; Warm `#f7f4ee #fdfbf7 #efe9df #1f1b16 #5e554a #7b7266`; Ink `#f5f7fa #fff #eceff4 #111827 #4b5565 #6b7487`.
- Contrast: reading text >= 4.5:1 (taste-skill asks 7:1 for body), muted text only for meta. Text on the accent >= 4.5:1.
- Remove: hue-to-hue gradients, gradient text, coloured glows, radial washes, blobs, neon borders, glass cards. Allowed gradient: a tiny tone shift inside one neutral.
- **No violet/lavender by default** (OKLCH hue 270-330): it is the house colour of generated pages. Keep a real brand colour, though.
- Semantic colours: positive `#4cc38a` dark / `#16a34a` light; negative `#e5484d` dark / `#dc2626` light.

## 5. Type
- One family, or one display face + one text face; at most 4 font files, `display=swap`, self-hosted for portals.
- Weights 400/500 (600 rare); no 700-900 headings. Hierarchy by size and colour, not weight. Each level >= 1.3x the next on desktop.
- Sizes (desktop / phone): h1 56-72 / 36-44, h2 48 / 30, card titles 20 / 18, body 16 with line height 1.5-1.8, labels 13, nothing under 13 (12 for dense app labels). Lines <= ~62 characters.
- Tracking: 0 under 16 px; -0.02 em at 40 px+; -0.03 em at 56 px+.
- Sentence case everywhere; no tracked uppercase labels; no italic emphasis; tabular numbers with one number format; no trailing period on headlines, labels or buttons.
- Fonts: taste-skill bans Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Space Grotesk and Plus Jakarta Sans as "the generated look"; unslop still lists Inter and Space Grotesk. Pick by character: technical (Geist, IBM Plex Sans + a mono), warm (Instrument Sans, Figtree), editorial (a serif such as Newsreader or Fraunces for headlines only). For game pages taste-skill suggests Mona Sans, Archivo, Sora + Figtree, Anybody + Onest, Epilogue, Gabarito + Figtree.

## 6. Components and details
- Radius sets: sharp 4/6/8, soft 8/12/20, round 10/16/24. Nested radius = outer - padding (min 4-6). Not everything is a pill; buttons share one radius.
- Buttons 44-48 px tall, label 16 px, 16-24 px side padding. Exactly ONE filled button marks the main action; secondary = raised surface + hairline. No gradient, ghost-only, slanted or shadowed buttons.
- Cards: fill one step off the page, 1 px border at 8-14% ink, no blurred shadow at rest. Title one line, body <= 2 lines. Never a card in a card in a card.
- Icons: one line set (the project's, else lucide), 16-18 px, stroke 1.5, coloured by text role; no emoji in navigation, labels or status. Real brand logos come from an icon set (simple-icons, CC0), never redrawn look-alikes.
- Stat rows: one height, numbers only, label + figure + change vs a baseline; no sparkline on every card. One main chart, clearly the biggest, one accent per chart.
- Forms: visible labels, fields 44-48 px, errors under the field after submit with `aria-invalid`, success only after a real send.
- Access: every control named, alt text, headings step one level, visible 2 px focus ring, `aria-expanded` on toggles, `prefers-reduced-motion` respected.

## 7. Copy
- h1 names the category (and the audience), 2-8 words. A game page: the game's name + genre + status ("Name, a co-op survival game").
- The first screen holds one hard fact (a number, platform, date or price).
- Buttons = verb + what the visitor gets, 1-5 words ("Play in browser", "Read the guide"). Never "Learn more", "Discover", "Explore", "Click here". The main action uses the same words everywhere it appears.
- Banned: exclamation marks, question headlines (FAQ excepted), greetings, slogans, "where X meets Y", invented capitalised concepts.
- Ban words (literal uses are fine): delve, tapestry, realm, embark, beacon, seamless, effortless, cutting-edge, revolutionary, transformative, game-changing, elevate, unlock, unleash, empower, harness, supercharge, leverage, robust, powerful, next-level, world-class, state-of-the-art, bespoke, synergy, meticulous, intricate. Stock lines: "In today's fast-paced world", "Say goodbye to", "Whether you're A or B", "Join thousands of", "Ready to transform", "It's not just X, it's Y".
- Second-generation tells: invented specifics ("38% fewer re-runs"), a strip of 3-4 figures over one-word labels, "X. Y." two-fragment headings, "not X but Y" frames (cap 2 per page, count "rather than" and "instead of" too), "No X. No Y." runs, three polished testimonials, the eyebrow + heading + three cards pattern on every section, every card the same length, default names (Acme, Nimbus, Lumen, Halcyon), em-dashes, ", ensuring..." riders.
- **Bans breed synonyms.** Banning em-dashes breeds comma splices; banning hype breeds "quietly, honest, thoughtful". The fix is facts, not synonyms: write a fact sheet first (what it is, who it is for and not for, the real difference, numbers with a source, one limit) and build sentences from it.
- Never invent proof: no fake reviews, counts, ratings, quotes, logos or awards. Zero testimonials is normal. Mock data in a demo must be plausible and consistent.

## 8. Motion
- Three layers only: the hero enters once on load (~1.1 s, h1 rises line by line, lines 80 ms apart), ONE authored "moment" per page, and hover/press feedback.
- Tokens: hover in 150 ms / out 120 ms, press 90 ms, panels 200 ms, images 600/400 ms. Easing `cubic-bezier(0.22, 1, 0.36, 1)` for settles (unslop uses it for everything); `cubic-bezier(.2,.8,.2,1)` for UI steps.
- Distances: card lift 2 px, photo zoom 1.02-1.03 inside its frame, arrow nudge 3 px, button press scale 0.97-0.985.
- Animate only `transform`, `opacity` and colours. Never width, height, top, left, margins or large blurs; no `transition: all`.
- Banned: reveal-on-scroll on every section, parallax text, scroll-jacking and smooth-scroll libraries, carousels, auto-advancing sliders, marquees (outside tech), tilt/magnetic/cursor-glow cards, bounce/overshoot easing, looping pulse or shimmer, loaders that gate content.
- Hover effects only under `(hover:hover) and (pointer:fine)`; keyboard focus shows the same state. Reduced motion, no JS and phones show the finished state.
- A looping demo: 2.5-4 s cycle, the last 10-15% holds the finished picture, one loop per screen, a pause button if anything moves longer than 5 s.

## 9. Signs to audit (sign -> fix)
- **Surfaces:** purple/blue/pink gradients, gradient text, glows, blobs, neon borders, glass cards -> one tinted neutral ramp + hairlines.
- **Type:** 800/900 headings, tracked caps, too many sizes, mixed number formats -> 400/500, sentence case, one scale, tabular numbers.
- **Icons:** emoji, mixed sizes/colours, sparkles for "AI" -> one line set.
- **Spacing:** arbitrary pixel values, uneven rows, groups closer to neighbours than to their own items -> 4 px grid.
- **Copy:** greeting, "!", hype words, unverifiable claims, fake data -> facts.
- **Landing:** pill badge over the headline, generic headline, 3+ buttons, avatar dots and "Trusted by 10,000+", visual filler on every section -> one hero, one moment, one main action.
- **Visuals:** robots, brains, circuits, orbs, floating cubes, text baked into images -> one real subject, or an empty slot of the exact size with the prompt in the report (never a labelled placeholder).
- Leftover template traps: pure grey `#161616` + Inter + white text on a warm product; the same layout and palette for every product.

## 10. Images and prompts for the page
- Prompt order: Subject (one sentence) / Setting / Light + palette (name the page background colour and the light direction) / Style (one) / Composition (subject on one side, calm space for text, lower fifth calm) / Exclusions (no text, letters, logos, UI, watermark) / Format (aspect at 2x display size).
- Do not ask an image model for film grain: it bakes a checker pattern. Add grain in code.
- An object for a "moment": one object, studio lit, plain background in the EXACT page colour, soft contact shadow, stated angle.
- UI prompting (design-first-ui-prompting): GOAL, FORMAT, LAYOUT in words, TYPE SYSTEM, COLOUR + ONE accent, COPY rendered exactly, CONSTRAINTS, NEGATIVE. Lock the system and vary one variable per round. Generate without text and set type afterwards.
- Delivery: WebP/AVIF at 2x, real `alt`, fixed width and height, hero under ~400 KB, other images under ~250 KB, lazy below the fold.
- Budgets (taste-skill perf gate, warn/fail): page transfer 1.5/3 MB gzipped, JS 450/900 KB, CSS 120/250 KB, fonts 160/320 KB and <= 4 files, LCP 4.5/8 s, CLS 0.1/0.25, at most 4 live WebGL contexts.

## 11. Gates worth copying
- taste-skill wires a Claude Code `Stop` hook that runs a browser check and blocks "done" until the page passes (max 3 rounds, never traps). Strong pattern, but it runs node code on every stop: read it before installing.
- "Dealt, not chosen": it picks palette, type pairing and hero type from libraries by script (with a history file), so pages do not converge on the model's favourite look.
- Final checklist: direction written; 4 px spacing; one ramp + 3 text roles + 1 accent with contrast; no hue gradients or glows; one icon set; weights 400-500; no "!" or invented claims; nested radii; real visual or empty slot; first screen has no dead band; one easing, no layout animation; template check passed.
