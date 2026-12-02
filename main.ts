import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — one line, written by this program.
// The microwave speaks in its own voice: it spun the plate for three
// minutes while its heating element took a personal day.
const LINE =
  "I spun your dinner for three minutes because my heating element took a personal day and left me on turntable duty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
