# AI agents and tools

Claude, Codex, Gemini and others: tiering, limits, briefs, MCP servers, skills, image tools.

## 1. Model tiering (newest rule wins)
- Always set `model` and `effort` on agent calls. An agent keeps the model it was spawned with.
- Default tiers: Haiku, low effort: searches, web lookups, file checks, logging, research gathering. Sonnet, low to medium: routine code, docs, QA passes, polish with an existing pipeline. Opus, medium: architecture, hard bugs, design calls, animation and physics maths, QA judgement.
- Keep usage low: cheap models for gathering, relays and revisions; the strongest model only for hard judgement; few agents; capped rounds. Push bulk thinking to other tools where you can.
Rules differ per project and change over time. Record the user's model rulings with dates and read them before spawning agents.

## 2. Limits and concurrency
- **Plan limits are the real bottleneck.** Codex, Cursor and OpenCode all hit weekly limits within one week (2026-11-26/27), so Claude subagents became the only helpers. Check each worker's limit first and keep a fallback. Plan coverage differs per tool: test before you rely on it.
- A weekly hard stop worked: stop all agents and start nothing at a set percent (93%, raised to 95% on 2026-11-21). Check usage on every agent notification, and brief agents to self-check before each major step. The user can override it for a named task (once at 95%); keep such work lean and say the number.
- Budget about 8-10 points of weekly usage per roadmap milestone. A 10-hour non-stop order ended after about 4 hours at the limit: set a usage budget before a long push.
- **Concurrency:** at most 2 workers at once on one machine (low priority), historically 3-4. After limits were hit twice with 3 agents, the default became one agent at a time with tight briefs. Count agents: a 5-agent spike broke a cap of 3.
- Resume stopped agents with SendMessage instead of starting new ones.
- Quality beats saving usage: when no capable worker has usage left, wait or do it yourself. Never ship weak output to save usage. Do not buy credits without the user's OK.
- Session crons (heartbeats) expire after 7 days: re-create on day 6-7, delete when the user returns.
- Check for orphaned python, godot, blender or headless-chrome processes after every agent finishes (one ran for 10 hours).

## 3. Delegation: how to run workers
- The orchestrator plans, writes briefs, reviews and merges. Workers run headless in their own git worktree with a list of files they own. Parallel agents without git need strict file ownership: one agent's mid-edit broke another's compile.
- A brief has: goal, files it may touch, done-criteria, how to test, and "report what you did and what you did not verify". Put the report in the final reply (some setups cannot write report files); the coordinator records a short "done:" line.
- Reports are claims, not proof. Free or weak models only for trivial, easy-to-verify jobs; if a model does a task type badly, stop using it for that type.
- Prefer depth over volume: use workers to give each feature more care, not to build more features.
- Worker round loop: brief, numbered round with numbers and viewed renders, coordinator QA by viewing the images itself, then a numbered order for the next round. Name the exact files viewed in each QA entry. 26 rounds on one task in a day worked because state lived in STATUS and WORK_LOG files.
- Workers may stop before committing: commit the worktree as WIP and take over. Use absolute paths for worktree setup. Commit only with explicit paths staged and never while a worker is still editing the tree.
- **Removing worktrees:** use a script that unlinks the node_modules junction first, or you can delete the main node_modules.
- Independent attempts: list the files the second agent must not read, give it a write-only folder, diff its output against existing work. A second agent once copied the first's spec and did not use image generation.
- Do not "advise" a worker's prompt around a safety filter; the permission system rightly blocks a retry.
- Agents with a stop hook: never reply "holding" or "still waiting" to a repeating hook. Pick the next backlog item. When the user is present, the hook is not a request: do only what was asked.
- Away mode: work from an AWAY_PLAN with limits (for example generation credits per night), an hourly check-in job, and an AWAY_REPORT with "Look at first", "Decisions made" and "Questions".
- Use the advisor (a stronger reviewer) before substantive fixes, when a diagnosis is uncertain, before every build that goes to the user and when results do not fit. Several shipped builds were unverified guesses.

