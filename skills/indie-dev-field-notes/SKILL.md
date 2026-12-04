---
name: indie-dev-field-notes
description: Field notes for indie developers who build games, mods, apps and video with AI agents. Use before starting or reviewing work on Unity, Godot, Roblox, Minecraft add-ons and mods, web or three.js games, web game portal submissions, Blender or AI art pipelines, code-made video, or multi-agent workflows (Claude, Codex, Gemini, MCP servers). Holds QA gates, agent tiering and usage-limit habits, licence rules, art-direction lessons, portal rejection lessons, and a table of evaluated tools and links with licences and verdicts. Router, read the rules below, then open the one reference file that fits.
---

# Indie dev field notes

Practical lessons from building games, mods and tools with AI agents. They come from real projects, mostly in Oct-Dec 2026. Newer lessons override older ones; files mark changes. Check licences, versions and portal rules again before relying on them: they go stale.

## The rules that matter most
1. **Think, then code.** State assumptions. Show alternatives. Minimum code that solves the problem. Touch only what the task needs. Turn every task into a check you can run.
2. **Reference first, research first.** No model without a reference sheet (silhouette IoU 0.95 or better, then eyes on 3/4 views and details). No mechanic without a short brief on 2-4 real games.
3. **Play it, look at it.** Logs, IoU and bots pass things that are wrong. View full-resolution close-ups and real-time captures. Never move a gate after you see the numbers. Prove a metric can fail.
4. **Fix the class, not the example.** When a complaint repeats, fix it everywhere and put the rule in every agent brief.
5. **One art director, one cohesive look.** Code-drawn art by many agents with no director read as "AI-made" and was rejected. Freeze the old look, approve one target slice, then convert.
6. **Agents: set model and effort, own files, brief tightly.** Reports are claims, not proof. At most 2 heavy workers at once. Check plan limits first and keep a fallback. Quality beats saving usage.
7. **Usage is the scarce resource.** Cheap models for gathering, the strongest only for hard judgement, a weekly stop line, and state in files so a stop loses nothing.
8. **Licences:** CC0, MIT, Apache, BSD, CC-BY (with credit) are fine. No GPL or LGPL code in a shipped game. NC, ND, SA, academic-only and no-licence assets are out. No licence means no use. Unknown source means do not use.
9. **Ship the exact production build.** Portals decline for quality (clones, no hook, AI-glossy art, no stranger playtest), not tech. Land in gameplay in 10 seconds.
10. **Batch builds, verify offline, version every build,** never overwrite a released file or a file the user edited (write `_v2`).
11. **Keep the machine usable.** At most 2 heavy jobs, low priority, hidden windows, no orphan processes, never both editor and Blender on low RAM.
12. **Never fabricate.** Not tools, numbers, results, activity or screenshots you did not see. Say what you could not verify.
13. **Safety first, then speed.** Deletions go to the Recycle Bin. Agents do not log in, create accounts, pass human checks, download without approval or spend money.

## Router: read references/X.md when...
| File | Read it when you... |
|---|---|
| `principles-and-workflow.md` | start a build, review work, write a brief, set up QA gates or a roadmap, or need testing and release rules |
| `engines-and-platforms.md` | work in Unity (batchmode, perf, shaders, clothing), Godot, Roblox (monetisation, loading, Studio), Minecraft Bedrock or Java, web 3D or canvas |
| `art-and-assets.md` | direct art, make or fit models, use Blender, texture, pick a look (PS1, pixel, cel), animate, rig, or choose free assets |
| `systems.md` | build water or physics, AI and locomotion, UI, saves, performance budgets, world scale or design checks |
| `web-games-and-portals.md` | prepare a browser game for a portal, handle a rejection, or run a release check |
| `ai-agents-and-tools.md` | choose models, run workers, hit usage limits, drive Codex, Gemini, OpenCode or Cursor, use MCP servers or skills, or generate images |
| `video-and-motion.md` | make a trailer, a code-made short, a cartoon or social content |
| `licences.md` | check whether you may use an asset, package, model or recording |
| `publishing-and-open-source.md` | push to GitHub, publish a mod, write a README or answer a programme application |
| `working-agreements.md` | set up how a solo developer and agents work together |
| `machine.md` | start heavy jobs, or hit RAM, disk, GPU or driver trouble |
| `links.md` | look for a tool, library or asset source: licence, verdict and when to use it |

## Linked public skills (do not duplicate them)
- `safe-github-publishing`: publish without leaking secrets or junk (https://github.com/Exizal/claude-skills/tree/main/skills/safe-github-publishing).
- `web-game-portal`: Poki, CrazyGames, GameDistribution, Yandex and itch.io requirements and a release checker (https://github.com/Exizal/web-game-portal-guide/tree/main/skills/web-game-portal).

## How to use this skill
- Open only the file that fits the task. Do not read all of them.
- Follow a statement only if it still fits. Versions, plan limits, portal rules and licences change.
- If you learn something general, add it to the right file with a date and the source. Mark a change to an old rule as CHANGED, with the date.

