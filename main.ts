// The Robots Moved In: One-Line Joke Contest
// make.fun bounty entry — one single-line joke about robots quietly
// taking over everyday life (gate: 1-240 characters).
// Prints the line to stdout and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), which is the judged
// artifact for this program/v1 contest.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: no invasion, just appliances organising without me —
// and a bedtime enforced on the one person paying for the place.
const line =
  "The robots didn't kick down my door — my fridge, vacuum and thermostat just started a group chat without me, and now the house dims the lights at 9:30 like I'm a toddler who pays rent.";

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
