---
name: safe-github-publishing
description: Publish and maintain public GitHub projects safely and honestly. Use when turning a local project into a public repo, before any git push, when cleaning a project for open source, writing a README or folder layout, contributing to someone else's repo, or describing open-source work in an application (for example Claude for Open Source). Prevents leaked secrets, junk commits, broken CI from line endings, and inflated or fabricated activity.
---

# Safe, honest GitHub publishing

You are helping someone publish work on GitHub, often a beginner. Two goals: **nothing private leaks**, and **everything shown is real**.

## 1. Before the first commit
- **Identity:** check `git config user.email`. Suggest GitHub's no-reply address (`ID+USERNAME@users.noreply.github.com`, shown in GitHub's email settings). Commits still count on the profile, and the real email stays private.
- **`.gitignore` comes first.** The `.gitignore` file itself **is** committed: it protects the repo on every machine. Cover:
  - secrets: `.env`, `.env.*`, `*.pem`, `*.key`, `id_rsa*`, `.npmrc`;
  - environments: `.venv/`, `venv/`, `node_modules/`, `__pycache__/`;
  - data and output: logs, databases (`*.sqlite`, `*.db`), caches, downloaded data, build output (`dist/` unless it is the product), archives (`*.zip`, `*.tgz`);
  - OS and editor junk: `Thumbs.db`, `desktop.ini`, `.DS_Store`, `.idea/`, `.vscode/` (unless shared settings are intended).
- **Private notes:** handoff files, AI-agent instructions or personal TODOs often contain names, paths or account details. Ignore them, or publish a cleaned copy (for example `docs/ROADMAP.md`).
- **`.gitattributes`:** mark checksummed or byte-exact data as `-text` (for example `*.csv -text`). Otherwise Git on Windows converts the line endings, the checksums change, and tests fail on one OS only.
- **Layout:** keep the repo root to the essentials (README, LICENSE, CONTRIBUTING, config). Group everything else in clearly named folders, and give each folder a one-line purpose in the README.
- **License:** pick one deliberately. MIT for code and CC BY 4.0 for docs are common choices. Credit third-party data and code in the README.

## 2. Before every push
1. `git status`, then `git diff --cached --name-only`: read the exact list of files about to be published.
2. Confirm nothing from the ignore list above is staged.
3. Grep the staged files for leaks: the user's real name and username, email addresses, `C:\Users\` and `/home/` paths, `api_key`, `secret`, `token`, `password`, `BEGIN RSA` / `BEGIN OPENSSH`, and service or account IDs. Fix the file or the ignore rules; never "just push and delete later". Git history keeps everything.
4. Run the project's tests locally if it has them.
5. After pushing, check CI once (`gh run list --limit 1`) and fix real failures. A failure on only one OS is often line endings or path separators.

**If a secret was ever pushed,** rotate it immediately (revoke the key, password or token). Removing it from history afterwards is not enough, because it may already be copied.

## 3. Commits
- Small, real, logical commits with clear messages (what changed and why).
- **Disclose AI help** if the project or the user wants it, for example with a `Co-Authored-By:` line.
- **Never fabricate activity:** no backdated commits, no empty or trivial commits to fill the contribution graph, no fake stars, forks, downloads, users or testimonials. Profile padding is easy to spot and destroys trust.

## 4. Contributing to someone else's project
- Pick projects you actually use. Look for `good first issue`, `help wanted` and `documentation` labels in projects with recent merges and responsive maintainers.
- **Read CONTRIBUTING.md first.** Look for a CLA, DCO sign-off (`git commit -s`), the code style, and especially any **AI-generated contribution policy**. Some projects ban or restrict AI-written code: respect that, and disclose AI help where asked.
- **Comment on the issue first** and ask to be assigned. Don't take issues someone else is working on.
- One focused PR per issue. Explain what you changed and how you tested it. Never open bulk typo-fix PRs to inflate a PR count.
- The user must understand and stand behind every PR opened in their name. Get their OK before opening one.

## 5. Describing the work honestly (applications, profiles, posts)
- Only state numbers the user can see right now: stars, downloads, dependents, merged PRs, contributors. Never estimate reach as if it were measured.
- Keep "my own repositories" separate from "contributions to other projects".
- A new project is fine to present as new. Say what gap it fills and what is next.
- When sharing in communities, follow each community's self-promotion rules. Post as the user, from their accounts, and never ask for stars or upvotes.

### Claude for Open Source (example program)
https://claude.com/contact-sales/claude-for-oss (terms: https://www.anthropic.com/claude-for-oss-terms). The listed criteria, as of December 2026, are any **one** of:
- maintaining a package with **500+ dependent repos, 100+ dependent packages, or 200,000+ monthly downloads** (npm, PyPI, crates.io, RubyGems or similar);
- being a listed **core maintainer or committer** of a recognized project or foundation (CPython, the Rust team, the Node.js TSC, an Apache PMC, CNCF, Kubernetes, the Linux kernel, Django, Rails or similar);
- **100+ PRs merged into repos you don't own** in the last 12 months;
- a repo with **20+ unique external contributors** with merged PRs in the last 12 months;
- a repo with an **OpenSSF criticality score of 0.4 or more**.

There is also a route for "apply anyway" when the ecosystem quietly depends on something you maintain. Check the page for current terms. Tell the user plainly whether they meet a criterion today. A new repo does not, and the honest routes are real adoption and sustained genuine contributions.
