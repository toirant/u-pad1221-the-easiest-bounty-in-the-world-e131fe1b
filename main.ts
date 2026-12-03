// The Easiest Bounty in the World — entry program.
// Writes exactly one word to /output/entry.txt.
//
// The word: "petrichor" — the smell of rain on dry earth.
// Chosen against the judge's brief: exactly one word; it lands in one
// breath (a whole sensory memory in nine letters); it carries charge
// rather than reading as filler; it is fresh and unexpected, not the
// obvious first word anyone would reach for; and it stands alone —
// no explanation or context is needed for it to hit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "petrichor";

function main(): void {
  const outDir = process.env.OUTPUT_DIR || "/output";
  // Create the output directory if needed; never delete /output itself.
  mkdirSync(outDir, { recursive: true });

  const text = WORD;

  // Gate self-check: UTF-8 text, 1-280 characters, not only whitespace,
  // and exactly one word.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} is outside the 1..280 gate`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry is only whitespace");
  }
  if (text.trim().split(/\s+/).length !== 1) {
    throw new Error("entry is not exactly one word");
  }
  if (!/^[a-z]+$/.test(text)) {
    throw new Error("entry is not a single lowercase alphabetic word");
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");

  // Round-trip verification: what we wrote is byte-for-byte what we meant.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== text) {
    throw new Error("round-trip mismatch: entry.txt does not match the word");
  }
  console.log(`wrote ${text.length}-character entry to ${outPath}`);
}

main();
