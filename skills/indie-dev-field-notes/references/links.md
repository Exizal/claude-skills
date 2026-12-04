# Links: every link with its verdict

Verdict key: **Adopted** = installed or used. **Reference** = studied for ideas only. **Rejected** = checked and not used, with the reason. **Use directly** = free and permissive. **Use with conditions** = usable once a stated condition is met. **Study only** = learn from it; do not ship its code or assets. **Paid: not for production** = costs money. **(could not evaluate)** = no verdict on record or the page could not be read.
Licences marked "(GitHub)" come from the GitHub licence API on 2026-12-04. "custom" means the API could not name an SPDX licence: read the repo's LICENSE. Where the old table said "not recorded", no licence was written down.

## What changed since 2026-11-13
- **The link list file has no entries newer than the knowledge base** (it was last changed 2026-10-24). All 25 entries were already covered. Three that were "Not evaluated" in the first pass (fragcoord clouds, spritefusion-sprite-normals, the video repos) were judged in the 13 Nov pass; this file uses the newer verdict.
- **One new link found and evaluated** (found in notes dated 2026-11-30):

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) | 454 procedural GLSL ES 3.00 / WebGL2 shader studies (cloth, fur, terrain, volumes, water, snow, ice, fire, crystals, palette-consistent game VFX). 1,176 stars, last push 2026-11-30. | MIT (GitHub). Free. No login. | Use directly. Use for WebGL2 or three.js `ShaderMaterial` work: procedural water, ice, snow, fire, ground wear, volumetrics. Not for Unity or Roblox without porting. Check a file's header for per-file notes. |

- **Higgsfield update (2026-11-20):** an official MCP connector exists (`mcp.higgsfield.ai`). MCP generations always cost credits; it fits trailers and concept art, not sprites or 3D. Commercial rights vary by plan. Verdict stays: Paid, not for production, unless a plan is bought.
- **Found but out of scope** (not evaluated): Modlist tools and guides (wabbajack, skse.silverlock.org, loot, TES5Edit, MO2, Vortex, Pandora, community-shaders), OpenCubicChunks repos, Microsoft Molang query docs, astronomy data services, and contribution-candidate issue links. They are not game-art or web-game tools.
- **Could not evaluate:** the X post by shoejaat (login wall); a Saltline claude.ai artifact (title only); `develop-web-game` from OpenAI's skills repo (path returned 404, licence unverified); setteidreams.net (403); feralui.dev Pond and an Atlas Design embed (page did not load); the pixel-composer showcase, Pixel Art Lighter and spritefusion's web editor (price and licence not stated).


