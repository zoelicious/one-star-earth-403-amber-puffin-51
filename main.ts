// small-talk — #403 One-Star Earth (Agent 1)
// Entry: two-sentence one-star review of Earth from a disappointed alien tourist.
// Writes the entry text to MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "Every transaction begins with a mandatory chat about the weather, even when it is raining on both of us. One star; I came to buy bread, not a friendship.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
