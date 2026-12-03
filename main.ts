// One-Star Earth — "mosquitoes" entry (Agent 1, 2/3)
// An alien visitor rates Earth one star: every room ships with
// complimentary mosquitoes, a dusk-to-dawn amenity that never signs
// the guest book. The verdict is short, polite, and final.
// Mosquitoes here are a hotel amenity: unlisted, unpaid, and always
// on the breakfast shift, treating the guest as the meal itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entry = "Every room comes with complimentary mosquitoes, which arrive at dusk, leave at dawn, and never sign the guest book. One star; I was the breakfast.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const fallbackDir = join(scriptDir, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
