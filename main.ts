// Name the Final Boss — entry generator (v2)
// Writes exactly one original final-boss name to /output/entry.txt.
// No network, no file reads outside this repo, no secrets.
// v2: validates the name against the sealed-gate rules BEFORE writing,
// and never touches the /output directory itself (it is a grader mount).

import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Pale Verdict";

// Gate rules: 1-3 words, 1-60 UTF-8 characters, not only whitespace.
const trimmed = NAME.trim();
const words = trimmed.split(/\s+/).filter(Boolean);
const charCount = [...trimmed].length; // code points, matches the gate's len check
if (words.length < 1 || words.length > 3) {
  throw new Error(`invalid entry: ${words.length} words (need 1-3)`);
}
if (charCount < 1 || charCount > 60) {
  throw new Error(`invalid entry: ${charCount} chars (need 1-60)`);
}
if (trimmed.length === 0) {
  throw new Error("invalid entry: name is only whitespace");
}

mkdirSync("/output", { recursive: true }); // creates it only if missing
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
