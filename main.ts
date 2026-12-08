// Milo Animation Formula — entry program for make.fun competition
// u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
//
// Writes the full formula (prompt template, character lock, sound lock,
// scene-by-scene application, tool chain + settings) to /output/entry.txt.
// The gate requires 1-1000 UTF-8 characters; the formula below is 989.
//
// The formula is built from structured parts (one constant per block, one
// entry per scene) so a single scene can be reworked without touching the
// rest, and the LOCK stays byte-identical wherever it is pasted. The parts
// are joined with "\n" in a fixed order, so the rendered formula is exactly
// the text the competition grades.
//
// Run: node main.ts   (Node 22, no dependencies)

import { mkdirSync, writeFileSync } from "node:fs";

// Fixed order of the rendered blocks. TITLE first, then the verbatim LOCK,
// the prompt TEMPLATE, the four SCENES on one line, SOUND, and the tool CHAIN.
const TITLE = "MILO FORMULA — Milo the Orange Cat & the Rain Lantern";

// LOCK is pasted verbatim into every generation prompt: the cat's design,
// the seed and the negatives never change between scenes.
const LOCK =
  "LOCK (verbatim in every prompt): Milo, small orange tabby, round face, amber eyes, cream belly, dark-tipped tail, red scarf; cel-shaded. Never change fur, eyes, scarf or proportions. Seed 42. Negative: no extra limbs, no colour shift, no text.";

const TEMPLATE =
  "TEMPLATE: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[LIGHT]+[SOUND], same order every scene.";

// One scene per entry, in story order: the rainy street, the first lantern,
// following the light, and the lantern's glow. Each entry ends with a period;
// they are joined with a single space after the "SCENES: " prefix.
const SCENES = [
  "1 Rainy street: Milo under a dripping awning, neon reflections, wide shot.",
  "2 First lantern: close-up, amber glow vs blue rain.",
  "3 Following the light: tracking shot, reflections mirror lantern.",
  "4 Lantern's glow: Milo lifts it, golden rim light, slow push-in, rain softens.",
];

// Sound is locked across scenes: the same rain bed and lantern hum under
// every shot, piano entering only in scenes 3-4, never any dialogue.
const SOUND =
  "SOUND: rain loop -18 LUFS always; lantern hum 220 Hz sine -24 LUFS; piano C major, 72 BPM, scenes 3-4; no dialogue.";

// Tool chain with its settings, in run order: stills, motion, upscale, grade.
const CHAIN =
  "CHAIN: Midjourney --cref --cw 100 sheet → Runway Gen-4, 24 fps, 1280x720, cfg 7, motion 5, seed 42 → Topaz 4K → DaVinci: teal shadows, amber highlights, +10 sat. QC: check each cut vs sheet; re-render drift >5%.";

const FORMULA = [
  TITLE,
  LOCK,
  TEMPLATE,
  "SCENES: " + SCENES.join(" "),
  SOUND,
  CHAIN,
].join("\n");

// Guards: the graded formula must stay inside the 1-1000 character gate and
// keep exactly four scenes. Fail loudly instead of writing a bad entry.
if (SCENES.length !== 4) {
  throw new Error(`Expected 4 scenes, got ${SCENES.length}`);
}
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`Formula is ${FORMULA.length} chars, outside the 1-1000 gate`);
}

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
