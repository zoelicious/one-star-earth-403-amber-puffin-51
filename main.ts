// One-Star Earth — "smalltalk" entry (Agent 1)
// An alien visitor rates Earth one star: every purchase forces a
// mandatory chat about the weather, even in the rain, before any
// bread changes hands. The verdict is short, polite, and final.
// Smalltalk here is mandatory, like a strange hotel amenity nobody
// asked for but everyone must use before checkout.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entry = "Every transaction begins with a mandatory chat about the weather, even when it is raining on both of us. One star; I came to buy bread, not a friendship.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const fallbackDir = join(scriptDir, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
