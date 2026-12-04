# Publishing and open source

Link, do not duplicate: the full routine is in the public `safe-github-publishing` skill.
See `skills/safe-github-publishing` in the same skills repository (the Claude Skills repo this file lives in). It covers identity, `.gitignore`, pre-push checks, line-ending traps and honest activity.

## 1. Rules that came from real work
- Publish generally useful knowledge publicly; keep only personal details private. This skill itself is split that way: a public field-notes version and a private full version.
- Before every push: `git status`, then `git diff --cached --name-only`, read the exact list. Never commit `.env`, secrets, venvs, data, logs or OS junk. The `.gitignore` file itself is committed. Each README documents the folder layout.
- Private files (research folders, handoff notes, zips, agent instructions) are ignored, or published as a cleaned copy.
- Never fabricate activity. Honest status beats a stretched claim. For a programme with hard criteria (for example 500+ dependents, 200k monthly downloads, 100 merged external PRs in 12 months, 20 external contributors, OpenSSF 0.4 or more), say plainly when you do not meet them.
- Branch workflow: Claude works on `claude/*` branches and opens PRs; the owner reviews and merges; never push to main. Create repos with `gh repo create --add-readme` and branch from `origin/main`. `gh` must be logged in first.
- Commit policy is per project: local commits freely in some, only when asked in others. Never commit while a worker is still editing the tree; stage explicit paths. Do not commit `.env.local` or exported data folders.
- A paused project records exactly what is blocked (not logged in, nothing pushed, two candidates), so resuming is a single question.
- Ask maintainers before any external submission or contact (science tools, upstream PRs).
- Attribution: keep the exact notice some data sources require (TMDB notice; JustWatch where streaming data shows). Credit CC-BY sources (for example the `unslop` checklist). No ads, paywalls, affiliate links or donation prompts in a non-commercial app. Keep tokens server-side; `.env.example` documents every variable.
- Legal pages: keep `[FILL IN]` placeholders (operator, contact, country, minimum age, host) until release, then ask once.
- Do not publish private-use mod bundles or exported author assets.
- When an agent finds something odd in the user's own account data (a status they set on purpose), treat it as their choice. Fix code only.

## 2. Release notes for a mod or add-on
- Put the version number in the pack name; bump it every build; write the next build number at the end of each handoff section.
- Never overwrite a released file. Same pack UUIDs upgrade a world in place.
- Tell users what the build contains, and what was not verified in game.

## 3. Mobile and portal publishing
- See `web-games-and-portals.md`. Submit exactly the production build; delete preview repos after review.

