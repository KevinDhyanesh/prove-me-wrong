import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDecisions, resultAsText } from "./share.ts";

const result = {
  against: [{ claim: "Privacy worry", people: 1, quotes: [{ id: "p4", text: "I don't want AI\nreading my notes." }] }],
  for: [{ claim: "Wanted", people: 2, quotes: [{ id: "r3", text: "Please add it", url: "https://x/3" }] }],
  unknowns: ["Whether people would pay"],
  checks: { quotesReturned: 2, quotesFailed: 0, claimsDropped: 0 },
  peopleLabel: "pasted items" as const,
};

test("copied result has the idea, claims, quotes and sources", () => {
  assert.equal(
    resultAsText(result, { idea: "AI chatbot", source: "Pasted feedback" }, null),
    `Prove Me Wrong
Idea: AI chatbot
Feedback: Pasted feedback

CASE AGAINST
1. Privacy worry (1 pasted item)
   "I don't want AI reading my notes." (pasted item 4)

CASE FOR
1. Wanted (2 pasted items)
   "Please add it" (https://x/3)

NOT ENOUGH EVIDENCE
- Whether people would pay`,
  );
});

test("a copied sample says it is not a live run", () => {
  assert.match(resultAsText(result, { idea: "a", source: "b" }, "2026-12-08"), /Saved sample from 2026-12-08, not a live run/);
});

test("empty sections say so; people are named as people", () => {
  const text = resultAsText({ ...result, against: [], unknowns: [], peopleLabel: "people" }, { idea: "a", source: "b" }, null);
  assert.match(text, /CASE AGAINST\nNot enough evidence against this idea in the feedback\./);
  assert.match(text, /NOT ENOUGH EVIDENCE\nNothing listed\./);
  assert.match(text, /\(2 different people\)/);
});

test("saved decisions survive damaged storage", () => {
  const good = { at: "2026-12-24T10:00:00.000Z", idea: "a", source: "b", decision: "Drop", reason: "c" };
  assert.deepEqual(parseDecisions(JSON.stringify([good, { at: 1 }, null])), [good]);
  for (const bad of [null, "", "{oops", "5", "null", "{}"]) assert.deepEqual(parseDecisions(bad), []);
});
