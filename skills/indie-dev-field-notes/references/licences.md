# Licences and legal

Check the licence before you use anything. This is practical guidance from one team's rules, not legal advice.

## 1. The rules that work
- **Fine in a shipped game:** CC0, public domain, MIT, Apache-2.0, BSD, zlib, the Unlicense.
- **CC-BY:** fine, with an entry in the credits file. Keep each object's attribution (Sand3D dataset items).
- **No GPL, LGPL or AGPL code inside the shipped game.** GPL tools are fine for making assets (Blender, Git, GIMP, Audacity, pedalboard as an offline tool). A GPL hammer is fine; a GPL brick in the wall is not. Do not ship Blender code or the bpy module in a game.
- **FFmpeg** (LGPL with GPL parts): safe as an offline tool. If linked into a game, use an LGPL-only build, dynamic linking, with credits.
- **NC, ND and SA assets are out.** Share-alike would force your game open.
- **Academic-only or evaluation-only datasets are out** (TailorRig; MotionBricks' bundled sample clips).
- **No licence means no use.** Reimplement the idea instead (a repo with no licence showed a 3D-to-pixel trick: about 10 lines to redo).
- **Unknown source means do not use.**
- **Unity Companion License packages are fine** (do not copy sample code).
- **Read the LICENSE file** before you add any package. GitHub's API shows an SPDX id, but custom terms read as "NOASSERTION": read them.
- **AI-generated asset sets:** a CC BY dataset of AI models may not cover each generator's own terms. Treat as placeholders.
- **Dataset with custom licence:** keep an index for internal search only; ship rows flagged redistributable.
- Every third-party file goes under a ThirdParty folder with its licence file and a catalogue row.

## 2. Specific terms checked (Oct-Nov 2026)
- **Mixamo:** free and royalty-free in games; raw files not redistributable; needs an Adobe login. (Official FAQ blocked at the time.)
- **Megascans on Fab:** the Fab Standard Licence lets you use assets in a game in any engine and sell the game as long as the asset is part of the game. Not resold or shared on its own. The Fab EULA needs an Epic account.
- **NVIDIA Open Model License** (Kimodo) and MotionBricks weights: commercial use allowed; NVIDIA claims no rights to outputs. Read the full text before shipping.
- **Hi3D 1.0:** commercial use allowed but needs "Powered by Hi3D 1.0" shown, and a separate licence past 200k monthly players or $1M monthly revenue.
- **NVIDIA SimReady:** no licence stated.
- **Quaternius** (CHANGED 2026-12-05): the Quaternius Asset License v1.0 now covers the packs (commercial use, no credit, no resale or redistribution as assets, even modified). Not CC0 any more; older downloads may be. Record the licence version per pack.
- **Unity Personal:** free under $200k revenue and funding in the last 12 months.
- **GSAP:** free "standard no-charge" licence, commercial use allowed, not allowed in a no-code animation tool that competes with Webflow. Not open source.
- **Remotion:** free for individuals, non-profits and for-profits of up to 3 employees; paid above that.
- **YuE music model:** code Apache-2.0, weights CC BY-NC 4.0 plus a creator permission: individuals may monetise output with no fee; companies must ask. Read MODEL_LICENSE.
- **craftpix freebies:** commercial use OK, but no reselling the source files, no offering them in an app for export, no training AI on them.
- **Sketchfab, itch.io, OpenGameArt, Unity Asset Store, Fab free items:** per-asset licences. Take CC0 or CC-BY only.
- **archive.org 78rpm recordings:** do not ship (labels sued the Internet Archive; in the US only 1925 or earlier is free). Prelinger film: check each item.
- **Steam:** AI-assisted content must be disclosed. **Nexus Mods:** AI-content labels mandatory from 2026-11-03. **Bethesda:** a Skyrim-based game cannot be sold; paid Creations ban generative AI.
- **Mojang art:** study material only (one narrow exception for recoloured vanilla spawn eggs, by the owner's request).
- **Free styles:** study other games' principles; never copy assets, shapes or code.
- **Closed-source mods:** nest unchanged; never decompile. Private-use bundles never get uploaded.
- **Permission first:** if you want private files from an original author, get their permission and record who and when. One mod port exported its assets with the mod's own reader class after the author agreed; never crack encryption. Keep such exports private.
- **A style or asset library that was "free" can still need a login.** Agents do not log in for you.

## 3. Traps found on 2026-12-05: the code licence is not the whole story
Read the weights, data and asset licences separately from the code licence.

| Thing | Code | The catch |
|---|---|---|
| lumina-sfx | MIT | Its sound library is free in commercial games, but may not be redistributed as a pack, sample library, dataset or **agent skill**. Ship sounds inside games only. |
| CrisperWhisper 2.0 | Apache-2.0 repo | Weights are non-commercial research only (a paid product needs a licence from the maker). Same for Coqui XTTS-v2 and WhisperX's fr/de/es/it aligners. |
| Supertonic TTS | - | OpenRAIL-M weights: no impersonation without consent, no deception, must disclose AI. |
| NVIDIA cuDNN / CUDA DLLs | - | NVIDIA's EULA; the user must accept it, never an agent. Do not redistribute them in a repo. |
| unslop | CC BY 4.0 | Adaptations need the credit line "unslop by Damir Sokolovsky @heydamir". |
| lemo-opuscar | mixed, code MIT | Docs are CC BY-NC: learn from them, write your own text. |
| vork | "Preview License" | Source-available, not open source: free now (even commercially), but no selling, relicensing or hosting it as a service, and later versions may cost money. |
| Tailscale free plan | - | Personal use only. RustDesk is AGPL-3.0. |
| taste-skill | MIT | Bundled photographs carry their own credits and licences. |
| glsl-studies | MIT | Keep THIRD_PARTY_NOTICES for adapted snippets (Hoskins, Quilez, Narkowicz, Jimenez). |
| frostwind | MIT | Its music is CC BY 4.0 (credit); one track is a paid file not in the repo. |
| Paid generators (Tripo, fal, Seedream, Myrlin) | - | Output terms come from the service and the plan; some marketplaces reject AI-made assets. The owner signs up and pays, never the agent. |

- Voice and dubbing: clone only your own or consented voices, and label AI voices and dubs visibly (the EU AI Act asks for disclosure of synthetic media).
- Installers that fetch prebuilt binaries (`powershell -ExecutionPolicy Bypass`, `curl | sh`, `npx pkg@latest`) run someone else's code: read the script, check pinned hashes, never run as admin, and get the owner's OK first.

## 4. Licence questions to park for the human
When you cannot decide (a scan pack's rights, scene trees with no recorded source, a model licence with revenue caps), log the question in a "licence questions" file and continue with something else.

