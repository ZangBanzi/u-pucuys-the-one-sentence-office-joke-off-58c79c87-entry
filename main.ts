// The One-Sentence Office Joke-Off
// A make.fun entry: writes the entry line to /output/entry.txt (the gate reads it there).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The comparison works in threes — jamming under pressure, refusing
// Mondays, performing only under senior supervision — and each trait
// is equally true of the machine and the employee confessing it.
const LINE = "The office printer and I have a lot in common: we both jam under pressure, refuse to start on Mondays, and only produce anything when someone senior is standing over us.";

// The gate accepts 1 to 199 characters; fail loudly here rather than
// writing an entry the checker would reject.
if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1..199 limit`);
}

// Write the single line to the output directory, and report its
// character count so a human running the program sees it is in bounds.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
process.stdout.write('wrote entry.txt (' + [...LINE].length + ' chars)\n');
