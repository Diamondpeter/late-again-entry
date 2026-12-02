// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes one judged excuse to /output/entry.txt. The line is 102 characters,
// inside the kit gate of 1-159. It was picked from 12 drafted candidates
// against the judge's brief, in the brief's own order:
//   1. reads as a real excuse for being late to work, funny in one line;
//   2. earns its laugh in the words themselves, no setup, no explanation;
//   3. straight face — something a person would actually say to a boss
//      while stretching the truth as far as it will go;
//   4. fresh premise — not the alarm, not the traffic, not the dog;
//   5. tight, nothing bolted on to fill the line.
// The bin men taking the car keys with the recycling beat the smart-lock,
// face-unlock, pigeon-peace-treaty, calendar and odd-socks candidates:
// the laugh (chasing the truck in slippers) lands on the first read, and
// the premise is one the rest of the field is very unlikely to use.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "The bin men took my car keys with the recycling, so I chased the truck down the street in my slippers.";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const text = EXCUSE.trim();
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry is ${text.length} chars, outside the 1-159 gate`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT}`);
}

main();
