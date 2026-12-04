# Web 3D (three.js, R3F, assets, performance)

Studied 2026-12-05 from the three.js migration wiki and source, meshoptimizer/gltfpack source, three.quarks, drei, react-three-rapier, yuka, Crucible, Noxe and the Elemental Sandbox VFX repo. Versions move monthly: re-check before pinning.

## 1. Versions and pinning (Dec 2026)
- three.js **r187** (npm `0.187.0`) is the latest release; r188 is on dev. Pin the exact version. Upgrade old projects in steps of about 10 releases, because deprecation warnings only last 10 releases.
- R3F stack must move together: `@react-three/fiber` 9 + React 19 + drei 10 + `@react-three/postprocessing` 3 (fiber >= 9.7) + `@react-three/rapier` 2. A React 18 project stays on fiber 8 + drei 9 + rapier 1.
- Engine baselines for other stacks: Phaser 4.2.1, PixiJS 8.23, Godot 4.7.2, Unity 6.3 LTS, Unreal 5.8.4, Bevy 0.20.1 (from gamedev-skills VERSION-SUPPORT, 2026-11-30).

## 2. three.js breaking changes that bite agents (r177 to r188)
| Old | New / rule |
|---|---|
| `THREE.Clock` | `THREE.Timer` (core since r179). Call `timer.connect(document)` or background tabs give huge deltas. |
| `PostProcessing` (WebGPU) | `RenderPipeline` (r183) |
| `RGBELoader`, `RGBMLoader` | `HDRLoader`; RGBM removed (r180) |
| `renderAsync()`, `computeAsync()`, `waitForGPU()` | sync calls on an initialised renderer: `await renderer.init()` or use `setAnimationLoop` (r181) |
| `KTX2Loader.detectSupportAsync()` | `detectSupport(renderer)` after `await renderer.init()` |
| `PCFSoftShadowMap` | gone; `PCFShadowMap` is soft now (r182/r186) |
| `DRACOLoader.setDecoderConfig()` | deprecated; Draco becomes WASM-only (r185) |
| `SimplifyModifier.modify()` | now async, built on meshoptimizer (r186) |
| `FileLoader.load()` return value | returns nothing; use `onLoad` (r184) |
| FBX +Z-up manual rotation | FBXLoader converts to +Y-up itself (r184): delete your fix |
| `LightProbe` | deprecated (r188): use `scene.environment` or `LightProbeGridWebGL` |
| editing `.matrix` with `matrixAutoUpdate=false` | also set `matrixWorldNeedsUpdate = true` (r185) |
| r188 lighting | Ambient/Hemisphere add specular to Standard/Physical; multi-bounce AO is weaker on bright/metal: re-tune fill light and AO |

- **WebGPURenderer** (`three/webgpu`) tries WebGPU and falls back to WebGL2 automatically (`forceWebGL:true` to force). Antialias is off by default and only 4 samples on WebGPU. After r185 use an opaque `scene.background` or clear colour (premultiplied alpha). For portals and phones, `WebGLRenderer` is still the safe default; use WebGPU only if you accept and test the fallback.
- **Colour management:** working space linear sRGB, output sRGB, tone mapping `NoToneMapping` by default. Set `map.colorSpace = SRGBColorSpace` on colour/emissive textures only; normal/roughness/metal/AO stay `NoColorSpace` (GLTFLoader does this). Hex colours are read as sRGB. Vertex-coloured low-poly packs (polyfork) are authored for **no** tone mapping: ACES makes them a third darker.

## 3. Loading assets
```js
const draco = new DRACOLoader().setDecoderPath('libs/draco/');      // ONE instance, reuse it
const ktx2 = new KTX2Loader().setTranscoderPath('libs/basis/').detectSupport(renderer);
const loader = new GLTFLoader().setDRACOLoader(draco).setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder);
const gltf = await loader.loadAsync(url);
```
- Only add the decoders the files need. Files already WebP + quantised (3dassets.dev) need none.
- Self-host decoders for portals (no outside requests). Dispose textures and geometry yourself; image bitmaps are not collected automatically.

## 4. gltfpack (meshoptimizer) is the delivery step
`gltfpack -i in.glb -o out.glb -cc -tc` is the standard web export (meshopt geometry + KTX2 textures).
| Need | Flags |
|---|---|
| Code finds nodes/materials by name | `-kn` / `-km` (otherwise meshes on static nodes get merged and names vanish) |
| Keep `extras` | `-ke` |
| Decimate | `-si 0.5` (ratio), `-se 0.01` error limit, `-slb` lock borders between parts, `-sp` permissive across seams |
| Cap textures | `-tl 1024`, `-ts 0.5`; `-tu normal` (UASTC for normal maps) with ETC1S for colour |
| WebP instead of KTX2 | `-tw` |
| No dequantise transform node | `-vpf` (with `-cc`) |
| Instancing | `-mi` (EXT_mesh_gpu_instancing), `-mm` merge instances |
| Animation | `-af 30` resample Hz, `-ar 12` rotation bits; `-ac` keep constant tracks |
- Use the native binary (the npm build has no texture compression and handles small files only). It does not read Draco input or unknown vendor extensions (they are dropped). Serve with gzip/brotli on top.
- Library rules (custom pipelines): weld vertices before simplifying; give UV weights 10-100 to protect seams; simplify each LOD from the previous one; LOD switch when `d * 2*tan(fov/2)/screenH * factor >= lodError`; order vertices coarsest-LOD-first for mobile GPUs.
- AI-generated meshes (Tripo/Hunyuan/AnyMove: 55k-5M triangles, 4K textures) must go through this before any web build.

