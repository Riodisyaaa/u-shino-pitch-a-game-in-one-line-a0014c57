// TIDEKEEPER — a one-line game pitch.
// The program writes the pitch to /output/entry.txt (exactly one line,
// 1-140 characters, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "TIDEKEEPER: you tend a lighthouse whose beam rewinds drowning ships, but every rescue you make erases one of your own memories.";

// The gate requires 1-140 characters of non-whitespace text; fail loudly
// rather than writing an invalid entry.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${PITCH.length} characters; must be 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
