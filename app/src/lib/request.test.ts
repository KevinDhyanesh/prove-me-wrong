import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRequest } from "./request.ts";

const records = [{ id: "r1", text: "I need more fonts", author: "alice" }];
const lookup = (key: string) => (key === "font_picker" ? records : null);
const cases: [string, unknown, RegExp][] = [
  ["null", null, /couldn't read/],
  ["a list", [], /couldn't read/],
  ["an idea that isn't text", { source: "paste", pasted: "x", idea: 5 }, /Describe the feature idea/],
  ["blank idea", { source: "paste", pasted: "x", idea: "  " }, /Describe the feature idea/],
  ["long idea", { source: "paste", pasted: "x", idea: "a".repeat(1001) }, /too long \(1,001 characters\)/],
  ["feedback that isn't text", { source: "paste", pasted: {}, idea: "a" }, /Paste at least one comment/],
  ["long feedback", { source: "paste", pasted: "a".repeat(150_001), idea: "a" }, /limit is 150,000/],
  ["too many lines", { source: "paste", pasted: "a\n".repeat(501), idea: "a" }, /501 items.*each line counts as one/],
  ["too many blocks", { source: "paste", pasted: "a\n\n".repeat(501), idea: "a" }, /501 items\. The limit is 500\.$/],
  ["unknown feature", { source: "feature", feature: "x", idea: "a" }, /Choose one of the three/],
  ["feature that isn't text", { source: "feature", feature: 1, idea: "a" }, /Choose one of the three/],
];
for (const [name, body, want] of cases)
  test(`bad request: ${name}`, () => {
    const r = parseRequest(body, lookup);
    assert.ok("error" in r);
    assert.match(r.error, want);
  });

test("good requests", () => {
  assert.deepEqual(parseRequest({ source: "feature", feature: "font_picker", idea: " a " }, lookup), { idea: "a", records, pasted: false });
  assert.deepEqual(parseRequest({ source: "paste", pasted: "one\ntwo", idea: "a" }, lookup), {
    idea: "a",
    records: [{ id: "p1", text: "one" }, { id: "p2", text: "two" }],
    pasted: true,
  });
});
