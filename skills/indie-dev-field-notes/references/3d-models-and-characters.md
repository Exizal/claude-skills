# 3D models and characters (image-to-3D, rigs, procedural props, blocky models)

Studied 2026-12-05 from MengTo/Skills (image-to-3d-character, image-to-rigged-character, character-turnaround-sheet, build-rigged-game-assets, game-dev-character-model, model-procedural-3d-cars, build-retrofuturistic-3d-worlds, build-hybrid-game-assets; MIT), gokayfem/image-to-sculpt (MIT), vork's asset rules and forge.myrlin.io. Prices quoted by those skills are "Nov 2026" and change: check before spending. Web delivery (gltfpack, loaders, budgets) is in `web-3d.md`.

## 1. Pick the right kind of asset first
- Hero character: an imported, rigged mesh (licence and scale verified).
- Weapon, relic, prop, architecture: code-built geometry when silhouette, sockets, collision or variants matter; otherwise an asset pack.
- Icon, portrait, cursor, backdrop: a 2D image used directly.
- Mood reference: concept image only; build the level separately. Raster art never stands in for collision.
- Nature (trees, rocks, ground, plants): scanned CC0 assets (Poly Haven) beat primitives. Primitives only for blocking or deliberately geometric styles.
- Minecraft/Hytale-style blocky models: triangle meshes from Meshy/Tripo break voxel rigs; use cuboid models with pivots (Blockbench `.bbmodel`, or a generator that outputs cuboids).
- Delivery state is part of the asset: `catalog-only | review-only | runtime`. Never say "implemented" until gameplay loads it.

## 2. Fix the picture before paying for a mesh
Image-to-3D copies its input (light, pose and mistakes), and a mesh run costs several times a picture, so fix problems in the image.
- Brief: who the character is; proportions (stylised head:height about 1:5, realistic about 1:7.5); face and hair (short or tied back rigs better, nothing across the face); outfit with colour + material; palette 3-5 colours; 3-5 materials; for 3D: A-pose (arms ~30-35 deg, clear gap between arms and torso and between boots), empty hands, nothing floating (loose straps, scarf ends, capes and held props cause trouble).
- Give each character a role + two design decisions that read at thumbnail size.
- Order: brief -> mood board (one 3x3 grid image, no text) -> 4 full-body concepts in one run (2:3, plain light grey) -> turnaround sheet (front, left, back, right; same camera height, scale, clothes and light) + face, hairline and back-of-hair close-ups.
- **Trace one asymmetric detail all the way round** (a zip on one side). If it flips sides or the hood vanishes at the back, fix the sheet BEFORE generating a mesh.
- Feed each view into its own multiview slot; no layout text or borders in inputs.
- Never feed someone else's art or name a brand or existing character; describe inspiration in words and design an original (different face, hair, silhouette and colours).
- Realism priority (game-dev-character-model): concept image first (a weak concept cannot be rescued), then 4K PBR with normal + roughness, then lighting (dark scene, cool key, warm fill, two rims, soft shadows), then a natural pose (arms down + head turn reads as a person; A-pose reads as an asset). Triangle count is not the driver: same look at 310k and 150k.

## 3. Tripo-style generation traps (as reported in Nov 2026)
- Requested settings are not results: record the ACTUAL triangle count and texture sizes after export.
- Keep approved image, textured master, rig export and optimised game file as separate revisions.
- Rig the retopologised mesh, not the raw multi-million-triangle master (the studio rigger handles humanoids up to ~100k triangles).
- **Texture before rigging and animating:** texturing afterwards dropped applied clips. Check the clip count in the export dialog before downloading. "Stay in place" can offset the hips per clip. Texture upscaling ruined eyes and lips.
- Turn on light removal for PBR; use the most private sharing setting.
- QA the unrigged master through 360 deg (under the hood, between arms and torso, inside the coat, between the boots) under a moving light (painted highlights vs real relief); fix welded limbs, duplicate accessories and collapsed profiles BEFORE binding.
- Every paid run: say the price, get the owner's own yes, never sign in to a paid account for them, keep a running total.

