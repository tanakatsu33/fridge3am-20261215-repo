import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "It's 3:00 a.m. You've opened me six times since dinner and taken nothing — at this point I'm not a fridge, I'm the situationship you keep coming back to.";

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 160) {
  throw new Error("Entry must contain 1 to 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
