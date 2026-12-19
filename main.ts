// A getaway note scribbled on the back of a taxi receipt.
// Revision: fresh rewrite with self-checking guards before departure.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const getawayAlibi: string =
  "I didn't vanish; I escaped—you left me in a taxi, lent me to your cousin, and still expected my two broken ribs to fight sideways rain without hazard pay.";
const alibiCeiling = 280;
const storyLandmarks: readonly string[] = [
  "taxi",
  "cousin",
  "broken ribs",
  "sideways rain",
  "hazard pay",
];

function inspectAlibi(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("alibi must stay on a single line");
  }
  if (line.length > alibiCeiling) {
    throw new Error(`alibi runs ${line.length} chars, ceiling is ${alibiCeiling}`);
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("alibi may not carry links");
  }
  for (const landmark of storyLandmarks) {
    if (!line.includes(landmark)) {
      throw new Error(`alibi is missing the named landmark: ${landmark}`);
    }
  }
}

inspectAlibi(getawayAlibi);

const dropPoint = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dropPoint, { recursive: true });
writeFileSync(join(dropPoint, "entry.txt"), getawayAlibi + "\n", "utf8");
console.log(getawayAlibi);
