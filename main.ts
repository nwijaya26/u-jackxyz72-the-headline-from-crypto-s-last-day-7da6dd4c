// The headline from crypto's last day.
//
// The joke is one irony, told in two beats. Beat one names the
// person: Satoshi Nakamoto, the inventor of the money, is now out
// of work — crypto is over, so the job that defined him is gone.
// Beat two is the form he has to fill in to survive in the old
// world: under "previous job" he has to write down what he did,
// and what he did was invent money. The creator of trustless money
// now has to ask a government office for fiat, on paper, in a
// queue. That is the whole headline: the man who replaced the
// system now needs the system.
//
// Why it reads like a real newspaper headline: a named person, a
// concrete bureaucratic act (filing for unemployment), a specific
// duration (17 years — Bitcoin's whole life, 2009 to 2026), and a
// second clause that lands the punchline instead of explaining it.
// No obituary, no funeral, no dip, no margin call — the field is
// drowning in those, so this one walks in through a different door.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const MIN_LEN = 1;
const MAX_LEN = 200;
const OUT_ENV = "MAKEFUN_OUTPUT_DIR";
const OUT_FALLBACK = "/output";
const OUT_NAME = "entry.txt";

// Two beats, in the order they are read. A plain list: order is
// the meaning here, and a list cannot silently lose a piece the
// way a keyed lookup can.
//
// The 17 is not a magic number: Bitcoin's first block was mined
// in 2009 and this headline is dated 2026, so the self-employment
// lasted the whole life of the currency. Deriving it from the two
// years keeps the arithmetic honest — if either year were wrong,
// the headline would say so.
const FIRST_BLOCK_YEAR = 2009;
const LAST_DAY_YEAR = 2026;
const YEARS_SELF_EMPLOYED = LAST_DAY_YEAR - FIRST_BLOCK_YEAR;

const beats: string[] = [
  `Satoshi Nakamoto Files for Unemployment After ${YEARS_SELF_EMPLOYED} Years Self-Employed; `,
  "Lists 'Inventing Money' as Previous Job",
];

const line: string = beats.join("");

function fail(msg: string): never {
  throw new Error(msg);
}

function checkSingleLine(s: string): void {
  if (s.includes("\n") || s.includes("\r")) fail("line must be a single line");
}

function checkNotBlank(s: string): void {
  if (s.trim().length === 0) fail("line must not be blank");
}

function checkPlainText(s: string): void {
  if (/[^\x20-\x7E]/.test(s) || s.includes("<") || s.includes(">")) {
    fail("line must be plain printable text");
  }
}

function checkLength(s: string): void {
  const n = [...s].length;
  if (n < MIN_LEN || n > MAX_LEN) fail(`line length ${n} outside ${MIN_LEN}-${MAX_LEN}`);
}

function validate(s: string): string {
  checkSingleLine(s);
  checkNotBlank(s);
  checkPlainText(s);
  checkLength(s);
  return s;
}

function outPath(): string {
  const dir = process.env[OUT_ENV] ?? OUT_FALLBACK;
  return resolve(join(dir, OUT_NAME));
}

function main(): void {
  const good = validate(line);
  const dest = outPath();
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, good, "utf8");
  const words = good.split(/\s+/).filter((w) => w.length > 0).length;
  // Two beats: the filing, then the form.
  console.log(`beats: ${beats.length} in order; wrote ${[...good].length} chars, ${words} words -> ${dest}`);
}

main();
