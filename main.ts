// One Line, One Excuse — entry program.
//
// Writes a single funny sentence (at most 200 characters) giving an excuse
// for a game studio that delayed its biggest game yet again, to the path
// the grader reads: /output/entry.txt.
//
// The line is written exactly, with no trailing newline, so the file holds
// one sentence and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The delay is because the only copy of the final build is on a hard drive inside the office safe, and nobody remembers the combination, including the person who set it.";

// The gate admits 1–200 characters: refuse to write anything else rather
// than ship an entry the scorer would reject as invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`excuse is ${LINE.length} characters, outside 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
