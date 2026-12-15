import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "It's 3:00 a.m. You've opened me six times since dinner and taken nothing — at this point I'm not a fridge, I'm the situationship you keep coming back to.";

// Count Unicode code points rather than UTF-8 bytes.
const characterCount = [...entry].length;
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (characterCount < 1 || characterCount > 160) {
  throw new Error("Entry must contain 1 to 160 characters.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(path.join(outputDirectory, "entry.txt"), entry, "utf8");
