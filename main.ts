const { chmodSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");

const pitch = [
  "Name: Eat the Runner-Up",
  "Hook: Race five rivals in three lanes while a monster eats whoever is second at each bell, making braking as thrilling as overtaking.",
  "Core loop: Second with a bell due, brake into third to refill stamina; watch your rival vanish, then burn that stamina sprinting for first.",
  "Why replay: Each one-minute race reshuffles obstacles, rival habits and bell timings; a blocker can hold you in second until the bell, so return with a new passing plan.",
].join("\n");

const outputPath = resolve(__dirname, process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(outputPath, pitch, { encoding: "utf8", mode: 0o644, flag: "wx" });
chmodSync(outputPath, 0o644);
