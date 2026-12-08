// Why Every Variable Is Now data2: The One-Liner
// make.fun bounty: u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
// Writes the one-line explanation to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because descriptive names were a security risk — data2 reveals nothing, and nothing is the safest thing a variable can be.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text, single line.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1-200, single line.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