## 4. Rigged asset contract (build-rigged-game-assets)
- Y-up, normalised scale and pivot; ground from the feet or authored contact sockets (never a weapon tip, cloth tail, shadow or VFX).
- Remove isolated triangles, non-manifold bits, duplicate surfaces and unused nodes.
- Name root, hips, head, limbs, feet and sockets. **Max 4 normalised skin influences per vertex.** Deterministic bind pose, finite transforms, the same skeleton identity across all clips.
- Each clip: stable id, role, loop policy, root-motion policy, duration, contact events, source.
- A JSON manifest per asset + a validator script; pass a "verified" flag only after every acceptance check really ran.
- Optimiser pattern (MengTo `prepare.mjs`, gltf-transform + meshoptimizer): default 300k triangles; vertices weighted >= 55% to head, jaw, eyes, hands or fingers get 2.5x triangle allowance and locked borders; keep exact local transforms so inverse bind matrices stay valid; hash a "rig signature" (hierarchy, joints, inverse binds, animation channels, images) before and after and fail if it changed; require a skin and a moving idle clip; refuse to overwrite the destination.
- Inspector checks: weights only on referenced vertices, weight-sum error, unweighted vertices, motion detection that is safe for quaternion sign flips.
- Retargeting onto an existing skeleton: map joints in rest pose, transfer rotation deltas in the target parent's space, scale hip travel by the same anatomical distance, keep a breathing cycle when stripping root motion.
- **Grounding at runtime:** keep the glTF bind transforms, place the model with an outer group, rotate a separate presentation parent around the planted feet, check heel and ball of both feet over a full loop including the seam; the contact shadow follows the feet.

## 5. Checking any generated or downloaded model
- Read the model before trusting it: node tree, bounds, triangle counts, materials, clips. Generated models arrive at random scale and facing.
- Look at a cheap render for normals, silhouette and material assignment; compare triangle and texture sizes with your platform budget. Packed glTF textures: roughness in G, metalness in B.
- Check source and licence BEFORE downloading; keep licence files beside assets and a credits file (URL, name, author, licence, changes). An inaccessible licence is unresolved, not permission. Never buy an asset or use an account for the owner without asking.
- Verify against the reference (image-to-sculpt's method, transferable): register every generated view against where it was asked to be (+45/+90/-90 came back at +19/-123/+35; left/right swaps are common); reject a view whose silhouette IoU against the others' hull is under 0.80; hold one view out as a check; report several numbers side by side (silhouette IoU, outline distance, normal angle, roughness ratio 0.8-1.2, >1.3 = lumps), never one quality score.

## 6. Models from tables (procedural)
- Cars (model-procedural-3d-cars): metres, +Y up, +Z to the nose. Record length, track, axle centres, tyre radius and width, rocker height, windscreen base and roof peak before meshing. Body = ~11 sections of [station, half-width, deck, shoulder, rocker]; sample with monotone cubic Hermite (no bulge at extremes). Cut wheel arches after the side panel with clearance 0.04-0.07 m; hub height = radius x 0.979 (loaded tyre). Panels split on real shut lines with a lip and gasket. Lamps: recessed housing, reflector, emitter, lens. One steering value drives wheels, uprights, dash wheel and hands; the chase camera uses the PRESENTED pose, not the last physics tick, or turns jitter. LODs keep roofline, wheel openings and lamp signature.
- Worlds (build-retrofuturistic-3d-worlds): lay the road out in metres with ONE shared station system (u 0..1 around a closed Catmull-Rom loop) used by road, colliders, kerbs, buildings and landmarks, so realigning the road keeps every building's address. Road crown ~1.6% of half-width; ground contact by nearest-node search then segment projection. Review from both chase and cockpit views (a gate readable from above can hide the exit from the driver's seat).
- Wet roads: aggregate, repairs, drains and wheel tracks in surface coordinates; wetness widens and strengthens reflections while raised aggregate still catches grazing light; match broad reflections first, fine normals last at driving distance.
- Review loop for 3D scenes: save one fixed station + camera + time, capture, compare with the reference at the same crop, rank the biggest differences (framing, lighting, materials, detail), fix the cause of the first, recheck that view AND a second angle.
- Delivery: profile interactive frame time separately from a fixed-step export; inventory runtime bytes by category at release and remove old cast and LODs with no users.

## 7. Blocky models for Minecraft and Hytale
- Cuboid parts with named pivots rig cleanly; a text prompt overrides the sketch when they conflict (forge.myrlin.io's approach).
- Useful export targets: Blockbench `.bbmodel` (editable), Bedrock `.mcaddon`, Java resource packs, NeoForge/Fabric jars, Hytale `.blockymodel` + `.blockyanim`, GLB.
- Some marketplaces reject AI-made assets: check the store's policy before shipping generated models.
