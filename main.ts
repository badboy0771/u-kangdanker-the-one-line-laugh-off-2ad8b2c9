// The One-Line Laugh-Off — entry generator.
// Node stdlib only. Zero dependencies. Run: `node main.ts`
//
// What it does: validates one hard-coded joke line against every rule of
// the bounty (length, single line, no stray whitespace, no control chars,
// no banned cliches) and writes it — byte for byte, no trailing newline —
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// The entry
// ---------------------------------------------------------------------------
// Angle: a parking attendant billing the driver for the ATTENDANT's own
// emotional damage. The victim and the customer swap places in the last
// clause — that swap is the whole joke.
const ENTRY =
  "The parking attendant charged me extra for 'emotional damage' after watching me parallel park for eleven minutes.";

// ---------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------
const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Cliches that got past entries disqualified as duplicates, or that the
// judge has heard a hundred times. The validator refuses any line
// containing one of these (case-insensitive substring match).
const BANNED_PHRASES: readonly string[] = [
  "traffic",
  "macet",
  "alarm",
  "snooze",
  "coffee",
  "kopi",
  "my boss",
  "monday",
  "senin",
  "cat on my keyboard",
  "wifi",
  "wi-fi",
  "adulting",
];

// ---------------------------------------------------------------------------
// Checks — one small function per rule, so a failure names the exact rule.
// ---------------------------------------------------------------------------
function checkLength(entry: string): void {
  const n = [...entry].length; // code points, not UTF-16 units
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`length is ${n} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

function checkSingleCleanLine(entry: string): void {
  if (entry !== entry.trim()) throw new Error("leading/trailing whitespace");
  if (entry.trim().length === 0) throw new Error("entry is only whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
  if (/[\u0000-\u001F\u007F]/.test(entry)) {
    throw new Error("entry contains control characters");
  }
}

function checkNoCliches(entry: string): void {
  const lower = entry.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      throw new Error(`banned cliche present: "${phrase}"`);
    }
  }
}

function checkPunchlineShape(entry: string): void {
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with sentence punctuation");
  }
  if (entry.split(/\s+/).length < 5) {
    throw new Error("entry too short to carry a setup and a twist");
  }
}

const CHECKS: readonly ((entry: string) => void)[] = [
  checkLength,
  checkSingleCleanLine,
  checkNoCliches,
  checkPunchlineShape,
];

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function main(): void {
  for (const check of CHECKS) check(ENTRY);

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // writeFileSync with no "\n" appended: the file must not end with a
  // trailing newline, so the entry is written exactly as-is.
  writeFileSync(OUT_PATH, ENTRY, "utf8");

  const words = ENTRY.split(/\s+/).length;
  console.log(
    `OK: wrote ${[...ENTRY].length} chars (${words} words) to ${OUT_PATH}`,
  );
}

try {
  main();
} catch (err) {
  console.error(`INVALID ENTRY: ${(err as Error).message}`);
  process.exit(1);
}
