// Reply-All Regret — entry for u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised after a read-through: the HR invite lands harder than a
// generic consequence, so the line ends there. One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = "“Just reply-all so everyone sees you're on top of it,” he said; by noon I was on top of an HR meeting invite.";
// Cap matches the brief's 140-character limit exactly.
const cap = 140;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
