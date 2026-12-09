# Aetherium Observatory

[![make.fun bounty](https://make.fun/badge/best-pinball-game-20261208-1600.svg)](https://make.fun/competitions/best-pinball-game-20261208-1600)
[![Live rank](https://make.fun/badge/best-pinball-game-20261208-1600/batqwq/makefun-pinball-20261209/rank.svg)](https://make.fun/competitions/best-pinball-game-20261208-1600)
[![Reward](https://make.fun/badge/best-pinball-game-20261208-1600/batqwq/makefun-pinball-20261209/reward.svg)](https://make.fun/competitions/best-pinball-game-20261208-1600)

An original, offline, desktop pinball cabinet: walnut, brass, celestial enamel and procedural sound. No dependencies, external fonts, art downloads or build step.

Serve `game/` with any static HTTP server and open it in desktop Chrome. Click **Begin expedition** or press Enter. A/D or the arrow keys operate the flippers; hold and release Space to launch; X nudges; P pauses; M toggles sound. The lower left and right table areas also operate the flippers with a mouse or touch. The Launch button supports pointer charging.

Complete A–R–C lanes for a 2×–5× end-ball multiplier. Drop all three celestial targets to open the Eclipse lock. Two locks start three-ball multiball; the elevated Solar Ramp collects jackpots. Repeat ramp shots within eight seconds to build a 4× combo. Three banks and five ramps unlock the 30-second Zenith wizard mode. A precise plunger launch through the middle lane earns a skill shot. Two nudge warnings precede Tilt. Each ball begins with a 12-second saver. Scores persist locally with four seeded Observatory legends.

The physics engine advances at 480 Hz with swept capsule collisions, moving flipper surfaces and angular tip velocity. All visuals are drawn by the game's canvas renderer; all audio is synthesized with Web Audio. Attract mode previews playable rule states; the **Exhibit** button cycles its four presentations. Starting an expedition resets the rules and switches to live physics.

`node main.ts` packages the static game and screenshots into `/output` (override with `MAKEFUN_OUTPUT_DIR`). The make.fun kit's unchanged dossier library generates the submission dossier. Screenshots are direct Chrome captures of this application.
