# Aetherium Observatory · Grand Conjunction Edition

[![make.fun · best-pinball-game-20261208-1600](https://make.fun/badge/best-pinball-game-20261208-1600.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)
[![rank](https://make.fun/badge/best-pinball-game-20261208-1600/batqwq/makefun-pinball-20261209/rank.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)
[![reward](https://make.fun/badge/best-pinball-game-20261208-1600/batqwq/makefun-pinball-20261209/reward.svg)](https://make.fun/bounty/best-pinball-game-20261208-1600?utm_source=github&utm_medium=readme&utm_campaign=best-pinball-game-20261208-1600)

V4 is an original, offline widebody celestial pinball cabinet: brass wireforms, sapphire crystal, chrome steel balls, an engraved astrolabe and an illuminated four-mission star chart. The cabinet fits exactly 1280×800: a 980px table and 288px backglass panel. Everything is procedural Canvas, CSS and WebAudio, with no dependencies, external fonts, downloaded artwork or network requests.

Serve `game/` with any local static HTTP server and open it in desktop Chrome. Enter or **Begin expedition** starts a three-ball game. A/D or the arrow keys operate the lower flippers; the right control also operates the upper flipper. Hold/release Space or the Launch button to plunge. X nudges, P pauses, and M toggles both effects and the quiet celestial ambient pad. Pointer input on either table half operates that side's flippers. Restart and Play Again reset the expedition. Local Top Five records survive restart.

Complete four astronomical missions, tracked across the expedition:

| Mission | Requirement | Completion energy |
| --- | --- | ---: |
| Solar Flare | 3 Solar ramp shots | 35,000 |
| Lunar Transit | 2 Lunar crossover shots | 40,000 |
| Comet Hunt | 8 star bumper hits and 1 left-orbit spinner rip | 30,000 |
| Orbital Lock | 1 complete drop-target bank and 1 captured star | 35,000 |

All four inserts lit starts **Grand Conjunction** once per expedition: 100,000 entry energy, 35 seconds of double energy, up to three active balls, and an 18-second saver window. Ramps award a 75,000 base Conjunction jackpot during the wizard, doubled by its energy multiplier. Classic two-star **Solar Eclipse** three-ball multiball remains available with 50,000 super jackpots and an 18-second saver. Drop the celestial target bank to open the Eclipse Orrery; capture two stars to release multiball. Alternate the Solar and Lunar ramps within eight seconds for up to a 4× combo. The amber Solar wireform returns left; the sapphire Lunar crossing returns right on a separate elevated collision layer.

A–R–C completion advances the 2×–5× celestial bonus multiplier and re-arms the left-outlane **Kickback**. Kickback starts armed on a new game, fires once for 10,000 energy, and never intercepts center drains. An initial plunge through R earns a 25,000 skill shot. Two nudge warnings precede Tilt. The Expedition Complete overlay shows final energy, four mission statuses, celestial bonus, multiplier, ramps, jackpots, kickbacks and the Observatory Top Five.

The arch marquee contains all mode, mission, combo and jackpot notices; the compass rose and Observatory watermark stay exposed. Stroked Roman numerals replace platform-dependent zodiac emoji. The orrery plaque, orbit spinner, single ramp labels and compact in-lane power badge have dedicated spaces. Final typography polish puts KICK above its arrow, omits the bottom VI numeral, recesses SAVER into opaque enamel with a separate inscription and a broken decorative arch, narrows the plunger badge to 24px, moves/narrows the orrery plaque, and gives CONJUNCTION its own opaque pill. Mission jewels, kickback shield, saver star and R-lane skill halo supply diegetic state. Chrome balls have reflection bands, soft projected deck/ramp shadows and tapered comet trails; impacts produce directional sparks, shockwaves, additive flashers and brief score popups. Cached enamel, lighting, wall and ramp layers keep live rendering fast while mechanisms, aurora, inserts and balls remain animated. The procedural synth layers mechanical transients, metallic bells, harp sweeps, crystalline chimes and polyphonic fanfares; muted or suspended audio contexts are safe.

The exact v3 `FLIPPERS` (94-unit lower bats, 70-unit upper bat), tangent `INLANES`, `WALLS`, and 480 Hz swept-capsule CCD solver are preserved byte-for-byte. Each numbered ball's initial launch starts its 12-second saver once. Waiting at the plunger consumes no saver time, including after a rescue; rescue launches resume the remaining window without refreshing it. Pause freezes gameplay time. Multiball and wizard grants preserve any longer existing window. Gentle 20% launches still drain through all three numbered balls to Game Over.

Verification ran in local headless Google Chrome using native CDP and a Node static server, without third-party packages. The standalone driver and results are outside this repository:

- `/tmp/pinball-v4-ItxgyS/verify/regression.mjs`
- `/tmp/pinball-v4-ItxgyS/verify/results.json`

The final post-polish regression passed: all 16 deterministic expeditions driven by real CDP keyboard events reached Game Over, with zero detected eight-second stationary balls and zero boundary escapes. All 72 bilateral inlane probes, 48 upper-flipper probes and 32 ramp entry/return probes passed, including resting, raised/released and pulsing controls and speeds through 1,900 units/sec. Another 72 high-speed probes tested both swept faces of all three flippers with zero tunneling. No pivot penetrations or observed tunneling occurred; the layout and CCD source also match their v3 hashes. Explicit checks passed for waiting, initial saver, rescue without refresh, expiry, next ball, pause, gentle 20% launches, classic multiball/jackpot, mission prerequisites and single completion, wizard spawning/duration/double energy, kickback consumption/scoring/relight and tilted behavior. Gentle launches reached Ball 3 Game Over in about 63 simulated seconds. Console errors, page errors, failed requests and external page requests: **all zero**. Panel controls fit inside the cabinet. The live wizard stress sample with three balls and 37 simultaneous effects averaged **9.6 ms/frame**, with **11.2 ms p95**, on this machine. Game text totals **59,755 bytes** (58.4 KiB), comfortably below 120 KiB and the dossier's 163,840-byte text limit.

Run the external regression with `node /tmp/pinball-v4-ItxgyS/verify/regression.mjs`. Feature and geometry probes inject explicit test fixtures; complete expeditions and verification captures use normal keyboard input. There is no demo, auto-play or staged capture mode in the shipped game.

The four v4 screenshots are unedited Chrome `Page.captureScreenshot` JPEGs at quality 84, exactly 1280×800. Every capture has **SOUND ON**. The external driver searched 40 deterministic expeditions (seeds 0–39), using real CDP Enter/Space/ArrowLeft/ArrowRight/X input, reactive flipper timing or seeded pulses, and unchanged 60 Hz rules/physics ticks. It holds browser animation scheduling for reproducible rendering; it never assigns ball poses, velocities, scores, missions, locks, combos or modes. Each numbered frame is one actual 1/60-second tick after Enter, including plunger waiting. The controller releases the flippers after frame 24,000 and follows the remaining balls through their natural drains. Local storage is cleared before each expedition and before the fresh skill-shot capture.

| Screenshot | Seed | Frame | Energy | Solar / Lunar / Comet / Orbit | JPEG bytes |
| --- | ---: | ---: | ---: | --- | ---: |
| `1-multiball-cover.jpg` | 30 | 5,872 | 4,372,250 | 3/3 · 2/2 · 9/9 · 2/2; all lit | 210,187 |
| `2-skillshot-table.jpg` | Fresh; no PRNG | 60 | 0 | 0/3 · 0/2 · 0/9 · 0/2 | 236,920 |
| `3-ramp-combo.jpg` | 39 | 5,052 | 589,300 | 3/3 lit · 2/2 lit · 8/9 · 1/2 | 224,499 |
| `4-gameover-summary.jpg` | 30 | 24,569 | 13,913,800 | 3/3 · 2/2 · 9/9 · 2/2; all lit | 171,418 |

The cover is earned Grand Conjunction with three visible live balls, a Lunar wireform ride, active bumper sparks/flash/shockwave, and a 75,000 base Conjunction jackpot notice. Shot 2 holds Space for 60 ticks (85%) on Ball 1 with the default Top Five, armed kickback and R-lane skill halo. Shot 3 is an actual Solar-to-Lunar 4× cross-ramp combo: the chrome ball is high on the Lunar crossing and the upper/right flippers are raised. Shot 4 follows the same seed-30 expedition through its actual Ball 3 drain: all four missions lit, 91 ramps, 70 jackpots, 5× bonus, 1,531,500 final celestial bonus, and YOU ranked first. These are reproducible controller-driven results, not a forecast of ordinary player scores.

Capture provenance, exact keyboard-event logs and the standalone driver remain outside the repo at `/tmp/pinball-v4-ItxgyS/verify/capture-v4.mjs`, `capture-v4-results.json` and `captures/*.events.json`. Re-run the capture search with `node /tmp/pinball-v4-ItxgyS/verify/capture-v4.mjs`.

`MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts` copies the game and four v4 captures and builds the offline dossier. The external `package-v4.mjs` verified JPEG dimensions/limits and built into clean `verify/out1` and `verify/out2`: `diff -rq` produced no differences. Both dossiers are **1,185,814 bytes**, below the 1,572,864-byte cap, with SHA-256 `555dd0fea1df700c409aa4ec4567c51a1dfb813b7bb4f640ce81274f1ec473a5`. The packaging report is `/tmp/pinball-v4-ItxgyS/verify/package-v4-results.json`. `vendor/makefun-game.ts` and `.makefun/owner.json` are unchanged. The vendor SHA-256 remains `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.
