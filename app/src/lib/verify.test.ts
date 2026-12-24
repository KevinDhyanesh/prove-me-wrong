// Run with: npm test  (node's built-in test runner, TypeScript via type stripping)
import { test } from "node:test";
import assert from "node:assert/strict";
import { checksSentence, pasteMode, quotedIds, quoteAppearsIn, verifyResult, splitPasted, type SourceRecord } from "./verify.ts";

const records: SourceRecord[] = [
  { id: "r1", text: "I really need more fonts.\nThe hand-drawn one is hard to read in diagrams.", author: "alice", url: "https://x/1" },
  { id: "r2", text: "Please add a font for Chinese characters, Virgil has none.", author: "bob", url: "https://x/2" },
  { id: "r3", text: "Same here, the hand-drawn one is hard to read in diagrams.", author: "Alice", url: "https://x/3" },
];

test("exact quote passes, line breaks may differ", () => {
  assert.equal(quoteAppearsIn("I really need more fonts. The hand-drawn one", records[0].text), true);
});

test("altered quote is rejected", () => {
  assert.equal(quoteAppearsIn("I really need many more fonts.", records[0].text), false);
  assert.equal(quoteAppearsIn("i really need more fonts.", records[0].text), false); // case changed
  assert.equal(quoteAppearsIn("I really need more fonts ... hard to read", records[0].text), false); // shortened
});

test("too-short quote is rejected", () => {
  assert.equal(quoteAppearsIn("fonts", records[0].text), false);
});

test("failed quotes are removed, claims with none left are removed, people are counted by author", () => {
  const out = verifyResult(
    {
      against: [
        {
          claim: "The default font is hard to read",
          quotes: [
            { id: "r1", text: "The hand-drawn one is hard to read in diagrams." },
            { id: "r3", text: "the hand-drawn one is hard to read in diagrams." },
            { id: "r2", text: "Virgil is ugly" }, // invented
          ],
        },
        { claim: "Invented objection", quotes: [{ id: "r9", text: "this record does not exist" }] },
      ],
      for: [{ claim: "Non-Latin scripts need fonts", quotes: [{ id: "r2", text: "Please add a font for Chinese characters" }] }],
      unknowns: ["Whether non-GitHub users care"],
    },
    records,
    false,
  );
  assert.equal(out.against.length, 1);
  assert.equal(out.against[0].quotes.length, 2);
  assert.equal(out.against[0].people, 1); // alice and Alice are the same person
  assert.equal(out.checks.quotesFailed, 2);
  assert.equal(out.checks.claimsDropped, 1);
  assert.equal(out.for[0].quotes[0].url, "https://x/2");
});

test("pasted feedback splits on blank lines and counts items", () => {
  const items = splitPasted("first item here\n\nsecond item here\nstill second\n\n\nthird item here");
  assert.deepEqual(items.map((i) => i.id), ["p1", "p2", "p3"]);
  const out = verifyResult(
    { against: [{ claim: "c", quotes: [{ id: "p1", text: "first item here" }, { id: "p2", text: "second item here" }] }], for: [], unknowns: [] },
    items,
    true,
  );
  assert.equal(out.against[0].people, 2);
  assert.equal(out.peopleLabel, "pasted items");
});

test("record ids in claims and unknowns become the labels people see", () => {
  const items = splitPasted("first item here\n\nsecond item here");
  const out = verifyResult(
    { against: [{ claim: "Only p2 says so", quotes: [{ id: "p2", text: "second item here" }] }], for: [], unknowns: ["Record p1 was ignored; p9 is not a record"] },
    items,
    true,
  );
  assert.equal(out.against[0].claim, "Only item 2 says so");
  assert.equal(out.unknowns[0], "Record item 1 was ignored; p9 is not a record");
  const gh = verifyResult({ against: [], for: [], unknowns: ["r3 suggests"] }, records, false);
  assert.equal(gh.unknowns[0], "Record 3 suggests");
});

test("with no blank line, each pasted line is its own comment", () => {
  const items = splitPasted("Search is too slow\r\nI lost my notes\r\n");
  assert.deepEqual(items, [{ id: "p1", text: "Search is too slow" }, { id: "p2", text: "I lost my notes" }]);
  assert.equal(pasteMode("one\ntwo\n\n"), "line"); // trailing blank lines don't count
  assert.equal(pasteMode("one\r\ntwo\r\n\r\nthree"), "blank");
  assert.equal(splitPasted("one\r\ntwo\r\n\r\nthree").length, 2);
  assert.deepEqual(splitPasted(" \n \n"), []);
});

test("quotedIds covers both sides and counts a record once", () => {
  const c = (...ids: string[]) => ({ claim: "c", people: 1, quotes: ids.map((id) => ({ id, text: "t" })) });
  assert.deepEqual([...quotedIds({ against: [c("p1", "p2")], for: [c("p2", "p4")] })], ["p1", "p2", "p4"]);
});

test("the check sentence reads correctly in every case", () => {
  const s = (quotesReturned: number, quotesFailed: number, claimsDropped: number) => checksSentence({ quotesReturned, quotesFailed, claimsDropped });
  assert.equal(s(5, 0, 0), "");
  assert.equal(s(5, 0, 1), "Removed 1 claim left with no quotes.");
  assert.equal(s(5, 1, 0), "1 of 5 quotes failed that check and was removed.");
  assert.equal(s(5, 2, 2), "2 of 5 quotes failed that check and were removed, along with 2 claims left with no quotes.");
});
