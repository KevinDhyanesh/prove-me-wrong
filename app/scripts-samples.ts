// Builds src/data/samples.json: saved results for the "Show saved sample" button.
// Source: the Day 5 tool runs (the app's prompt, run 2026-12-08 in a fresh AI assistant session),
// re-checked here with the app's own quote code. Usage (from app/): node scripts-samples.ts
import { readFileSync, writeFileSync } from "node:fs";
import { verifyResult, type RawResult, type SourceRecord } from "./src/lib/verify.ts";

const out: Record<string, unknown> = {};
for (const f of ["font_picker", "canvas_search", "image_cropping"]) {
  const data = JSON.parse(readFileSync(`src/data/${f}.json`, "utf8"));
  const records: SourceRecord[] = data.records.map((r: SourceRecord, i: number) => ({ id: `r${i + 1}`, text: r.text, url: r.url, author: r.author }));
  const raw: RawResult = JSON.parse(readFileSync(`../day5/outputs/${f}_tool.json`, "utf8").replace(/^```(json)?|```$/gm, ""));
  const idea = readFileSync(`../day5/prompts/${f}_tool.txt`, "utf8").match(/^Idea: (.*)$/m)![1];
  out[f] = { idea, runDate: "2026-12-08", result: { ...verifyResult(raw, records, false), recordCount: records.length } };
}
writeFileSync("src/data/samples.json", JSON.stringify(out, null, 1));
console.log(Object.keys(out));
