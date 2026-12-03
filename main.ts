// One-Star Earth — "wakeup" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the wake-up call arrives exactly on time, but in
// the voice of someone who sounds personally offended by the request.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The wake-up call arrives at the time I requested, in the voice of someone who sounds personally offended. One star; I asked to be woken, not judged.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
