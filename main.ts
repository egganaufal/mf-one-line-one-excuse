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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
