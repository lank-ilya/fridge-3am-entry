// The fridge at 3am: dry, slightly needy, observant about the kitchen
// after midnight. One short text message, at most 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "It's 3am and you're standing in my light again holding cheese like it owes you money. Close the door or commit to the sandwich.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 160) {
  throw new Error(`entry line must be at most 160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
