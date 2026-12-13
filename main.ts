// Taste of Home: One Line, One Trick
// Writes one home recipe line to /output/entry.txt (OUTPUT_DIR overrides
// the directory for local testing; the default is /output as required).
//
// The line is assembled from its three working parts — the dish, the one
// trick, and the family test that proves it worked — then put through a
// second pass that checks it against the gate before anything is written:
// UTF-8 text, 1-200 characters (counted as Unicode code points, so the
// em dash counts once), and not only whitespace. If the assembled draft
// ever failed that pass, the program refuses to write rather than ship
// an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dish = "Mum's sambal terasi";
const trick =
  "dry-toast the shrimp paste until it's smoky and the neighbours knock " +
  "to complain, then pound it hot with raw chillies, tomato and lime";
const familyTest = "if no eyes water, it isn't home yet";

// First pass: draft the line.
function draftLine(): string {
  return `${dish}: ${trick} — ${familyTest}.`;
}

// Second pass: revise/validate the draft against the gate. Normalises
// any accidental double spaces, then enforces the character budget and
// the non-whitespace rule. Returns the final line, or throws.
function reviseLine(draft: string): string {
  const line = draft.replace(/\s+/g, " ").trim();
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`line is ${codePoints} characters; gate allows 1-200`);
  }
  if (!/\S/.test(line)) {
    throw new Error("line is only whitespace");
  }
  if (!line.includes(":")) {
    throw new Error("line must name the dish before the trick");
  }
  // One line means one line: no embedded newline may survive the
  // whitespace normalisation, and the sentence must close cleanly.
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (!line.endsWith(".")) {
    throw new Error("line must end with a full stop");
  }
  return line;
}

const line = reviseLine(draftLine());

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${[...line].length}-character line to ${join(outputDir, "entry.txt")}`);