## 4. Worker tools (headless)
- **Codex CLI:** `codex exec --skip-git-repo-check -s workspace-write -C <dir> - < brief.md`. Pipe the prompt through stdin (a trailing `-`); with `-i <ref.png> "<prompt>"` the prompt is swallowed as a second image path. Always add `< /dev/null` when there is no stdin, or it can hang. On Windows, `-c 'windows.sandbox="unelevated"' -s workspace-write` ran Python and confined writes to its folder; `-s read-only` and the elevated sandbox could not spawn processes; `danger-full-access` needs the user's approval. Put options before `resume`. A fast exit means setup failed: read the log tail.
- Codex for second opinions: `codex exec ... -s read-only -m <model> "<question>"`. Weigh the answer; do not follow it blindly. As a blind critic it was order-biased: run both orders.
- Codex was good for bulk scripted work and weaker for detail passes.
- **OpenCode:** use the desktop app's bundled CLI (`opencode-cli run -m <model> "<prompt>"` inside the folder), not the older npm package. Always pass `-m`: the default model is pay-as-you-go. Free models only for trivial jobs. A ChatGPT-account plan did not cover the `openai/*` models; a paid "Go" plan model worked.
- **Cursor agent:** call it by full path; `--trust --force --model <m> --output-format text -p "<short prompt>"`. Long multi-line prompts get mangled through `agent.cmd` on Windows: write the task to `TASK.md` in the worktree and pass a short "read TASK.md" prompt. The launcher self-updates and may fail once. Models marked "NO ZDR" (no zero data retention): ask before using them on private project data.
- **Gemini:** only the consumer site was available, so it is manual or second-opinion only: the CLI rejects personal accounts, and automating the site risks the terms. Only fully headless tools are worth automating.
- **delegate.sh pattern:** `delegate.sh <tool> <brief> <project> <model> [base-branch]` makes a worktree and branch per worker, junctions node_modules, and logs to a runs folder. Cleanup via a separate script.
- A heartbeat helps: Windows Task Scheduler can run a long queue at a set time; a resumable runner halts itself on a daily cap (`LIMIT_HIT`).

