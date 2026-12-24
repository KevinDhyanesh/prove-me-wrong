// Day 5 scoring: run the same code-level quote check the app uses on every saved output.
// Usage (from app/): node scripts-score.ts
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { verifyResult, type RawResult, type SourceRecord } from "./src/lib/verify.ts";

const FEATURES = ["font_picker", "canvas_search", "image_cropping"];
const summary: Record<string, unknown> = {};
for (const f of FEATURES) {
  const data = JSON.parse(readFileSync(`src/data/${f}.json`, "utf8"));
  const records: SourceRecord[] = data.records.map((r: SourceRecord, i: number) => ({ id: `r${i + 1}`, text: r.text, url: r.url, author: r.author }));
  for (const kind of ["tool", "plain"]) {
    const p = `../day5/outputs/${f}_${kind}.json`;
    if (!existsSync(p)) { summary[`${f}_${kind}`] = "missing"; continue; }
    let raw: RawResult;
    try { raw = JSON.parse(readFileSync(p, "utf8").replace(/^```(json)?|```$/gm, "")); } catch { summary[`${f}_${kind}`] = "unparseable"; continue; }
    const checked = verifyResult(raw, records, false);
    writeFileSync(`../day5/outputs/${f}_${kind}.checked.json`, JSON.stringify(checked, null, 1));
    summary[`${f}_${kind}`] = {
      against_returned: raw.against?.length ?? 0, against_kept: checked.against.length,
      for_returned: raw.for?.length ?? 0, for_kept: checked.for.length,
      ...checked.checks,
      against_claims: checked.against.map((c) => `${c.claim} [${c.people} people]`),
    };
  }
}
writeFileSync("../day5/check_summary.json", JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary, null, 1));
