import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "After 1,847 nights as headrest, therapist and tear sponge, I moved to the guest room and left you the decorative cushion, who hates you professionally.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1..160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
