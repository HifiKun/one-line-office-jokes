// One-Line Office Jokes — make.fun entry (u-markk-st-one-line-office-jokes-a51f2bcc)
//
// Writes a single one-line joke about office life to /output/entry.txt.
// The joke turns on a real office detail (the printer jamming right
// before a deadline) and lands its laugh in the last few words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "The office printer jammed five minutes before the deadline, right on schedule.";

// Guard: the gate requires exactly one non-empty line of 1-199 characters.
if (!JOKE || JOKE.trim().length === 0 || JOKE.includes("\n") || JOKE.length > 199) {
  throw new Error("Joke must be a single non-empty line of 1-199 characters.");
}

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE + "\n", "utf8");
console.log(`Wrote ${JOKE.length} characters to ${outPath}`);