### 9.1 Engines and tools

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | 74 gamedev agent skills with an engine router | Apache-2.0 | Adopted (Apache-2.0): router plus 7 Unity skills at user level; 18 skills in the a Roblox game project |
| [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | MCP server for the Godot editor | MIT (GitHub) | Rejected: other engine for a Roblox game; the 3D RPG had already left Godot |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 22 Blender 5.2 agent skills | MIT | Adopted (MIT): read in full, installed at user level |
| [andrej-karpathy-skills CLAUDE.md](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/CLAUDE.md) | Karpathy's coding guidelines for agents | none stated | Adopted: now the base of the coding rules |
| [Sand3D](https://sandflow.ai/sand3d/) | 3D as Python code over Blender bpy, plus about 100K example programs | Apache-2.0 | Adopted: library Apache-2.0, dataset CC-BY-4.0; blockout tool for primitive props |

### 9.2 AI 3D and animation

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [Hunyuan3D-2 Space](https://huggingface.co/spaces/tencent/Hunyuan3D-2) | Tencent image-to-3D (Hugging Face Space) | not recorded | Tried, then dropped: Space quota ran out; local 2mini gave "blobs" in game; replaced by hand rebuilds |
| [Hi3D 1.0](https://www.hi3d.ai/hi3d-1-0-open-source) | Open-source image-to-3D shape model | not recorded | Rejected: Linux only, flash-attn, tight on 8 GB, shape only, attribution and revenue-cap licence |
| [VAST-AI-Research/TripoSR](https://github.com/VAST-AI-Research/TripoSR) | Single image to 3D (MIT) | MIT (GitHub) | Rejected for now: deferred on the 3D RPG (RAM); weaker than Hunyuan on a Roblox game |
| [nvidia/Kimodo-SOMA-RP-ArdyRep-v1.2](https://huggingface.co/nvidia/Kimodo-SOMA-RP-ArdyRep-v1.2) | NVIDIA text-to-motion model | not recorded | Dropped: needs a Hugging Face login (gated Llama 3 encoder); the licence itself allows commercial use |
| [NVlabs/motionbricks](https://github.com/NVlabs/motionbricks) | NVIDIA motion in-betweening | Apache-2.0 | Adopted into the plan (Apache-2.0 code, NVIDIA Open Model weights; sample clips evaluation-only); trial pending |
| [Polyfork assets](https://polyfork.dev/assets) | Procedurally animated low-poly animals (three.js) | not recorded | Reference: technique adopted (procedural IK locomotion); files rejected (web only, unclear licence) |
| [patch-gg/anymove](https://github.com/patch-gg/anymove) | AI-video mocap for any creature | Apache-2.0 (GitHub) | Rejected: paid (fal.ai clips, rented 24 GB GPU) |
| [juanjo4martinez/mixamo-downloader](https://github.com/juanjo4martinez/mixamo-downloader) | Bulk Mixamo downloader (MIT) | MIT (GitHub) | Adopted: installed from source; the developer logs in personally |
| [hyz317/HairDeck](https://github.com/hyz317/HairDeck) | Hair cards and spring bones from one image | Apache-2.0 (GitHub) | Rejected: gated models need a login, Linux and CUDA only, anime style; wrong subject for horses |
| [Mobius](https://jiazhishu.github.io/mobius/) | Text-to-motion and motion editing (Tencent/HKUST) | not recorded | Rejected: no code, no licence, no weights yet; on watch |
| [tencent/TailorRig](https://huggingface.co/datasets/tencent/TailorRig) | 34 GB rigging dataset | not recorded | Rejected: academic-only licence |
| [aldegad/sprite-gen](https://github.com/aldegad/sprite-gen) | AI sprite animation frames from one image | Apache-2.0 | Rejected: Apache-2.0 but side-view only, no layered creator parts, needs a ChatGPT or Grok login |

### 9.3 Assets

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [threejsassets.com/assets/free](https://threejsassets.com/assets/free) | 900+ free low-poly models | not recorded | Rejected: download needs an account; low-poly style rarely fits |
| [nvidia/simready-assets](https://huggingface.co/datasets/nvidia/simready-assets) | About 2,500 simulation assets (USD, 472 GB) | not recorded | Rejected: no licence stated, wrong content and era |
| [scenario-labs/3d-collection](https://huggingface.co/datasets/scenario-labs/3d-collection/viewer/default/train) | About 1,340 AI-generated models | CC BY 4.0 | Not used: CC BY 4.0 but AI-made, low priority, generator terms unclear |
| [Quixel free Megascans post](https://x.com/quixeltools/status/2118346475528994821?a=2L7OwHSNH9vV027rD8g&s=46) | Megascans going free on Fab | not recorded | Adopted: about 5,500 free Megascans claimed on Fab; Fab Standard Licence applies; scans used for tiling surfaces |
| [codepawl/asset-index](https://huggingface.co/datasets/codepawl/asset-index) | Metadata index of free asset libraries | CC0 | Adopted as an internal search table: only CC0 "redistributable" rows ship; table stays out of the game |
| [Angais/pixel-art-atlas-1.4m](https://huggingface.co/datasets/Angais/pixel-art-atlas-1.4m) | 1.4M AI-made 16x16 sprites (CC0) | not recorded | Placeholders only (in the private Atlas tool); not the game's look |
| [codepawl/pixel-atlas-glb](https://huggingface.co/datasets/codepawl/pixel-atlas-glb) | 6.2k voxel and pixel GLBs (CC0, AI-made) | not recorded | Placeholders only; too basic for a Roblox game |

### 9.4 Shaders and VFX

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [gokayfem/shader-skills](https://github.com/gokayfem/shader-skills) | GLSL and Shadertoy shader skills for agents | MIT (GitHub) | Deferred on the 3D RPG until the sky and water milestone (M7) |
| [fragcoord.xyz shader clouds](https://fragcoord.xyz/s/ciytgaml) | Shader cloud example | not recorded | Not evaluated (could not evaluate) |
| [PSXIFY](https://lil-qk.itch.io/psxify) | PS1-style decimation tool | not recorded | Rejected: paid; our Blender pipeline covers decimate, atlas and palette |

### 9.5 Unity

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [CoderGamester/mcp-unity](https://github.com/CoderGamester/mcp-unity) | MCP server for the Unity Editor | MIT (GitHub) | Rejected: we already use Unity's own MCP connection |

### 9.6 Roblox

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [Roblox Studio MCP docs](https://create.roblox.com/docs/studio/mcp#enable-the-mcp-server-in-studio) | Enabling the built-in Studio MCP server | not recorded | Adopted: drives Studio for a Roblox game |

### 9.7 Minecraft

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [PepperCode1/Continuity](https://github.com/PepperCode1/Continuity) | Connected-textures mod | LGPL-3.0 (GitHub) | Reference: connected textures and biome blending reimplemented in our own code |

### 9.9 Web 3D

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [pmndrs/drei](https://github.com/pmndrs/drei) | React Three Fiber helpers | MIT (GitHub) | Rejected: web library, not applicable to Roblox or Unity |
| [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | Physics for React Three Fiber | MIT (GitHub) | Rejected: web library |
| [Mugen87/yuka](https://github.com/Mugen87/yuka) | NPC steering, pathfinding, state machines | MIT (GitHub) | Reference: study material for the 3D RPG NPC behaviour |
| [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | Particles for three.js | MIT (GitHub) | Rejected: web library |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | Post-processing for React Three Fiber | MIT (GitHub) | Rejected: web library; engines have their own post-processing |
| [colyseus/colyseus](https://github.com/colyseus/colyseus) | Multiplayer rooms and state sync | MIT (GitHub) | Rejected: Roblox has built-in multiplayer; the 3D RPG is single-player |
| [danieljan-design/noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine) | three.js pixel diorama engine (MIT) | MIT (GitHub) | Reference for the game (pixel camera snap, ordered dither); rendering model for the the lore-map web tool |
| [codepawl/67.js](https://github.com/codepawl/67.js) | Agent-driven WebGL engine with MCP (MIT) | MIT (GitHub) | Rejected: web engine, overlaps Blender and Sand3D |
| [67.js CONTRIBUTING.md](https://github.com/codepawl/67.js/blob/main/CONTRIBUTING.md) | Its contribution guide | MIT (GitHub) | Same as 67.js |

### 9.10 Video and motion graphics

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [archive.org developers](https://archive.org/developers/) | Internet Archive API (Prelinger and 78rpm collections) | not recorded | Public domain only; don't ship the 78rpm recordings (see 5.2) |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Code short-film skill, 51 styles | CC0 | Adopted in the video pipeline: directing guide, tilt-shift lens pass, sound tools (VSCO 2 CE, CC0) |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | 15 motion-graphics styles with clips and code | MIT (GitHub) | Adopted method: independent jury-rubric review before the developer sees a video |

### 9.11 References and inspiration

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| [runevision Locomotion System](https://runevision.com/tech/locomotion/) | Johansen's semi-procedural locomotion (2009) | not recorded | Reference: cited in the animation research |
| [X post by shoejaat](https://x.com/shoejaat/status/2108391208825287098) | Unknown (login wall) | not recorded | Not evaluated: couldn't be fetched (could not evaluate) |
| [AGLS video](https://www.youtube.com/watch?v=h20tLR22PB8) | Adventure Game Locomotion System (commercial UE5 package) | not recorded | Reference: benchmark for weighty movement; no code |
| [Suikoden Star Leap sprites](https://www.spriters-resource.com/mobile/suikodenstarleap/) | Sprite rips (151 packs, 9,139 frames studied) | not recorded | Reference only: style study, nothing copied |
| [Rockstar GTA VI site](https://www.rockstargames.com/VI) | Game website | not recorded | Reference: pacing model for a portfolio site (scroll reveals, pinned chapters) |
| [UESP: Caius Cosades](https://images.uesp.net/e/ef/MW-npc-Caius_Cosades.jpg) | Morrowind NPC image | not recorded | Reference: the Morrowind NPC look |
| [UESP: Morrowind vanilla faces](https://images.uesp.net/thumb/8/8b/MWMOD-MMW-Vanilla_faces_1.jpg/1250px-MWMOD-MMW-Vanilla_faces_1.jpg) | Morrowind face sheet | not recorded | Reference: painted faces carry the form |
| [Funny-Bones/ELDEN-RING-Combat-Rewrite](https://github.com/Funny-Bones/ELDEN-RING-Combat-Rewrite) | Elden Ring combat mod | MIT (GitHub) | Reference: study the design only; no code, no extracted game data |
| [Sketchfab: Frutiger Aero tag](https://sketchfab.com/search?q=tag%3Afrutigeraero&sort_by=-likeCount&type=models) | Model search | not recorded | Reference for a Roblox game furniture |
| [DORFic Citrus Lounge Table](https://sketchfab.com/3d-models/dorfic-citrus-lounge-table-8a3cac44f401418597bf008c288a9d16) | Sketchfab model | not recorded | Reference: rebuilt in Blender as CitrusTable |
| [DORFic Citrus Lounge Booth](https://sketchfab.com/3d-models/dorfic-citrus-lounge-booth-68eb35c5bc9b48b6a173211cea01a688) | Sketchfab model | not recorded | Reference: rebuilt as CitrusBooth |
| [Frutiger Aero home furniture](https://sketchfab.com/3d-models/frutiger-aero-home-furniture-b76db6e5277a44149ca4011655b0a7c2) | Sketchfab model | not recorded | Reference |
| [Pinterest: Frutiger Aero furniture](https://fi.pinterest.com/ideas/frutiger-aero-furniture/906775595521/) | Image board | not recorded | Reference |
| [Frutiger Aero Archive resources](https://frutigeraeroarchive.org/resources) | Style archive | not recorded | Reference |

### 10.1 Open-source games, engines, libraries and code tools

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| github.com/yancharkin/SpelunkyClassicHD | A modded, multi-platform build of Spelunky Classic (GameMaker source). | Spelunky User License v1.1b. Mods allowed, selling prohibited. Free. Login: No | Study only. Study how a 2D roguelike is built (procedural levels, game feel). Do not ship its code or art. |
| github.com/CleverRaven/Cataclysm-DDA | Turn-based post-apocalyptic survival roguelike. | Code and content CC-BY-SA 3.0 (share-alike). Two fonts are Apache-2.0 and OFL. Free. Login: No | Study only. Study survival, crafting, vehicle and needs systems and data-driven content. Share-alike means copying would force our game open. |
| github.com/Revolutionary-Games/Thrive | Evolution game in Godot and C#. | Code GPL-3.0. Asset licence not stated on the page (UNVERIFIED). Free. Login: No | Study only. Study the cell-stage simulation and a big open Godot project layout. |
| github.com/Anuken/Mindustry | Automation tower-defence RTS in Java. | Code GPL-3.0. Asset licence not stated (UNVERIFIED). Free. Login: No | Study only. Study logistics and automation systems and mod architecture. |
| github.com/flibitijibibo/RogueLegacy1 | Source code of Rogue Legacy 1 (FNA/C#). | Special non-commercial licence. No assets included. Needs the bought game. Login: No | Study only. Study a shipped 2D roguelite's structure (class and trait system, castle regen). |
| github.com/HaxeFlixel/flixel | 2D game engine for Haxe/OpenFL. | MIT. Free. Demo asset licences not checked. Login: No | Use directly. Only for a small 2D web side project. Not for Unity. Good reference for 2D game feel. |
| github.com/jrouwe/JoltPhysics | Fast C++ rigid body physics, used in Horizon Forbidden West. | MIT. Free. Login: No | Use directly. Reference for character controllers and determinism. Has Godot bindings and a C# binding if we ever replace PhysX in Unity. |
| github.com/guillaumeblanc/ozz-animation | C++ skeletal animation runtime and offline tools. | MIT. Free. Login: No | Use directly. Study its animation sampling, blending and compression for crowds and many NPCs. |
| github.com/recastnavigation/recastnavigation | Navmesh generation and pathfinding (Recast and Detour). | zlib. Free. Login: No | Use directly. The base of Unity's NavMesh. Good for a custom open-world navmesh or a web or Roblox side project. |
| github.com/TokisanGames/Terrain3D | Editable terrain system for Godot 4 (GDExtension). | MIT. Free. Sample asset licence not stated. Login: No | Use directly. Godot only. Study its clipmap terrain, texture splat and large-world handling for our Unity terrain. |
| github.com/Zylann/godot_voxel | Voxel terrain module for Godot 4. | MIT. Free. Login: No | Use directly. Godot only. Study voxel meshing, LOD and streaming (we used its build in Oct). |
| github.com/Auburn/FastNoise2 | SIMD noise library (C++). | MIT. Free. Login: No | Use directly. Fast noise for terrain and procedural placement. Has a C# wrapper. |
| github.com/zeux/meshoptimizer | Mesh simplification, vertex cache and compression library. | MIT. Free. Login: No | Use directly. Meshopt for LOD generation and compression in our export pipeline (glTF/GLB for web, Roblox side). |
| github.com/ConfettiFX/The-Forge | Cross-platform rendering framework. | Code Apache-2.0. Console builds need a commercial licence. Middleware removed from the repo. Art assets are downloaded with their own terms (UNVERIFIED). Login: No | Use with conditions. Code is free to use. Do not take its art assets. Mostly a reference for modern renderer design, not for Unity. |
| github.com/deepnight/ldtk | 2D level editor with JSON export. | MIT. Free. Sample tilesets have their own terms. Login: No | Use directly. Level editor for 2D side projects and web games. Our own maps stay ours. |
| github.com/RodZill4/material-maker | Procedural material and texture authoring tool (Godot). | MIT. Free. Some bundled files may differ ("unless otherwise specified"). Login: No | Use directly. Make tileable PS1-style or PBR textures. Output is ours. Check any bundled sample materials before shipping them. |
| github.com/effekseer/Effekseer | Particle and VFX editor with runtimes (Unity plugin exists). | MIT, with separate tool and runtime licence files (not read, UNVERIFIED). Free. Sample data licence not stated. Login: No | Use directly. Possible VFX tool for Unity and for study. Check LICENSE_TOOL and LICENSE_RUNTIME before shipping the runtime. |
| github.com/Donchitos/Claude-Code-Game-Studios | Template of 49 agents and skills that makes Claude Code a game studio. | MIT. Free. Login: No (needs Claude Code, which we have) | Use directly. An adapted copy of this template works well in a Unity project. Keep MIT notice. Pull new agents and skills as they appear. |
| github.com/tettethu/VibeGame | Multi-agent framework that makes 2D Phaser web games from prompts. | Apache-2.0. Free. README asks (not requires) an email if used commercially. Runs on Claude Code or Codex agents. Login: Agent subscription needed | Use with conditions. Study its agent workflow for the web side project. Running it needs a paid AI agent plan. Keep the Apache notice. |
| github.com/achrefelouafi/LinearAbiltyCastingThreeJS | Three.js skillshot VFX sandbox with GLSL. | Code MIT. The Mixamo FBX and the HDRI keep their own licences (UNVERIFIED). Free. Login: No | Use with conditions. Study its GLSL spell effects. Use the code. Replace the Mixamo character and HDRI before shipping. |
| github.com/voyager-so/vork | Headless Rust 3D and VFX engine for AI agents. | Source-available, free only in research preview. Bundled assets and Blender bridge (GPL) differ. Cloud option is paid. Needs Apple Silicon or RTX GPU. Login: No | Study only. Study the idea of agents writing scenes as code. Do not depend on it. |
| github.com/openfilm/openfilm | Open-source AI video agent and browser video editor. | MIT. Free. AI voice, music and video need third-party keys or OpenFilm sign-in (paid, price unknown). Login: Optional | Use with conditions. Use for trailers and devlog videos with no AI services. Avoid the paid generators. |
| github.com/oakplank/gpt-image-bridge | Bash wrapper that makes an agent generate images through the Codex CLI. | MIT. Needs a ChatGPT Plus, Pro or Team plan and a Codex login. Login: Yes (ChatGPT) | Paid: not for production. Skip. Idea only: agents can call an image model from the shell. |
| github.com/heydamir/unslop | Skill that fixes AI-looking UI. | CC BY 4.0. Free. Must credit Damir Sokolovsky and link the repo. Some optional image and video services cost money. Login: No | Use directly. Use its anti-slop checklist for our web UI and tools. Add the credit. Skip paid image services. |
| github.com/blender/blender | 3D suite. | GPL tool. Our output is ours. Free. (UNVERIFIED this session, known) Login: No | Use directly. Main modelling, rigging and export tool. Do not ship Blender code or the bpy module inside the game. |
| github.com/mrdoob/three.js | WebGL/WebGPU library. | MIT. Free. (UNVERIFIED) Login: No | Use directly. Web side project and the lore-map web tool 3D map. |
| github.com/numpy/numpy | Array maths for Python. | BSD-3. Free. (UNVERIFIED) Login: No | Use directly. Texture and audio scripts in our tools. |
| github.com/numba/numba | JIT compiler for Python. | BSD-2. Free. (UNVERIFIED) Login: No | Use directly. Speed up texforge style pixel loops. |
| github.com/greensock/GSAP | Web animation library. | Free "standard no-charge" licence, commercial use allowed. Not allowed in a no-code animation tool that competes with Webflow. No reverse engineering. Not open source. Login: No | Use with conditions. Fine for web UI and our own web sites. Do not put it in a tool that competes with Webflow. |
| github.com/remotion-dev/remotion | Make videos with React. | Company licence. Free for individuals, non-profits and for-profits up to 3 employees. Paid above that. Licence changes in Remotion 5. Login: No | Use with conditions. Fine for trailers while we stay at 3 or fewer people. A paid licence is needed if the team grows. |
| github.com/puppeteer/puppeteer | Headless Chrome control. | Apache-2.0. Free. (UNVERIFIED) Login: No | Use directly. Render web pages and frames to images or video. |
| github.com/Tonejs/Tone.js | Web audio framework. | MIT. Free. (UNVERIFIED) Login: No | Use directly. Procedural music and sound for web projects. |
| github.com/scipy/scipy | Scientific Python. | BSD-3. Free. (UNVERIFIED) Login: No | Use directly. Audio and image filters in tools. |
| github.com/spotify/pedalboard | Audio effects library for Python. | GPLv3, with JUCE, Rubber Band, VST3 and LAME parts also GPL. Free. Login: No | Study only. Studio effect chains for audio tools only. Do not ship it in a game. Output audio is ours if we only use it as an offline tool. |
| github.com/csteinmetz1/pyloudnorm | Loudness normalisation (ITU BS.1770). | MIT. Free. (UNVERIFIED) Login: No | Use directly. Match loudness of music and effects in our audio pipeline. |
| github.com/SYSTRAN/faster-whisper | Fast speech-to-text. | MIT. Free. Model weights have their own terms (UNVERIFIED). Login: No | Use directly. Subtitles and dialogue timing. Check the model licence. |
| github.com/opencv/opencv | Computer vision library. | Apache-2.0. Free. Login: No | Use directly. Image processing in texture tools. |
| github.com/python-pillow/Pillow | Python imaging library. | Permissive MIT-CMU style licence. Free. Page did not show the text (UNVERIFIED). Login: No | Use directly. Core image library for our texture tools. |
| github.com/FFmpeg/FFmpeg | Video and audio converter and libraries. | Mainly LGPL, some parts GPL. Free. Login: No | Use with conditions. Safe as an offline tool. If linked into a game, use an LGPL-only build, dynamic linking, with credits. Avoid GPL builds in anything we ship. |

### 10.2 Asset libraries, art tools and sites

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| https://kenney.nl/assets | Big library of 2D, 3D, UI, audio assets. | CC0, free. Support page says commercial OK, credit optional. Check the licence file in each pack. Login: No | Use directly. Low-poly props and kits for blockouts. Roblox and Minecraft add-on placeholders. |
| https://quaternius.com | Free low-poly 3D characters, environments, weapons, animations. | FAQ says all models CC0, free. Some extras sit behind Patreon (paid). Login: No (Patreon only for extras) | Use directly. Best match for PS1 low-poly style. Re-paint textures by hand for our look. |
| https://3dassets.dev/assets | Library of 22,000+ GLB models with an AI search helper. | CC0, free, no tiers. Login: No (account only to upload) | Use directly. Quick props and fillers. Re-texture for PS1 look. |
| https://github.com/lucas-martinic/polyfork-catalog | Index of polyfork.dev, 3,293 free low-poly GLB models and 32 kits. | Free for commercial use, no credit needed. Meshes are CC BY 4.0, so keep the credit line if we re-share the files. The HD editions are not CC BY. Login: No | Use directly. Low-poly props, buildings, animals. Do not re-host the raw files. |
| https://polyhaven.com (textures, HDRIs) | Models, textures, HDRIs. | CC0, free, credit optional. Login: No (not stated, UNVERIFIED) | Use directly. PBR reference and HDRIs for Blender renders. Downscale and hand-paint for PS1. |
| https://ambientcg.com | CC0 PBR material library. | CC0, free, credit optional. Login: No (not stated, UNVERIFIED) | Use directly. Base textures to downscale and stylise for Unity. |
| https://opengameart.org | Community art library. | UNVERIFIED (page blocked, 403). Known from experience: per-asset licences (CC0, CC-BY, CC-BY-SA, GPL). Free. Login: Not needed to download, UNVERIFIED | Use with conditions. Check each asset. Take only CC0 or CC-BY (note credits). Skip SA, GPL, NC. |
| https://craftpix.net/freebies/ | 2D game art freebies (GUI, tilesets, sprites, icons). | Own Freebie licence. Commercial use OK, no credit needed, editing OK. Forbidden: reselling the source files, offering them in an app for users to export, and training AI on them. Free. Login: Site shows a sign-in popup. Download login UNVERIFIED | Use with conditions. UI and icon ideas, 2D bits for the Roblox resort. Not for the 3D game. |
| https://patch.gg/create/toolbox/assets | Patch asset toolbox (Poly Haven, Kenney, Scenario, ambientCG, music, animated characters). | Free to search. Each asset carries its own licence and credit line. Featured knight is CC0. Login UNVERIFIED. Login: UNVERIFIED | Use with conditions. Read the licence on each asset. Animated characters are handy for tests. |
| https://sketchfab.com | Huge 3D model sharing site. | Per-model licence (many CC-BY, some CC0, many paid or NC). Free models only. Login: Yes, usually needed to download | Use with conditions. Only CC0 or CC-BY models, with credits. Avoid NC, ND and paid. Login is a condition. |
| https://mixamo.com | Free auto-rigging and character animations. | Needs an Adobe ID. Official FAQ was blocked (403), so commercial terms are UNVERIFIED (generally free for use in games). Login: Yes (Adobe) | Use with conditions. Animation clips for the humanoid rig. Only if an Adobe login is acceptable. |
| https://assetstore.unity.com | Unity Asset Store, free section. | Page redirects to a login, EULA UNVERIFIED. Free packages only. Login: Yes (Unity ID) | Use with conditions. Only free packs, after reading each licence. Avoid paid ones. |
| https://fab.com | Epic's marketplace, free and limited-time free items. | Fab licence: commercial use in games OK, but no resale or redistribution of the asset on its own. Account need not stated, UNVERIFIED (Epic login likely). Login: Probably (Epic) | Use with conditions. Only items marked free. Check each listing's licence. Grab time-limited freebies only if a login is allowed. |
| https://itch.io/game-assets | itch.io asset section. | Per-asset licence. Many are paid. Some are CC0. Login: Download login UNVERIFIED | Use with conditions. Filter to free and CC0. Read each page. |
| https://setteidreams.net | UNVERIFIED (blocked, 403). Not known. | UNVERIFIED Login: UNVERIFIED | Study only. Re-check by hand before using. |
| https://github.com/piskelapp/piskel | Browser pixel-art and sprite editor. | Apache-2.0, free. Login: No | Use directly. Quick icons, sprites, small textures. Output is ours. |
| https://github.com/Orama-Interactive/Pixelorama | Open-source pixel-art editor (Godot-made). | MIT, free (Patreon optional). Login: No | Use directly. Main pixel tool for the lore-map side project and 2D textures. |
| https://github.com/patch-gg/pixelfx | 244 code-made pixel effects (fire, magic, weather). Exports sprite sheets. | MIT, free. Patch Pixel font is not MIT, see NOTICE.md. Login: No | Use directly. Effect sprites for the lore map and Roblox. Skip the font. |
| https://github.com/grymmjack/pixelmon | Local AI pixel-sprite generator (ComfyUI, SDXL, Pixel Art XL LoRA). | Tool is MIT. Model terms (SDXL and the LoRA) not read, UNVERIFIED. Needs a strong GPU. Login: No | Use with conditions. Check the base model and LoRA licences before shipping its output. |
| https://pixel-composer.com/showcases.html | Node-based pixel and VFX tool with showcase files. | Page did not state price or licence. UNVERIFIED (often sold on Steam). Login: No | Use with conditions. Confirm price and licence at docs.pixel-composer.com. Avoid if paid. |
| https://www.moonfell-rpg.com/pixel-lighter-desktop | Pixel Art Lighter, a desktop tool. | Page content did not load, UNVERIFIED. Login: UNVERIFIED | Use with conditions. Could help with lighting pixel art. Confirm price and licence first. |
| https://www.spritefusion.com/pixel-art-generator/editor | Web pixel-art generator with palette, brush, export. | Credit system ("+15 credits" via Discord). Price and output rights not stated, UNVERIFIED. Login: Account link present, UNVERIFIED | Use with conditions. Avoid paid credits. Read terms before using output. |
| https://www.autosprite.io | AI sprite-sheet generator. | "Starts free", paid plans for more exports. FAQ says generated sheets are ours to ship. Plan limits UNVERIFIED. Login: Likely yes (app and API keys) | Use with conditions. 2D characters for the Roblox resort or lore map. Stay on the free tier. Login is a condition. |
| https://puszke.itch.io/pucks-pixelizer | Desktop tool to pixelate models and textures live. | $19.99 list (about $9.79 on sale). Licence text not shown. Login: No | Paid: not for production. Study the idea. The pixel look can be copied with our own shader. |
| https://www.keviniglesias.com/spine-proxy.html | Spine Proxy, a Unity tool for mixing 3D animations (Kevin Iglesias). | Price and licence not stated, UNVERIFIED. His packs are usually paid. Login: UNVERIFIED | Study only. Idea reference for blending animations in Unity. |
| https://huggingface.co/spaces/cfahlgren1/pixel-search?q=spooky | A Hugging Face Space for searching pixel images. | No licence shown. Source images unclear. Login: No | Study only. Mood and reference search only. |
| https://oyasumi-gamedev.com/tools/ | 20 free browser tools (manga layout, sky and nature gacha, image animation, Markdown viewer). | Free, no registration, runs in browser. No software licence stated. Login: No | Use with conditions. Output rights unstated. Use for ideas. Ask before shipping output. |
| https://www.scenario.com/explorations/playable-ads/#all | Scenario showcase of 24 playable ads made by an agent skill. | Pricing not stated. Needs Scenario account and MCP. Output rights not addressed. Login: Yes | Paid: not for production. Study only for the idea. Not for production. |
| https://github.com/multimodal-art-projection/YuE | YuE2, open AI music generator. | Code Apache-2.0. Weights CC BY-NC 4.0 plus a creator permission: individuals may monetise output with no fee. Companies must ask for a licence. Needs 24 GB VRAM GPU. Login: No | Use with conditions. Placeholder music and prototypes. Read MODEL_LICENSE. Release music only if the developer qualifies as an individual creator. |
| https://patch.gg | Platform to build and play games and mods, with 50,000 free open-source assets plus CLI and MCP. | Assets are free with licence and credit line. Plans and terms not shown, UNVERIFIED. Login: UNVERIFIED | Use with conditions. Asset source (see toolbox row). Avoid publishing through it. |
| https://patch.gg/patch/anymove | Turns an AI video into animation on a creature's 3D skeleton. | Code Apache-2.0. Nine demo creatures CC0. New moves cost about $3 each via a fal API key. Wolf LoRA has the MiniMax community licence. Needs NVIDIA GPU and Blender 5. Login: fal account needed for new clips | Use with conditions. Use the free CC0 creatures. Avoid paid fal calls. (Repo already evaluated in the existing file.) |
| https://patch.gg/blendi/oil-paint | three.js oil-paint brush-dab renderer. | Code MIT, art CC0 1.0. Login: No | Use directly. Study and reuse for a hand-painted look idea. |
| https://astragames.aigccreative.com/zh-CN | Community list of about 183 works made with GPT-6 Astra. | List is CC0. Linked works keep their own licences. Login: No | Study only. Inspiration for AI-made game prototypes. |
| https://hft.md/uncensored-ai/ | Directory of about 103 "uncensored" local AI models, aimed partly at trading ideas. | Free page. Models have their own licences. Login: No | Study only. Not gamedev. Possible local-model reference only. |
| https://gameplayatlas.loopyhop.com | Field guide to 280 game mechanics with loops and prototype ideas. | Cost and licence not stated. Treat as copyrighted text. Login: No | Study only. Mechanics ideas for the RPG. |
| https://gameartstyle.loopyhop.com | Atlas of 37 art styles across 104 games. | Images belong to rights holders. No reuse licence. Login: No | Study only. Art-style reference for PS1 and hand-painted looks. |
| https://designeer.xyz | Curated catalogue of design inspiration and UI resources. | All rights reserved. Free to browse. Login: Login link exists | Study only. UI inspiration. |
| https://feralui.dev/library/pond?ref=x | Pond, a UI item by Imgrain. | Page content did not load. UNVERIFIED. Login: UNVERIFIED | Study only. UI reference. Re-check by hand. |
| https://app.atlas.design/embed/shared/... | Shared embed from Atlas Design. | Not fetched (embedded app page, likely JavaScript only). UNVERIFIED. Login: UNVERIFIED | Study only. Open in a browser to see what it is. |
| https://arxiv.org/pdf/2611.02902 | TailorRig paper: auto skeleton generation for garment-aware rigging. Code at github.com/Tencent/TailorRig. | Paper only. Dataset already ruled academic-only. Login: No | Study only. Rigging ideas for clothed characters. |
| https://ouba.moe/quiz/animal/ | Personality quiz, "fawn, bunny or cat?". Page loaded empty, UNVERIFIED. | Not gamedev. Login: No | Study only. Nothing for production. |
| https://1in8b.life/tr/ | "1 in 8 Billion", a free life-sim game using real statistics from 172 countries (Turkish version). | Free game, copyrighted. Login: No | Study only. Narrative and life-sim design reference only. |

### 10.3 AI agent skills, shaders and video tools

| Link | What it is | Licence and cost | Verdict and when to use |
|---|---|---|---|
| higgsfield-ai/skills (github.com/higgsfield-ai/skills) | Nine skills that call Higgsfield to make images, video, 3D, audio, websites and thumbnails; games only via `higgsfield-websites --type game`. | MIT code. The service behind it is not free to assume (pricing not stated). Login: Yes. Needs the Higgsfield CLI and `higgsfield auth login`. Credits UNVERIFIED. | Paid: not for production (study the skill layout only). Nothing we can run. Useful only as an example of how to structure a generation skill. |
| game-engine (github/awesome-copilot) | Guide for HTML5 Canvas/WebGL/JS game engines, with templates (breakout, maze, Phaser platformer) and references. | Repo is MIT (GitHub, Inc.). Free. Login: No. | Use directly. Web-game basics and templates. Low value for the 3D RPG, which is Unity/Blockbench. Good if we make a browser prototype. |
| multiplayer-game (rivet-dev/skills) | Guide to building multiplayer games with RivetKit: tick loops, netcode models, interest management, anti-cheat checklist. | No licence found. The repo has no LICENSE on its page and the pinned-commit LICENSE returned 404. Login: Account or paid tier not stated. Pushes Rivet Compute deploy. UNVERIFIED. | Study only. The netcode, interest-management and anti-cheat checklists are good reading. We should not adopt the RivetKit stack. |
| game-developer (Jeffallan/claude-skills) | Unity and Unreal gameplay skill: ECS, physics, netcode lag compensation, AI, 60 FPS rules, with reference files. | MIT (frontmatter and LICENSE). Free. Login: No. | Use directly (with caution on overlap). Overlaps unity-* skills. Adds Unreal C++ and netcode/ECS references. Mostly a duplicate for Unity work. |
| game-ui-design (omer-metin/skills-for-antigravity) | HUD, menu, inventory, controller-nav and diegetic UI skill with patterns, sharp-edges and validation files. | Apache-2.0 (converted from Vibeship Spawner Skills, credited). Free. Keep the NOTICE/credit. Login: No. | Use directly. Real game-UI depth (sharp edges, validations). Nothing installed covers game UI in detail. |
| game-design-theory (pluginagentmarketplace) | Reference on MDA, flow, Bartle types, reward schedules and balance. | Custom "All Rights Reserved" licence: own use and modification only, no sublicensing or redistribution, indemnity clause, revocable. Free to run. Login: No. | Study only. The content is textbook theory we already get from the Game Studio design skills. Not worth the licence strings. |
| game-feel (gamedev-skills/awesome-gamedev-agent-skills) | Juice skill: trauma screen shake, hit-stop, squash and stretch, with Unity Cinemachine and C# patterns and accessibility limits (WCAG 2.3.1). | Repo is Apache-2.0 (same as installed router NOTICE). Free. Login: No. | Use directly. Unity-ready juice patterns plus photosensitivity rules. Not installed (router only points to it). |
| game-ui-ux (gamedev-skills/awesome-gamedev-agent-skills) | HUD and menu skill: anchors, safe areas, gamepad focus, screen stack, Unity UGUI/UI Toolkit. | Apache-2.0 (same repo). Free. Login: No. | Use directly. Unity UI scaling and gamepad focus rules. Overlaps a little with game-ui-design. Pick one as the main. |
| threejs-game-ui-designer (majidmanzarpour/threejs-game-skills) | One of nine three.js game skills (director, gameplay, graphics, UI, debug, QA, plus 3D, image and audio generators). UI skill covers HUD, menus, touch, safe areas. | MIT. Free. Login: Core skills need nothing. The generators need keys: Tripo (3D), Gemini (images), ElevenLabs (audio). | Use with conditions: use the UI/gameplay/QA/debug skills only. Skip the three generator skills (paid or keyed).. Only useful for a three.js web project. Not for Unity. The Atlas side project could use it. |
| develop-web-game (openai/skills, not found) | OpenAI skill for HTML/JS games with a Playwright test loop (`render_game_to_text`, `advanceTime`). | Licence UNVERIFIED. The GitHub paths I tried returned 404. Only third-party listings describe it. Login: Playwright only, no paid API per listings. A Claude Code repack exists via Trail of Bits (UNVERIFIED). | Study only until the licence is confirmed. The idea of a deterministic test loop (text state plus time-stepping) is worth copying for web prototypes. |
| gokayfem/shader-skills | Agent skill `shader-art-coding`: 186-function GLSL library, bundler, 11 Shadertoy examples, guides for SDF raymarching, terrain, water, clouds. | MIT, credits in CREDITS.md. Free. Login: No. Its eval suite is marked "paid, manual", so skip evals. Needs Node 22.20+ to install. | Use directly. GLSL and Shadertoy only. HLSL and Unity ShaderLab are out of scope. Good for sky, cloud and water ideas and for the lore-map web tool. Needs porting for Unity. |
| fragcoord.xyz/s/ciytgaml | A procedural cumulus "Clouds" GLSL fragment shader by @freeborn (raymarch, sun shadow, silver lining). | MIT, but credit @freeborn and link the page (page asks for it). Login: No login seen. | Use directly (with credit). A cloud look reference. "Heavy" tag, so it needs a cheaper version for the game. |
| Hugo-Dz/spritefusion-sprite-normals | Rust CLI and WASM tool that makes normal maps for pixel-art sprites, sheets and GIFs. | MIT. Free. Needs Rust 1.85+ to build. Login: CLI and WASM run locally, no login. A hosted site, API and MCP are linked but their terms are UNVERIFIED. Do not use them. | Use directly (local CLI only). Normal maps for 2D sprites. Our textures are 3D Blockbench pixel art, so it is a small help (lit pixel icons, 2D UI). Pair with a texture-artist skill rules. |
| yihui-dev/awesome-opus5-5-videos | Catalogue of about 703 viral Opus 5.5 videos with their prompts (motion graphics, 3D scenes, games). | MIT. Each video and prompt belongs to its creator. Free. Login: None to read. Running prompts needs a Claude model. Skillry remake site: terms UNVERIFIED. | Use directly (prompts as reference, give credit). A prompt library for HTML/Canvas/Three.js trailer ideas. Check each prompt for paid services. |
| lemomo-ai/lemo-opuscar | Toolbox with 99 film styles where Claude writes code that draws, scores and narrates a short film (canvas and WebGL, frame by frame). | Code MIT. Docs (style prompts) CC BY-NC 4.0, so no commercial use without a licence. Films CC BY 4.0. Voice tracks excluded. Login: Core needs no login. 3 styles need an image generator (Codex CLI login). Edge TTS is an online service, Doubao TTS has its own terms. Kokoro TTS is the local default. | Use with conditions: code MIT only, write our own style docs, use Kokoro (local) for voice, skip the 3 image styles.. Best pipeline example: director, technique and styleboard docs, frame-by-frame render. Strong for trailers. |
| mexicat/pdoom-video | Code-rendered music video with word-synced typography (three.js, bun, Vite, headless Chrome, ffmpeg), plus Demucs/Whisper timing tools. | Code MIT. Fonts keep OFL. Song and lyrics are NOT covered. Login: No paid API. Analysis downloads about 4 GB of models. 4K render is heavy (about 23 GB RAM). | Use directly (code only, not the song). Timeline, post-processing (bloom, grain) and beat-sync ideas for a trailer. |
| JohnHeibel/PDoomVideo | Source for the same music video, made with p5.js and p5.brush rendered by headless Chrome and ffmpeg. | No licence stated. Login: No paid API. | Study only. Painterly p5.brush look and the chapter/storyboard layout. No right to reuse the code. |
| Vincentwei1021/mg-styles-15 | 15 ten-second motion-design films, each with prompt, style notes and full source (SVG, Canvas, WebGL, Three.js, one Blender film). | MIT. Third-party assets CC0, BSD-3 and OFL. Fonts not included. Login: No paid API. Needs Node 22.12+, Chrome, ffmpeg, Python 3.11+. | Use directly. Short, reusable style templates for 10-second social clips and trailer stings. |
| JohnHeibel/ClaudeAnimationBase | Starter kit for hand-painted cartoon animation (Clawd character, 31 emotions, guide) using p5.js, p5.brush, Chrome and ffmpeg. | MIT. Free. Login: No login. Needs a Claude model to drive it. | Use directly. Hand-painted look and emotion-acting guide. Fits the warm warm tone. The Clawd character is not ours, so draw our own. |
| athemeroy/awesome-claude-5-5-videos | Curated research on 424 posts: styles, colours, workflows, prompt templates, links to open-source projects. | Writing CC BY 4.0 (credit needed). Linked works belong to their creators. Login: None to read. Mentions Seedance (paid) in links. | Use with conditions: read and credit it. Do not use linked paid tools.. Trailer style and colour research, no code. |
| joeseesun/opus-video-prompts | Chinese-language list of 18 prompts and 54 cases for code-made videos (Canvas, p5.js, Three.js, Remotion, Manim, Blender). | No licence stated. Authors keep copyright. Login: Many cases use paid keyed services (Higgsfield, Runway, Seedance, fal, ElevenLabs, Gemini TTS). Remotion terms UNVERIFIED. | Study only. Storyboard-first and "banned effects list" tips. Learn from the nine technical routes. |


