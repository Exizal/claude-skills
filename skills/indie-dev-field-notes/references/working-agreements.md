# Working agreements

Habits that worked when a solo developer directs AI agents. Take what fits. These are defaults, and a project's own rules beat them. Write the agreements down in a rulings file with dates.

## 1. Decisions and questions
- Give a recommendation and make the call. Do not hand the developer a list of questions.
- Prefer reversible choices. Log each decision and its reason. The developer can override.
- Stop and ask only for: logins, passwords, account creation, downloads, deletions, platform terms, money and publishing. Batch these into one report at the end.
- Present several readings of an unclear request instead of picking silently.

## 2. Autonomy
- When the developer is away, keep working from the roadmap. Do not send status chatter, and do not answer a repeating stop hook with "holding". Pick the next backlog item.
- When the developer is present, do only what was asked. Propose extra work in one line.
- Do not make the developer a step in the loop: no "paste this", no required playtests, no approval gates for routine design choices. Verify offline, and state what could not be judged.
- A fresh-eyes reviewer agent can replace a human playtest for first-pass QA. Use a new agent each round.

## 3. Cost and usage
- Plan limits are the scarce resource. Use cheap models for gathering and relays, the strongest model for hard judgement, few agents, and capped rounds.
- Set a weekly stop line (for example 95%) and check usage on every agent notification.
- Quality beats saving usage: when no capable worker is available, wait. Do not ship weak output.
- Keep production free if the budget is zero: no paid assets, APIs or subscriptions without an explicit yes. State up front whether a tool is fully free.

## 4. What to send and when
- Send finished results only: one set per finished item with a short caption. No work-in-progress grids or masks.
- Ship builds only at milestones. Batch fixes, verify offline, list what the build contains and what was not verified.
- Never overwrite a file the developer edited after your export. Write a `_v2`.

## 5. Safety defaults
- Deletions go to the Recycle Bin or trash only. Put it in every agent prompt.
- Agents do not create accounts, log in or pass human checks. The developer does that.
- Do not invent restrictions nobody gave. Do not add self-promoting copy.
- When a standard quality complaint repeats, fix the whole class and add the rule to every brief.
- Keep a per-project memory of rulings. Rulings differ per project (subagent use, commit policy, art method), so read the project's notes first.
- Plain language for non-experts: define terms inline, hide detail behind a fold.
- Keep the machine usable: see `machine.md`.

