// Grandpa's Funniest One-Liner — make.fun entry
// Writes a single-line grandpa text to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line, tightened for authentic grandpa texting: short plain sentences,
// no fancy punctuation, punch saved for the last sentence.
const line =
  "Doctor says my knee clicking is normal. Son, I'm a grandpa, not a TV remote. I shouldn't click when I move.";

// Self-check against the competition gate before writing anything:
// UTF-8 text, 1-200 characters, exactly one line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("entry.txt must not have leading/trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${charCount} characters to ${join(outputDir, "entry.txt")}`);
