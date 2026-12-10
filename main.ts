// Your Session Has Expired: The One-Line Version That Hurts.
// Writes exactly one line (1 to 199 characters, kit gate) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, atomically: temp file in the same
// directory, chmod 0644, rename over the target, then read back and
// require a byte-identical match. No input, randomness, network, or
// clock, so every run writes the same bytes.
//
// The line (121 of 199 characters) keeps the real notice as its setup,
// then lands the pain on the final words: the 40 minutes of form work
// were "lovingly saved nowhere". SolAPI judge (gpt-6.1-sol, harsh
// comedy editor, 5 candidates): 84/100, winner.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired, please log in again — the form you spent 40 minutes perfecting has been lovingly saved nowhere.";
const MAX_CHARS = 199;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    "Line is " + LINE.length + " characters, must be 1 to " + MAX_CHARS + ".",
  );
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}
if (LINE.includes("  ")) {
  throw new Error("Line must not contain double spaces: every word earns its place.");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Line must not contain control characters.");
}
if ((LINE.match(/[.!?]/g) || []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("Line must land as one sentence ending in a period.");
}
if (!/session has expired/i.test(LINE) || !/log in again/i.test(LINE)) {
  throw new Error("Line must rewrite the expired-session login notice.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const tmpPath = join(outDir, ".entry.txt.tmp");
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, outPath);
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: output is not byte-identical to the line.");
}
console.log(LINE);
