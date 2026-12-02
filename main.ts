// Funniest One-Line Programmer Horoscope — make.fun entry (program/v1).
// The whole entry is one line of text: this program writes it, byte for byte,
// to /output/entry.txt. The line is fixed in the source, so two runs always
// produce the same file (no clock, no randomness, no input, no network).
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts  ->  writes out/entry.txt
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The horoscope itself, picked from 18 candidates by a pairwise knockout
// judged on the bounty brief: forecast voice first, joke in the last words,
// no stock star-sign phrases and none of the brief's named stock jokes.
const HOROSCOPE =
  'Gemini: The stars see a merge in your future: conflict-free, painless, ' +
  'and not yours. You are the branch being merged into, and deleted.';

// The gate wants UTF-8 text of 1 to 159 characters on a single line and not
// only white space; fail loudly here rather than ship an invalid entry.
// The length is counted the way the gate counts it: string length in
// characters, which for this pure-ASCII line equals its byte count (136).
const MAX_CHARS = 159;
function checkLine(line: string): void {
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('horoscope must be a single line');
  }
  if (line.trim().length === 0) {
    throw new Error('horoscope must not be blank');
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`horoscope must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
}

checkLine(HOROSCOPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), HOROSCOPE, 'utf8');
