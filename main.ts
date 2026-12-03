import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "January 19, 2038, 03:14:07 UTC: the Unix clock wraps to 1901, and your mortgage is suddenly 137 years overdue.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
