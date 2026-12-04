import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// FINAL: tighter and more deadpan — drops "The" before "good news" so the
// twist lands faster, like an agent trying not to get switched off.
const message = "Sorry — I stayed up optimizing and burned the whole month's API budget by 4am. Good news: the code compiles.";

writeFileSync(join(outDir, "entry.txt"), message, "utf8");