## 5. Performance checklist (measured in real repos)
- Cap device pixel ratio (1.5-1.75 desktop, about 1 on weak phones); drei `PerformanceMonitor` can scale DPR 0.5-2 by measured fps.
- **Never add or remove lights at runtime** (every material recompiles). Create a pool at boot and park unused lights at intensity 0; a pool `acquire()` can return null, so guard it.
- `await renderer.compileAsync(scene, camera)` (or drei `<Preload all/>`) at boot: no first-use shader stutter.
- Instancing beats clever code: a lightning bolt drawn in the vertex shader from per-instance data = 2 draw calls for any detail. Merge static clusters; share materials; pool effects and decals.
- Update shadow maps once per frame; freeze static shadows (`shadowMap.autoUpdate=false`, drei `BakeShadows`). Re-centre one ortho shadow camera on the player instead of cascades (three/addons CSM silently breaks unregistered materials).
- Half-res post buffers, quarter-res bloom. Post-processing is the first thing to cut on portals.
- Count draw calls (`renderer.info.render.calls`): the Elemental Sandbox idles at 32 and peaks at ~186 with pooling.

## 6. Libraries worth using
- **three.quarks** (MIT): particles/VFX. One `BatchedRenderer` updated every frame. `new BatchedRenderer({target:'mobile'})` turns off soft particles and shrinks buffers for tile GPUs; `getRecommendedRendererSettings(profile)` gives a DPR cap. WebGPU build at `three.quarks/webgpu`; blending in WebGPU is linear (slightly lighter overlaps) unless you pay for `QuarksCompositor`. Effects from the editor at quarks.art load with `QuarksLoader`.
- **yuka** (MIT): game AI without engine ties. `EntityManager.update(delta)`; `Vehicle` + `steering.add(new ArriveBehavior(target, 3))`, `WanderBehavior(1,5,5)`, `ObstacleAvoidanceBehavior(obstacles)`, flocking needs `updateNeighborhood=true` + `neighborhoodRadius`. `StateMachine` with `enter/execute/exit`. `NavMeshLoader().load(glb)` then `navMesh.findPath(a,b)` and `clampMovement` to keep agents on the mesh; set a `CellSpacePartitioning` spatial index on big meshes. Sync to three.js with `setRenderComponent(mesh, cb)` and copy `worldMatrix`; yuka vectors are its own classes.
- **react-three-rapier**: `<Physics>` inside `<Suspense>` (lazy WASM, about 2 MB). Colliders: `"hull"` for dynamic bodies, `"trimesh"` only for static world geometry, hand-made compound colliders fastest. Keep the fixed 1/60 step; `"vary"` is non-deterministic. `updateLoop="independent"` + `<Canvas frameloop="demand">` for idle scenes. Instancing does not reduce physics cost.
- **drei**: `useGLTF` (Draco + meshopt on by default; pass a local decoder path for portals), `<Instances>`/`<Merged>` (one draw per mesh type), `<Detailed>` LOD, `<Bvh firstHitOnly>` for fast raycasts, `<AdaptiveDpr pixelated/>`.
- **GSAP**: free incl. commercial, but a custom "no charge" licence, not OSS. Fine for UI juice.
- **Tone.js** (MIT): audio needs `await Tone.start()` inside a user gesture; `Tone.Sampler` + `await Tone.loaded()`; procedural music keeps portal builds small.

## 7. Agent-friendly asset sources for web
- **3dassets.dev:** 22k GLB, new uploads CC0 but older ones keep their own licence: read each asset's `license` field. API `https://3dassets.dev/api/v1/assets?q=bench&style=low-poly`; use `cdnUrl` (immutable, CORS) in code. MCP `npx -y 3dassets-mcp`. Never create accounts or upload for the user (the CC0 attestation is irrevocable).
- **polyfork.dev:** 3.8k low-poly, real scale, vertex colours, one shared material. Licence: CC BY 4.0 or the Polyfork licence (no credit, but no re-uploading files as packs and no training a commercial asset generator). `.mjs` modules: only the default export `createAsset` is guaranteed, so `import * as asset`. Import map needs both `three` and `three/addons/`. Characters share one Mixamo-named skeleton with CC0 Idle/Walk/Run.
- **codepawl/asset-index:** 37.7k assets (Kenney, Poly Haven, ambientCG, Smithsonian, Quaternius, Megascans) with metre scale and a `redistributable` flag. `python tool/query.py metadata.parquet "wooden crate, 0.5 m, web" --free`. Ship only `redistributable` rows; Megascans needs your own Fab claim.
- **codepawl/pixel-atlas-glb:** 6,194 CC0 low-poly props with web/KTX2/LOD/mobile/collision tiers (AI-made source sprites: check portal AI rules).

## 8. Looks
- **Pixel-art 3D (Noxe pipeline):** render at output/pixelSize (1080p/4 = 480x270) into half-float MRT (colour + view normals + depth); orthographic camera at 45 deg azimuth, **30 deg elevation** (clean 2:1 lines), **snapped to whole pixels every frame** so nothing shimmers; composite: depth outline on the nearer pixel, highlight on convex creases, bloom at half/quarter res, exposure tone map, then quantise (4x4 Bayer levels, or OKLab nearest-two-palette with Bayer threshold); nearest-neighbour upscale. Use it as a post-process over real art, not to invent the art.
- **Oil paint (patch.gg/blendi):** world-pinned brush dabs; WebGL2 + three 0.186; about 4.5 ms/frame at 1080p on an RTX 4090, so test on weak devices first.

## 9. Agent loop for 3D scenes (from Crucible and the MengTo world skills)
1. Inspect the scene/IDs before editing. 2. Apply small batches tied to a revision number. 3. Look at a rendered still and judge the image, not the lint. 4. Checkpoint before risky changes. 5. Never submit an expensive render unseen; start at draft quality. 6. Keep one fixed review camera and a second angle so a fix that only works in one frame is caught.
