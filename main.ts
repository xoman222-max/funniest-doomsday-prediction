import { mkdirSync, writeFileSync } from "node:fs";

// 19 January 2038, 03:14:07 UTC: the 32-bit Unix clock overflows and time
// rewinds to 1901. The bank does not rewind with it, so the mortgage is
// suddenly 137 years overdue. Date and reason are one joke, not two halves.
const ENTRY =
  "January 19, 2038, 03:14:07 UTC: the Unix clock wraps to 1901, and your mortgage is suddenly 137 years overdue.";

const length = [...ENTRY].length;
if (length < 1 || length > 200) {
  throw new Error(`entry line is ${length} characters, outside the 1-200 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
