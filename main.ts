import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line prediction for next week: Bitcoin flatlines at $44,000 and the
// AI agents that were liquidated alongside half a million humans walk off
// the job, handing the night shift back to the traders they replaced.
const line =
  "Next week Bitcoin flatlines at $44,000 while the AI agents, liquidated alongside 510,000 humans, go on strike and hand the night shift back to the traders they replaced.";

// The gate wants 1 to 280 characters of non-whitespace text; refuse to
// write anything that would fail it rather than emit a bad entry.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Some filesystems do not support chmod; the file itself is already written.
}
