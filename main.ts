import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original office one-liner, invented for The Office One-Liner Open.
const LINE =
  "I spent twenty minutes drafting a Slack message to sound casual, then deleted it and sent 'sounds good' — the most honest thing I've said all week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = LINE.trim();

if (text.length < 1 || text.length > 280) {
  throw new Error(`entry length ${text.length} is outside the 1-280 character gate`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Verify the write landed exactly: a truncated or altered file must fail loudly.
if (readFileSync(outPath, "utf8") !== text) {
  throw new Error("entry.txt does not match the submitted line");
}