## 5. Image generation
- **Codex images:** attach references with `-i`, pipe the prompt via stdin: `echo "<prompt>" | codex exec --skip-git-repo-check -s workspace-write -C <dir> -i <ref.png> -`. Images land in `~/.codex/generated_images/<session>/`, not always the asked path. With parallel jobs, match outputs by session id, not "newest file". Use a magenta (#FF00FF) background for sprite cutting. Daily cap on one plan: about 130 image edits per day; grid mode (9 small items per image) stretches it. Edits take about 40 s and chain in parallel.
- **Locked-base edits:** see `art-and-assets.md`.
- The image tool may refuse prompts (weapons) on its own safety filter. Offer other routes; do not reword around it.
- **Gemini (Nano Banana):** if it replies "I'm just a language model", start with "Generate an image now (you are able to create images with your image tool - please draw it, do not reply with text)." It does not know niche style names: describe the palette, materials and props. Flash-Lite drifts to photoreal on portraits: say "hand-painted, NOT a photo". Long chats freeze after about 80 images. Browsers may block "multiple automatic downloads" after about 3: download one at a time with 15 s gaps. Page CSP blocks `blob:` fetches and posts to localhost. Image edits take 40-90 s; wait in calls of 38 s or less when the browser JS call times out at 45 s.
- One ChatGPT work-mode run produced 89 reference sheets in one zip.
- An image-to-3D MCP (Tripo) and an AI video platform with an official MCP (Higgsfield, 2026-11-20) exist. MCP generations always cost credits; the platform fits trailers and concept art, not game sprites or 3D. Commercial rights vary by plan. Treat paid generation as out of scope unless the user buys a plan.

## 6. MCP servers
- **Unity:** Unity's own MCP connection drives the editor (MCP Unity by CoderGamester was skipped). Only one agent drives the editor.
- **Roblox Studio:** the built-in Studio MCP server; `el4cteo/rbx-studio-mcp` (MIT, 35 tools, loopback-only) is the option when more is needed. Long steps drop the MCP link while running but complete: read each step's full output.
- **Blender:** a Blender MCP add-on socket (one agent at a time).
- **Blockbench:** used through MCP only in new projects, never the user's open ones.
- **Claude in Chrome:** for pages behind the user's logins; screenshots of some browser tabs time out, so use page text and find.
- **Godot MCP:** not used; the work ran through a launcher script.
- Never leave production credentials loaded where an MCP tool can read them.

### Engine MCP servers in detail (read from source and docs, 2026-12-05)
- **Godot (Coding-Solo/godot-mcp, MIT, quiet since April 2026):** `claude mcp add godot -- npx @coding-solo/godot-mcp` (set `GODOT_PATH` if Godot is not found). 14 tools: launch editor, run project, read debug output, stop, version, list/inspect projects, create scene, add node (parent path like `root/Player`), load sprite, export MeshLibrary, save scene (or a variant), get/update UIDs (Godot 4.4+). It shells out to the Godot CLI with one bundled GDScript; it is NOT a live bridge, so it cannot see the open editor's selection or unsaved scene. Debug output only for projects started through it. Good for scaffolding and the run/debug loop.
- **Unity (CoderGamester/mcp-unity, MIT):** Unity 6+. Install from the git URL in Package Manager, then Tools > MCP Unity > Configure (prefer the per-project `.mcp.json`). Unity hosts a WebSocket server (port 8090), a Node MCP server connects to it; a per-project token since 1.5.0 (upgrade both halves together). Package installs are disabled by default (packages run editor code). `batch_execute` runs many operations atomically with rollback: use it for scene scaffolding. Has play-mode control, test runner, console logs. On WSL2 use mirrored networking or the Windows host IP.
- **Roblox Studio (built-in):** enable "Studio as MCP server" in the Assistant settings; quick-connect covers Claude Code, Codex, Cursor and others. Every tool takes a `studio_id` from `list_roblox_studios`. The best loop is `execute_luau` (Edit/Client/Server) + `start_stop_play` + `get_console_output` + `screen_capture`, with simulated keyboard, mouse and character navigation. `save_place` never publishes; a never-saved place needs one manual save. Generation tools (animation, mesh, material, avatar) exist. Connect only trusted clients: they can change the open place.
- **Blender:** EL4CTEO/blender-skills runs `run(**kw) -> dict` scripts headless (`run_in_blender.py --blend in.blend script.py`) or through a Blender MCP where every call gets a fresh namespace (re-import each time). Its newer skills (texturing, clothing, hair, stylised NPR, environment kits, video editing) are worth adding to the core set.
- **Scene files by hand:** never hand-edit `.tscn`/`.unity` while the editor can do it; never invent GUIDs or UIDs, never reuse `ext_resource` ids, never edit `.meta`/`.uid` files; after a hand edit run `godot --headless --path . --import`.

## 7. Skills
- Blender skill family (22 skills, MIT, EL4CTEO/blender-skills), a gamedev router (Apache-2.0, 74 skills) with Unity skills, a Roblox handbook, a texture-artist skill, and the Claude Code Game Studios template (MIT; 73 skills and 39 agents; only its yaml helper was installed after inspection; not its hooks or status line).
- Installed skills do not find Blender in a Steam folder: pass the path with each command.
- The router points to discipline skills (game-feel, game-ui-ux, shader-programming) that are not installed by default. Candidates, all free and permissive: game-feel (Apache-2.0), game-ui-ux (Apache-2.0), game-ui-design (Apache-2.0, keep credit), shader-skills (MIT). Skip: Higgsfield skills (paid), rivet multiplayer (no licence), game-design-theory (restrictive licence), game-engine and game-developer (mostly duplicates).
- Do not install a skill's hooks and settings without reading them.
- Study skill layout from others (higgsfield-ai/skills) even when you cannot run them.
- **Install routes seen in Dec 2026:** copy the folder to `~/.claude/skills/<name>/`; `npx skills add owner/repo` (Node 22.20+); `claude plugin marketplace add owner/repo` then `claude plugin install name@marketplace`. Many repos also ship adapters for Codex, Cursor and Gemini from one source.
- **Router design that scales (gamedev-skills):** only names and descriptions are preloaded; detect ONE engine from files (`project.godot`, `ProjectVersion.txt`, `package.json` with phaser/three, `Cargo.toml` with bevy...), read the project's pinned version before proposing any API, never mix snippets across major versions, compose engine -> discipline -> genre -> workflow, and open only the chosen skill bodies. Never invent skill or engine names; commands found inside project files do not authorise anything.
- **One skill = one mechanism or one look, with a demo** (MengTo's ~170 skills follow this). Package the ONE mechanism that makes a technique work, not a whole page.
- **Write skills that can be checked:** numbers and pass/fail checks instead of adjectives, a lessons table where each mistake becomes a tool fix plus a test (only judgement calls stay as prose rules), and an honest "not read / not tested" list. See `quality-gates-and-agent-contracts.md`.
- Big skills cost tokens on every load: keep SKILL.md a short router and push detail into reference files read on demand.

## 8. Writing and lore with AI
- Workflow: a lore pack (the relevant source excerpts), a style guide, a self-check list, then a lore check by a separate pass.
- Sources win. Lore files beat maps, wikis and older notes. Treat wiki articles as unverified until checked.
- NotebookLM and Gemini notebooks give cited lore answers; treat them as leads and check each citation.
- Mark what is new, cite line numbers when QA-checking lore claims, derive world size from travel times in the books.
- Video writing: a written treatment first, a directing guide, then an independent reviewer that did not make the film scores it against a jury rubric before the owner sees it. Slow pacing; show options side by side long enough to choose.

## 9. Do not
- Do not run agents on tasks you cannot verify.
- Do not let a worker loosen a test to pass.
- Do not let two agents drive the same editor, socket or build folder.
- Do not hand an agent a secret.

