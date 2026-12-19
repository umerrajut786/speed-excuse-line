// Umbrella excuse: one funny line in the umbrella's own voice, at most
// 280 characters, written to /output/entry.txt. A grievance list (taxi,
// cousin, broken ribs) earns the hazard-pay punchline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = "I didn't vanish; I escaped—you left me in a taxi, lent me to your cousin, and still expected my two broken ribs to fight sideways rain without hazard pay.";
const cap = 280;
if (entry.includes('\n')) throw new Error('Entry must be one line.');
if (!entry.startsWith('I ')) throw new Error('Entry must speak in the umbrella\'s own voice.');
for (const cue of ['taxi', 'ribs', 'rain']) {
  if (!entry.includes(cue)) throw new Error(`Entry is missing the ${cue} detail.`);
}
if (entry.length > cap) throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
