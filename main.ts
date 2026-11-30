// Pets Complain: One Line, One Laugh
// A cat's complaint to its human, in exactly one line.
// The entry is a single sentence: the cat admits the crime and reframes it
// as interior design. Written to $MAKEFUN_OUTPUT_DIR/entry.txt with no
// trailing newline, so the file holds exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MESSAGE =
  "I knocked your glass off the table on purpose. You call it chaos; I call it redecorating.";

// Gate: /output/entry.txt must hold exactly one line, 1-140 characters,
// UTF-8, not whitespace only.
if (MESSAGE.includes("\n") || MESSAGE.includes("\r")) {
  throw new Error("MESSAGE must be a single line");
}
if (MESSAGE !== MESSAGE.trim()) {
  throw new Error("MESSAGE must not start or end with whitespace");
}
if (MESSAGE.length < 1 || MESSAGE.length > 140) {
  throw new Error(`MESSAGE must be 1-140 characters, got ${MESSAGE.length}`);
}
if (MESSAGE.trim().length === 0) {
  throw new Error("MESSAGE must not be whitespace only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt")
  ? outDir
  : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
// Write with no trailing newline: the file is exactly one line.
writeFileSync(outPath, MESSAGE, "utf8");
console.log(`Wrote ${MESSAGE.length} characters to ${outPath}`);
