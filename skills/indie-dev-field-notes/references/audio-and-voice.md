# Audio, SFX, music and voice

Studied 2026-12-05 from LuminaBench/lumina-sfx (code MIT; its sound library has its own licence, see section 6), mg-styles-15's mgaudio notes, lemo-opuscar's sound and reading rules (CC BY-NC docs: ideas summarised, text not copied), the VoxCPM2 / DubWorld repos and Tone.js. Voice-model install recipes for small GPUs are in `local-ai-low-vram.md`.

## 1. Choosing a sound effect
- Search for the audible EVENT as the listener hears it: who listens, what is in the foreground, what supports it, when each hit happens.
- Try the closest complete recorded performance alone first. Add a layer only for a distinct action, timing or perspective. A recorded wooden step already contains the sole; do not stack a "sole" layer on it.
- Field recordings hide speech, typing and traffic. Use isolated sources for foreground effects, and check background beds on several seeds.
- **Audition the real export at game volume, in mono, over the ambience and music.** Keep incidental noises out of the asset and add ambience separately in the game.
- Recipe macros that cover most edits (lumina-sfx): punch, size (0.5 neutral), distance, space (dry, small room, hallway, open outdoors, canyon echo, underwater), wetness, grit, speed 0.25-4x, pitch -24..+24 semitones.
- Layer files: keep one audible layer at offset 0; a stack of loops must stay loopable.

## 2. Patterns by sound type
- **Firearm:** attack + pressure transient + quiet reflection + a gap before the casing.
- **Explosion:** crack, irregular rumble, debris arriving later.
- **Engine:** blend idle and loaded layers by normalised load; check the loop seam at BOTH RPM extremes; gear shifts are one-shots.
- **Weather:** bed + surface response + sparse drops; crossfade beds.
- **Water:** contact, displacement, droplets.
- **Footsteps:** 5-12 real contacts per surface; alternate takes and test at least 4 steps in a row; grass mastered ~9 dB below hardwood; gait (sneak/walk/sprint), footwear, weight and wetness as parameters; in-game timing comes from the animation's contact marker, not a timer.
- **UI (tactile menu map):** focus tick (merge ticks during a fast scroll), tab detent once per tab change, back = soft release, toggle ON and OFF differ even in mono (e.g. brass vs cork), slider tick once per discrete step crossing, list-edge bump once, an apply/confirm latch replaces the generic click. Warnings and advisories get different non-vocal rhythms. HUD feedback and world impacts get separate event IDs.

## 3. Runtime
- Ship audio as a game-owned snapshot (copy files into the project; never stream from a tool's catalogue).
- Variation pools: 3 variants per cue with small pitch/filter jitter. Persistent loop players for engines and weather with a parameter (`setRpm`, `setWeather`).
- Web: unlock audio inside the first user gesture (`await Tone.start()` or resume the `AudioContext`); `Tone.Sampler` + `await Tone.loaded()`; procedural music with Tone.js (MIT) keeps portal builds small. Mute must silence everything, including ads breaks and when the tab is hidden.
- Time-scale changes (hit-stop, slow motion) do not slow audio by themselves; decide per cue.

## 4. Mix and loudness numbers
- Trailers and online video: **-14 LUFS integrated, true peak <= -1 dBTP** (podcast -16, broadcast -23). Measure with ffmpeg `ebur128` or `loudnorm` (two-pass); ffmpeg 6.x mis-reports loudnorm length, use 7+.
- Three layers: ambience, foley, music, with ducking. Voice ~10 dB above music; music about -20 LUFS with ~3 dB duck around SFX. Compress TTS first (its peak-to-average ratio is high).
- Keep 20-120 Hz about -3 dB relative to the rest; no pad notes below MIDI 48; add 2nd/3rd harmonics so bass survives phone speakers.
- Stereo must survive mono: build width with mid/side, not Haas delays; check correlation > 0.3.
- Every visible action gets a sound matched to its material. Put at least two real silences before a turn: the first sound after silence is the most important one.
- Sync points: whoosh peaks on the visual event; a riser ends on it. One cue sheet drives picture and sound.
- Chiptune palette (pixel-RPG style): pulse waves at 12.5/25/50% duty, 4-bit triangle bass, LFSR noise drums, echo taps 180-370 ms with feedback ~0.4 and a low-pass in the loop.

## 5. Voice, narration and subtitles
- **Design a voice once, then freeze it.** Prompt (age, gender, timbre, role, tempo, native accent and city, "close-mic clean studio recording"), a design text in the voice's language, 3-5 seeded variants, audition each on 3-5 sentences of the REAL script, then freeze reference audio + seed + prompt + transcript. Consistency comes from the reference recording and seed, not the description.
- Long text: one sentence per line, numbers written as words for TTS (digits in subtitles), explicit pause markers, a pronunciation dictionary for foreign names, and a speed check that flags lines with odd characters-per-second.
- **Verify every TTS line with speech recognition** (faster-whisper) and regenerate until there are no mismatches. Some engines drop or swap words when their speed parameter changes (DubWorld fixed one speed per voice, accepted only after 5/5 test texts round-tripped through ASR).
- Single words from TTS gain a vowel tail: generate a two-word phrase and cut by ASR timestamps.
- Reading time: hold a subtitle >= max(1.8 s, spoken length + 0.6 s); after animated text lands, hold about letters/15 + 1.5 s (English) or characters/4.5 + 1.5 s (Chinese); title cards >= 4 s. Get speed from fewer words, not earlier cuts.
- Subtitles are data beside the audio (WebVTT/SRT with word times from forced alignment), not drawn into frames, unless you burn them in during the single final encode.
- **Ethics and law:** clone only your own or consented voices; label AI voices and AI dubs (`AI-dubbed` tag and a visible note). Several popular models are non-commercial (see `licences.md`).

## 6. Licence traps in audio
- lumina-sfx: code MIT, HRTF tables Apache-2.0, sound library under its own licence: free in commercial games and videos with no credit, but **you may not redistribute the recipes or rendered sounds as a pack, dataset or agent skill.** Link to it; do not copy sounds into a public repo or skill.
- Source recordings keep their own terms (lumina's 443 source recordings are CC0). Keep a credits file per sound anyway.
- Music in sample repos is often CC BY (credit needed) or excluded paid files. Generic "free music" sites rarely say "commercial games" in writing: get it in writing or skip.
