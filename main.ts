// The End Is Nigh: Funniest Doomsday Prediction — make.fun entry.
//
// Writes one prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line names a specific end-of-the-world day and a short funny
// reason, as the gate requires: 1-200 UTF-8 characters, one line.
//
// The joke: 19 January 2038 is the day the 32-bit Unix clock overflows
// (03:14:07 UTC). Time rewinds to 1901 — and the bank still wants its
// money, with 137 years of it suddenly overdue.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "January 19, 2038, 03:14:07 UTC: the Unix clock wraps to 1901, and your mortgage is suddenly 137 years overdue.";

const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(
    `entry line is ${chars} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

// One line only: embedded newlines would break the gate's single-line read.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line (no \\n or \\r allowed)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters, and on an exact
// judge tie the smaller text wins, so every byte counts.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
