# Machine and resources

Keep the computer usable while agents work. Heavy jobs are the usual cause of a frozen game, a crashed editor or a full disk.


## Rules
- **At most 2 heavy jobs at once,** at below-normal or idle priority. Throttle (priority, CPU affinity, fewer seeds, fewer threads) instead of killing work.
- **Never run the game editor and Blender at once** on a small-RAM machine. Check free RAM before you start one. One build_models or build run at a time: parallel runs wipe each other's output.
- **Run heavy tools hidden** (Unity `-batchmode`, Blender `-b`, `Start-Process -WindowStyle Hidden`), never on the user's screen. If a measurement truly needs a window, do not run it; schedule it with the user.
- **After every agent finishes, check for orphans** (python, godot, blender, headless chrome). One Python process ran for 10 hours.
- **Cap frame rates and resolutions** in tests; use low graphics presets, a silent audio driver, faked mouse capture. Never take the user's mouse.
- **When the user says "don't run anything on my PC", do text work only.**
- **Never kill every `java.exe`:** the user may be playing. Kill by PID after checking the command line.
- **Long builds block editing** (10+ minutes): run them in the background, at milestones only.
- **Watchdogs for long captures:** progress files, timeouts, and clock-true timestamps from `date`.
- **GPU hangs:** Unity captures on D3D12 died with DXGI_ERROR_DEVICE_HUNG while the GPU looked fine; capture with `-force-d3d11`. Keep the driver current.
- **Back up before crashes:** copy the editor's autosave file before clicking OK on a crash dialog.
- **Memory gotchas:** big headless playthroughs take hours; split them. Keep render resolution small in tests.
- **Disk:** keep generated big arrays and heavy assets out of git; keep installs off slow external drives.
- **Python:** run scripts over downloaded data with `python -I`. Note that `-I` also hides user site-packages.
- Never write secrets into scripts or logs.

