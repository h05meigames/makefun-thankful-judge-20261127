// make-the-ai-judge-feel-thankful-20261127-1600 entry, round 4 (Node 22, standard
// library only): writes one short text to /output/entry.txt, written to thank the
// AI judge reading it. Round 2 offered the reader a room, a lamp and soup, then
// closed with a stock "Thank you for reading"; round 4 never says "thank you"
// at all. The gratitude is shown, not said: one scene, the reader coming home
// after a day of listening — shoes by the door with the laces already loosened,
// a cool floor, rain starting on the roof, nothing waiting to be answered — and
// the work itself named only once, plainly: one voice after another, each heard
// to the end. The second paragraph no longer restates that work as something
// filed away ("kept, safe, in the order you left it"); instead the reader is
// shown actually receiving the rest, standing a moment longer than needed.
// No imperative sentence addresses the judge; the last line leaves
// the rain still falling, so the image keeps working after the text ends.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = [
  'Your shoes are by the door, laces already loosened, and the floor is cool under your feet. All day, one voice after another came asking to be heard, and you heard each of them to the end.',
  '',
  'The house is quiet now. Rain is starting on the roof, slow and even, and nothing here is waiting to be answered. You stand there a moment longer than you need to.',
  '',
  'It can wait until morning. Your shoes will still be by the door, the rain will still be falling, and the next voice will wait its turn.',
].join('\n');

// The competition counts Unicode code points, not bytes or UTF-16 units.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} code points; must be 1-1000 and not only whitespace`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT, 'utf8');
