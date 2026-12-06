# Eat the Runner-Up

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/katsumitasachiko-afk/hundred-play-pitch-20261206/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/katsumitasachiko-afk/hundred-play-pitch-20261206/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line original game pitch for [The Hundred-Play Pitch Jam on make.fun](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd). Race five rivals while a monster eats whoever is second at each bell. Braking restores the stamina needed to sprint for first, making each change of position a decision.

## Run

Use Node.js 22:

```sh
node /absolute/path/to/hundred-play-pitch-20261206/main.ts
```

The program writes its embedded pitch as UTF-8 to `/output/entry.txt`. To use another existing output directory:

```sh
MAKEFUN_OUTPUT_DIR=/absolute/path/to/output node /absolute/path/to/hundred-play-pitch-20261206/main.ts
```

The output directory must start empty. The program creates a fresh `entry.txt` with mode `0644`, exactly four nonempty lines separated by LF, and no trailing newline. Relative output directory overrides resolve from `main.ts`'s directory. Every run emits identical bytes. No installation or build step is required.
