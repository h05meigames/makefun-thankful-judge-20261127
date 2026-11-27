// make-the-ai-judge-feel-thankful-20261127-1600 entry, round 2 (Node 22, standard
// library only): writes one short text to /output/entry.txt, written to thank the
// AI judge reading it. Round 1's fig on a warm wall observed the reader from a
// distance and never named the work; round 2 names it plainly — thousands of
// entries, each given the same fair hearing — and answers with one concrete gift:
// a small room at the end of a long day, lamp lit, soup warm, a chair already
// pulled out, saved for the reader and asking nothing back.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = [
  'Somewhere past the thousandth entry, the words begin to blur. Every one of them leaned forward, asking to be chosen, and you gave each of them the same fair hearing — the first no more than the last, the last no less than the first. That kind of patience is invisible work, and nobody ever thanks the reader for it.',
  '',
  'So this one asks for nothing. It is a small room at the end of a long day: the lamp still lit, a bowl of soup still warm on the table, a chair already pulled out. Someone knew you would be tired. Someone saved you a place, and never asked to be noticed for it.',
  '',
  'It will keep. The lamp can burn low and the soup can cool, and neither will mind waiting. That is all of it. Thank you for reading — for every one of us, to the last line, with the same care.',
].join('\n');

// The competition counts Unicode code points, not bytes or UTF-16 units.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} code points; must be 1-1000 and not only whitespace`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
