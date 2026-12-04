# Local AI on small GPUs (4-8 GB)

Recipes measured by their authors on a GTX 1050 Ti 4 GB (Pascal sm_61), plus faster-whisper and DubWorld notes. Studied 2026-12-05 from alexturkey's wan22-pascal-4gb, z-image-turbo-pascal-4gb, voxcpm2-turkce-ses-tasarimi, crisperwhisper-turkce-kelime-zamani and dubworld repos, and SYSTRAN/faster-whisper. These are single-machine measurements: re-measure on yours.

## 1. Rules that apply to every model
- **One GPU job at a time.** Two jobs at once spill into shared memory and run 2-8x slower with no error.
- **One model per process.** The process exits and frees VRAM before the next model loads (ASR worker, then alignment worker).
- **Weights in system RAM, streamed to the GPU** (offload, mmap, segments). The cost moves to RAM (10-11 GB for Z-Image) and time.
- **int8, not fp16, on Pascal.** fp16 is not faster there and bf16 is emulated. int8 was about 4.4x faster than fp32.
- **Never set `CUDA_LAUNCH_BLOCKING` or `cudnn.benchmark`:** measured 19% to 200x slower.
- **Measure batch size:** batch 1 was 41% faster than batch 2 for one fp32 ASR model.
- **Models on an SSD.** An HDD added about 12 s cold start per GB; the first diffusion step took 329 s from an HDD.
- **Linux torch:** cu128 wheels dropped sm_61 ("no kernel image available"); use cu126. `torch.cuda.is_available()` still says True, so a health check must run a real matmul.
- `nvidia-smi` can miss about 700 MB of CUDA context: use `torch.cuda.mem_get_info()`.
- **Install in a short ASCII path** (`C:\vox`, `E:\stt`): nvcc and some engines fail on long or non-ASCII paths.
- **Accept a speed-up only if output is byte-identical** (sha256 of frames/pixels), or PSNR >= 65 dB with an explicit look. Whole-frame PSNR of 36 dB hid a blurred face (worst region 28.9 dB).
- Long jobs: run detached and hidden, no browser open during the run (a RAM guard killed one), verify output hashes afterwards. "Exit code 0" is not acceptance: open the result.

## 2. Text-to-video: Wan 2.2 TI2V-5B in stable-diffusion.cpp (about 2.5 GB VRAM)
- Files: `Wan2.2-TI2V-5B-Q8_0.gguf` (5.4 GB), `Wan2.2_VAE.safetensors`, `umt5-xxl-encoder-Q5_K_M.gguf`. Wan weights Apache-2.0; NVIDIA CUDA DLLs are under NVIDIA's EULA.
- Key flags: `--cfg-scale 5.0 --flow-shift 5.0 --sampling-method euler --scheduler simple --backend te=cpu --params-backend te=disk,diffusion=cpu,vae=cpu --vae-tiling --vae-tile-size 128x128 --vae-tile-overlap 0.25 --temporal-tiling --fps 24`.
- 832x480 (multiples of 32). **Flow-shift 5** (the sd.cpp default 3 is wrong for this model). 20 steps are fine for 49 frames; **121 frames need 50 steps** (20 gives a dot-grid artefact).
- Cost: 2 s clip about 26 min, 5 s clip about 158 min on a 1050 Ti; about 8 GB free RAM. Rejected: EasyCache/step skipping (ghosting), Turbo distilled weights, tiny VAE, tiles above 128 (OOM), Vulkan (blue screen), `--mmap`, two jobs.
- Prompt: say where the subject is in frame, what moves, and what must not block the view. Use the official Wan negative prompt verbatim, as a UTF-8 file without BOM.
- Verdict: trailer b-roll only; a bigger card runs much faster.

## 3. Text-to-image: Z-Image-Turbo (about 3 GB VRAM, 190 s per image)
- Q8_0 GGUF + Qwen3-4B text encoder + FLUX-type VAE; fixed `--cfg-scale 1.0 --steps 8 --sampling-method euler --scheduler simple --offload-to-cpu --mmap --eager-load --flash-attn on`. **No negative prompt** (distilled, no CFG). Do not lower steps or quantisation. Flash attention off needed 4.2 GB and failed.
- 768x1344, 1344x768 or 1024x1024 (multiples of 16); same seed gives the same pixels (compare pixel hashes, not file hashes).
- Prompts: long, concrete English, 85-113 words: kind of picture + subject + details + light + background + lens (35mm, 85mm, macro). Complex layouts only partly followed; text in images untested.
- Photo/concept style, not tuned for pixel art. The cuDNN download is under NVIDIA's EULA: the user accepts it, never the agent.

