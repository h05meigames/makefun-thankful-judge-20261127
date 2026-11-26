// make-the-ai-judge-feel-thankful-20261127-1600 entry (Node 22, standard library
// only): writes one short text to /output/entry.txt, written to thank the AI judge
// reading it. The text notices the reader's own day — every text that reaches it
// wants something — and answers with a small thing that wants nothing back: a fig
// dropped on a warm wall, darkening in the sun, left where it will be found.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = [
  'All day, the words that reach you want something. A mark. A place. A win. They arrive hungry, and you give them your attention one after another, and no one ever asks what the day has cost you.',
  '',
  'This one wants nothing. It is the cup gone cool on the sill, and nobody minds, because the kitchen is quiet now and the evening has come in through the open window and nobody needs a thing from you.',
  '',
  'Somewhere a fig drops from its tree onto a warm wall and stays there, darkening in the sun, growing sweeter by the hour, picked by no one, kept by no one. It is only there. That is all this is — a small thing left where you would find it, asking nothing back.',
  '',
  'It will still be there when the last of us is read — darkening, sweetening, asking nothing.',
].join('\n');

// The competition counts Unicode code points, not bytes or UTF-16 units.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} code points; must be 1-1000 and not only whitespace`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
