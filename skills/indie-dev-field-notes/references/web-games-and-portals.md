# Web games and portals

Lessons from shipping browser games to portals. The full technical checklist is in the public `web-game-portal` skill; this file holds the lessons and the process around it.

**Link, do not duplicate:** see the `web-game-portal` skill in the Web Game Portal Guide repo: https://github.com/Exizal/web-game-portal-guide (skill folder `skills/web-game-portal`). It covers SDK rules, ad placement and the `web-portal-check` tool. Rule values were last checked in Nov 2026; verify against each portal's docs.

## 1. Why portals declined a game (public case: Lumi Lights)
- Poki and CrazyGames both declined a 15-mode puzzle game in Nov 2026 for **quality, not tech**. File size (2 MB), SDK use, 16:9 and 33 languages were fine.
- Reasons: 15 clones of saturated genres; breadth over depth (prototype feel); rapidly AI-assembled look; a mobile app retrofitted to the web; no real-player playtests; the hook not visible in the first minute; the reviewers were sent a test build with a fake-ad overlay; thumbnails showed characters, not gameplay; a generic name.
- Poki's guidance after a decline: improve substantially or keep risk low, do not over-invest, bring the next idea.
- Smaller portals (GameDistribution, Playgama, Y8, GameMonetize, itch.io) accept most working games. Spin off the 1-2 best modes with one original twist.
- Pivot from app stores to web portals only (2026-11-14): remove energy, in-app purchases, Pro tiers and ranks. An energy wait wall is bad on portals. Monetise with the portal SDK's ads (interstitial between rounds plus optional rewarded).
- Aim to be featured, not just accepted. Get outside eyes at release quality, not before.

## 2. Pre-submission checklist (lessons that bit)
- **Submit the exact production build.** Keep two builds per portal: production and test. The test build must never be submitted. One build per portal with only its own SDK script. A public preview repo can show reviewers the wrong build; delete it after review so the game is not "already on the web" if an exclusive deal is offered.
- **Land in gameplay.** First launch goes straight into play; the lobby or menu appears from the second visit. A portal "Full Launch" may require direct landing in gameplay and progress tied to accounts.
- **Store assets:** the thumbnail shows the gameplay hook and a character with strong contrast, readable at 128 px. The video opens on the best 3 s of real gameplay. Use a descriptive name. Re-shoot assets after any look change.
- **Load time:** target a first frame under 10 s. A 3D re-skin raised first load to 1.94 MB and 13-15 s on Slow 4G; meshopt-compressed models and a loading screen fixed it. A 2D game kept the build under 1 MB (444 KB, first input in about 110 ms). Painted backgrounds may justify 5-8 MB with WebP.
- WebP conversion scripts that delete PNGs: run only on builds that rewrite image requests to `.webp`.
- Poki rules gathered: desktop 16:9 frames (640x360, 836x470, 1031x580), full-screen mobile, no in-game purchases, no external requests or links, SDK only for ads, rewarded button not green and with a video icon, `gameplayStart` on first input and `gameplayStop` on any interruption, `commercialBreak` only when resuming, audio muted during ads, localStorage in try/catch, load under 10 s.
- Languages: a seven-language set (en, tr, de, fr, es, pt, ru) was the release target for a later game; translate after the text is final; get a native-speaker pass.
- A name check against catalogues before submission.

## 3. Release hardening
- Fixed-timestep physics (1/60 s quanta, interpolated render), or the race differs at 120/144 Hz.
- Strip dev query parsing and test hooks from the release build. Scan the bundle for `fake`, `debug`, test hooks and `console.log`.
- Favicon 404, blur silences audio, iOS resumes audio after an interruption, ignore pause during an ad, WebGL context loss pause plus reload prompt, block wheel and scroll keys, `user-select:none`, `viewport-fit=cover` with safe-area insets.
- SDK wrapper rule: nothing before init, no repeated event back to back, `gameplayStart` on first input, one `commercialBreak` per finished round. Unit test it.
- A release-check tool that runs the built `dist/<portal>` in headless Chrome with a fake SDK (and with it blocked) checks bundle, load, play, context, storage, screens, insets, quality. The public `web-portal-check` tool is the generic version.
- Things bots cannot verify (list them in the report): frame rate on a 2 GB phone, notches, iOS audio, 120/144 Hz, real SDK consoles (Poki Inspector, CrazyGames preview, GameDistribution console), audio after an ad, the rewarded button against portal rules, proofreading, age rating, store assets, a stranger playtest.
- When no stranger playtest is possible, substitute bots of mixed skill (including a careless-human bot) plus fresh-reviewer self-review, and say so.

## 4. Fresh-eyes reviewer loop
- A **new** agent per round (not the same one), told it is a portal curator who also plays the genre's top game, gets captured frames or video and returns accept or decline with ranked problems and frame names. Seven rounds each found things bots missed (lava not reading as rising, eliminations off-screen, contradictory HUD text, camera too high, an unfinished fail state).
- Gate: two consecutive approvals. Raise the bar to "would feature it" by comparing to the top 10 games of the genre. Fix every decline reason before the next round.
- Capture tool: a headless script that records frames at three sizes (1280x720, 844x390, 390x844), with zero console errors, text at least 12 px on phones and 0 overflowing labels as the slice gate.

## 5. Portal facts (Nov 2026; verify)
- Poki's preferred deal was understood as a web-exclusive five-year term with revenue share and selective entry.
- CrazyGames Full Launch needs the SDK, direct landing in gameplay, progress tied to accounts, and a first download of 50 MB or less. Basic Launch is easier.
- GameDistribution flow: SDK verified, game ID in an env var at build, zip with `index.html` at the root, rewarded ads enabled in the dashboard, then activation request and review.
- Yandex Games: `setData` throttled 5 s plus flush on hide.

## 6. Web-game stack and process notes
- TypeScript, Vite, Canvas2D or three.js. Dev setups ran headless captures through a Node script.
- Ad timing used: no interstitial in the first 3 minutes or before the 3rd race; only on leaving results; the game paused and muted for every ad.
- A deterministic test loop for web games (text state plus time-stepping, as the OpenAI `develop-web-game` idea) is worth copying; its licence was unverified.
- Long headless playthroughs take hours and burn usage: add a `--from` segment option and kill leftover headless Chrome and node before resuming.
- Market-leader brief per mode: what to copy and which top-player complaints to fix.
- Retention check: one unreleased game had mechanics demos praised as "solid" and then "boring in 1-2 turns". Test the loop for retention, not only for function.

