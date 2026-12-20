// Reply-All Regret — entry for the worst-advice one-liner bounty.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The advice sounds like visibility; the cost arrives by noon as an
// HR invite. Ending on the invite keeps the confession concrete.
const entry =
  '“Just reply-all so everyone sees you\'re on top of it,” he said; ' +
  'by noon I was on top of an HR meeting invite.';

// Draft notes: an earlier version blamed a group chat instead of
// reply-all, but the workplace setting makes the cost instant and
// public. The quoted advice stays short so the confession carries
// the line, and the HR invite is the final image rather than an
// explanation of what went wrong afterwards.
// Brief cap: one line, at most 140 characters.
const cap = 140;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
