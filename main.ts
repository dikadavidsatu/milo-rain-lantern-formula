// Milo Animation Formula — entry program for make.fun competition
// u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
//
// Writes the full formula (prompt template, character lock, sound lock,
// scene-by-scene application, tool chain + settings) to /output/entry.txt.
// The gate requires 1-1000 UTF-8 characters; the formula below is 989.
//
// Run: node main.ts   (Node 22, no dependencies)

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `MILO FORMULA — Milo the Orange Cat & the Rain Lantern
LOCK (verbatim in every prompt): Milo, small orange tabby, round face, amber eyes, cream belly, dark-tipped tail, red scarf; cel-shaded. Never change fur, eyes, scarf or proportions. Seed 42. Negative: no extra limbs, no colour shift, no text.
TEMPLATE: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[LIGHT]+[SOUND], same order every scene.
SCENES: 1 Rainy street: Milo under a dripping awning, neon reflections, wide shot. 2 First lantern: close-up, amber glow vs blue rain. 3 Following the light: tracking shot, reflections mirror lantern. 4 Lantern's glow: Milo lifts it, golden rim light, slow push-in, rain softens.
SOUND: rain loop -18 LUFS always; lantern hum 220 Hz sine -24 LUFS; piano C major, 72 BPM, scenes 3-4; no dialogue.
CHAIN: Midjourney --cref --cw 100 sheet → Runway Gen-4, 24 fps, 1280x720, cfg 7, motion 5, seed 42 → Topaz 4K → DaVinci: teal shadows, amber highlights, +10 sat. QC: check each cut vs sheet; re-render drift >5%.`;

const OUT_PATHS = ["/output/entry.txt", "./output/entry.txt"];

let written = null;
for (const p of OUT_PATHS) {
  try {
    mkdirSync(p.slice(0, p.lastIndexOf("/")) || ".", { recursive: true });
    writeFileSync(p, FORMULA, "utf8");
    written = p;
    break;
  } catch {
    // try the next location
  }
}

if (!written) {
  console.error("Could not write entry.txt to any known output path.");
  process.exit(1);
}

console.log(`Wrote ${written} (${FORMULA.length} chars, ${Buffer.byteLength(FORMULA, "utf8")} bytes)`);
console.log("---");
console.log(FORMULA);
