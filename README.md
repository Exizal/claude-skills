# Claude Skills

Small, practical [Claude Code skills](https://docs.claude.com/en/docs/claude-code/skills). Each one is a single `SKILL.md` that teaches Claude a routine I learned the hard way, so it follows that routine while it works with you.

| Skill | What Claude does with it |
|---|---|
| [safe-github-publishing](skills/safe-github-publishing/SKILL.md) | Publishes projects on GitHub without leaking secrets or junk. It checks every push, avoids the Windows line-ending CI trap, contributes politely to other projects, and keeps your activity honest. It also includes the Claude for Open Source criteria. |
| [web-game-portal](https://github.com/Exizal/web-game-portal-guide/tree/main/skills/web-game-portal) | Prepares HTML5 games for Poki, CrazyGames, GameDistribution, Yandex and itch.io. It lives in the [web game portal guide](https://github.com/Exizal/web-game-portal-guide). |
| [indie-dev-field-notes](skills/indie-dev-field-notes/SKILL.md) | Gives Claude field notes for building games, mods and tools with AI agents: measured QA gates, game-feel numbers, pixel art, shaders, 3D characters, audio and voice, landing pages, local AI on small GPUs, licence traps, portal lessons, and a table of about 170 evaluated tools with licences and verdicts. A short router points to one of 21 reference files per topic. |

## How to use a skill

1. Copy the skill's folder (for example `skills/safe-github-publishing/`) into either:
   - `.claude/skills/` inside your project, for that project only; or
   - `~/.claude/skills/` in your home folder, for all your projects.
2. Start Claude Code. It reads the skill's description and uses the skill when your task matches.

No installation and no code: a skill is just a Markdown file.

## Repository structure

| Folder | Purpose |
|---|---|
| `skills/` | One folder per skill, each with its `SKILL.md`. |
| `docs/` | The [project site](https://exizal.github.io/claude-skills/): reads the skills straight from this repository and lets you try the field-notes router. |

## Contributing

Found a step that is wrong, unsafe or out of date? Please open an issue or a pull request. Rules and program criteria change; corrections are very welcome.

## License

[MIT](LICENSE)
