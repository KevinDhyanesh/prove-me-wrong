// Day 6 (simulated): build the app's exact prompt for each persona's pasted feedback,
// and, once outputs exist, run the app's quote check on them.
// Usage (from app/): node scripts-simulate.ts
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { buildPrompt } from "./src/lib/prompt.ts";
import { verifyResult, splitPasted, type RawResult } from "./src/lib/verify.ts";

const dir = "../day6/simulated";
for (const n of [1, 2, 3]) {
  const idea = readFileSync(`${dir}/persona_${n}_idea.txt`, "utf8").trim();
  const records = splitPasted(readFileSync(`${dir}/persona_${n}_feedback.txt`, "utf8"));
  writeFileSync(`${dir}/persona_${n}_prompt.txt`, buildPrompt(idea, records));
  const out = `${dir}/persona_${n}_output.json`;
  if (!existsSync(out)) continue;
  const raw: RawResult = JSON.parse(readFileSync(out, "utf8").replace(/^```(json)?|```$/gm, ""));
  const checked = { ...verifyResult(raw, records, true), recordCount: records.length };
  writeFileSync(`${dir}/persona_${n}_checked.json`, JSON.stringify(checked, null, 1));
  console.log(n, JSON.stringify({ ...checked.checks, against: checked.against.length, for: checked.for.length }));
}
