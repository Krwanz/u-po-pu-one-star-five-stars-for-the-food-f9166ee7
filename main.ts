// One Star, Five Stars for the Food — entry program.
// Writes a single-sentence, one-star alien review of Earth that still
// compliments the food, to /output/entry.txt (1-200 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: the natives charge rent for gravity, make you tip the robot that brought your soup, and still the dumplings taste like home on a planet I have never visited.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = REVIEW.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry is ${text.length} characters, must be 1-200`);
}
if (!text.endsWith(".")) throw new Error("entry must be one sentence");
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length} characters to entry.txt`);