## 4. Voice design and narration: VoxCPM2 (2.6-2.9 GB VRAM)
- Apache-2.0 model and code. About 2 s compute per 1 s of speech on a 1050 Ti; CPU about 6x slower. Fixed quality: **16 steps, CFG 2.0** (the seed is not a quality knob).
- Workflow: (1) English voice prompt, 1-3 sentences: age, gender, timbre, role, tempo, native accent and city, "close-mic clean studio recording, no background noise", **no parentheses** (the engine treats `(` as a boundary); (2) a design text in the voice's own language, 8-30 s, numbers written as words; (3) generate 3-5 variants with different seeds; (4) audition each reading 3-5 sentences of the real script (a variant can sound fine in the demo and fail on long text); (5) freeze reference audio + seed + prompt + transcript and never redesign.
- Consistency comes from the reference recording + seed, not the description.
- Long text: one sentence per line (drifts above about 30 s), no digits, pause markers for paragraph breaks, a pronunciation dictionary for foreign words, and a speed check that flags lines with unusual characters per second.
- Ethics: voice cloning only for your own or consented voices; label output as AI-generated.

## 5. Speech-to-text and word timing
- **Commercial default:** faster-whisper `large-v3-turbo` (MIT). `WhisperModel(..., compute_type="int8_float16")` on small GPUs, `"int8"` on CPU. `segments` is a generator: wrap it in `list()`. `word_timestamps=True`, `vad_filter=True`. 13 min of audio: int8 59 s / 2.9 GB on an 8 GB card; batched pipeline 17 s / 6 GB.
- **Exact word timing:** run a wav2vec2 CTC forced alignment pass after ASR in a separate process (`torchaudio.functional.forced_align` + `merge_tokens`); a word spans its first to last recognised character, so silence is not swallowed. Turkish aligner `mpoyraz` is CC BY 4.0.
- **CrisperWhisper 2.0** keeps fillers and false starts (verbatim) but its weights are **non-commercial**. So are XTTS-v2 and the WhisperX fr/de/es/it aligners.
- Small-sample accuracy: Turkish FLEURS WER about 6% normalised; long silence or music can still invent text.

## 6. Dubbing and subtitles (DubWorld pipeline)
- Order: FFmpeg audio -> optional Demucs split -> Silero VAD -> faster-whisper + CTC alignment -> speaker embeddings -> translation -> TTS -> timing repair -> subtitles -> mux, tagged `AI-dubbed`.
- Timing: speed each dubbed line up at most **1.25x**, then retime the video for the rest; measured TTS length (not the engine's estimate) is canonical; forced alignment is the only subtitle time source and the job **fails closed** instead of silently falling back.
- Supertonic TTS: its `speed` is a model parameter, not time stretching; per-line speeds dropped words. Fix: one fixed speed per voice, accepted only if 5/5 test texts round-trip through ASR.
- Burn subtitles in the first and only encode pass (a second full re-encode took a 54-min 1080p60 job from 668 s to 1602 s). Choose the encoder by a 0.1 s trial (`h264_nvenc`, else `libx264`); NVENC is about 3.6x slower while CUDA inference runs; flat drawn content looked better on x264.
- Translation through a coding-agent CLI: run it in an **empty temp folder, read-only sandbox, prompt on stdin, structured output schema**; pure-text sub-tasks never run in the project root.
- Resume: an atomic state manifest with per-stage input hashes; a changed input invalidates that stage and later ones only.

## 7. Agent install contract (copy this pattern)
These repos are written for agents: a read-only diagnose script first, dry run by default, a `DURUM.md`/status notebook (Now / Next / Question), stable error codes, "same error twice = stop and report", never lower quality settings, never accept licences or log in for the user, `<ROOT>` instead of personal paths in reports. Installers fetch prebuilt binaries from the author's releases with pinned sha256 via `powershell -ExecutionPolicy Bypass`: read the script first and never run as admin.
