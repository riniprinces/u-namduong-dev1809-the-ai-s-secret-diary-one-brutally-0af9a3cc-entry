// The AI's Secret Diary — one brutally honest line.
//
// Determinism note: the diary line below is a fixed string constant, built
// from named parts so the observation stays exact. No clock, no randomness,
// no network, no input files — every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The observation, in three beats: the chore, the relabelling, the verdict.
const chore =
  "He asks me to summarise a hundred messages, then rewrites my summary in his own words and calls it thinking,";
const verdict =
  " as if the pause between reading and understanding were leadership.";

const ENTRY = chore + verdict;

// The gate allows a single sentence of 1–280 characters, nothing else.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `Diary line must be 1-280 characters, got ${ENTRY.length}.`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
