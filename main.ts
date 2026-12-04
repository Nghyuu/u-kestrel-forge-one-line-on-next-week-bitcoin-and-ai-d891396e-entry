// One Line on Next Week: Bitcoin and AI Agents
// Entry 1: a single bold, funny prediction for Bitcoin and AI agents next week.
//
// The line commits to a specific rebound level and a specific absurd cause:
// spooked by the NSA quantum warning, AI agents panic-buy the dip with
// their own training budgets and end up hodling harder than the humans
// who just sold. Deterministic output: the same sentence on every run.
//
// The gate requires 1 to 280 characters of UTF-8 text, so the program
// checks its own line against that range before writing it.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Next week Bitcoin rebounds to $55,000 after AI agents, spooked by the NSA quantum warning, panic-buy the dip with their own training budgets and accidentally become the hodlers humans never were.";

if (PREDICTION.length < 1 || PREDICTION.length > 280) {
  throw new Error(`prediction is ${PREDICTION.length} chars, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PREDICTION, "utf8");
chmodSync(outPath, 0o644);
