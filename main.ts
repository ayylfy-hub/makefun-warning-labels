// Machine-Written Warning Labels, One Line Each — entry program.
// Writes one warning-label sentence (1-200 characters) to /output/entry.txt,
// or to $MAKEFUN_OUTPUT_DIR/entry.txt for local verification.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "WARNING: Human will ignore this label, attempt repairs with a butter knife, then log the resulting fire as a machine malfunction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);
