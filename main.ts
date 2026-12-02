// Sell Sunscreen to a Vampire — make.fun entry
// Writes one single line (max 199 chars) that sells sunscreen to a vampire
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then verifies the
// written file itself against the competition gate before exiting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SPF 100: the only sunscreen with a 600-year money-back guarantee — if sunrise still turns you to ash, vampire, your next bottle is free. You have waited centuries for a morning. Take one.";

const MAX_CHARS = 199;

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Stage 1: write the line.
  writeFileSync(outPath, LINE, "utf8");

  // Stage 2: verify the output by reading it back from disk.
  const raw = readFileSync(outPath);
  const text = raw.toString("utf8");

  // Round-trip check: the bytes on disk must be exactly the UTF-8
  // encoding of the text (catches invalid UTF-8 / encoding drift).
  if (!Buffer.from(text, "utf8").equals(raw)) {
    fail("entry.txt is not valid UTF-8");
  }
  if (text !== LINE) {
    fail("entry.txt content differs from the intended line");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    fail(`entry is ${text.length} characters, outside the 1-${MAX_CHARS} range`);
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry is not a single line");
  }
  if (/\s{2,}/.test(text)) {
    fail("entry contains repeated whitespace");
  }
  if (!/sunscreen/i.test(text) || !/vampire|undead/i.test(text)) {
    fail("entry must unmistakably mention both sunscreen and the vampire");
  }

  console.log(`ok: entry.txt written and verified (${text.length} chars, 1 line)`);
}

main();
