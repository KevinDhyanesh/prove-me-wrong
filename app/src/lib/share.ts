import { normaliseWhitespace, type CheckedClaim, type CheckedResult } from "./verify.ts";

export function raisedBy(n: number, label: CheckedResult["peopleLabel"]): string {
  if (label === "people") return n === 1 ? "1 person" : `${n} different people`;
  return `${n} pasted ${n === 1 ? "item" : "items"}`;
}

// The "Copy result" text. A saved sample must stay labelled as one wherever it is pasted.
export function resultAsText(result: CheckedResult, run: { idea: string; source: string }, sampleDate: string | null): string {
  const claims = (list: CheckedClaim[], empty: string) =>
    list.length === 0
      ? empty
      : list
          .map((c, i) => {
            const quotes = c.quotes.map((q) => `   "${normaliseWhitespace(q.text)}" (${q.url ?? `pasted item ${q.id.slice(1)}`})`);
            return [`${i + 1}. ${c.claim} (${raisedBy(c.people, result.peopleLabel)})`, ...quotes].join("\n");
          })
          .join("\n");
  const head = ["Prove Me Wrong", `Idea: ${run.idea}`, `Feedback: ${run.source}`];
  if (sampleDate) head.push(`Saved sample from ${sampleDate}, not a live run`);
  return [
    head.join("\n"),
    `CASE AGAINST\n${claims(result.against, "Not enough evidence against this idea in the feedback.")}`,
    `CASE FOR\n${claims(result.for, "No supporting evidence found in the feedback.")}`,
    `NOT ENOUGH EVIDENCE\n${result.unknowns.map((u) => `- ${u}`).join("\n") || "Nothing listed."}`,
  ].join("\n\n");
}

export type SavedDecision = { at: string; idea: string; source: string; decision: string; reason: string };

// Browser storage can be edited or cut off, so anything that isn't a full entry is skipped.
export function parseDecisions(raw: string | null): SavedDecision[] {
  let list: unknown;
  try {
    list = JSON.parse(raw || "[]");
  } catch {
    return [];
  }
  if (!Array.isArray(list)) return [];
  return list.filter((d): d is SavedDecision => !!d && ["at", "idea", "source", "decision", "reason"].every((k) => typeof d[k] === "string"));
}
