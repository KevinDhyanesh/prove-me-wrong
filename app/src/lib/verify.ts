// Code-level checks on the AI's output. The AI is never trusted to quote correctly:
// every quote must appear word for word in the record it cites, or it is removed.

export type SourceRecord = {
  id: string; // id shown to the AI
  text: string;
  url?: string; // GitHub link; absent for pasted feedback
  author?: string; // used only to count people; never sent to the browser
};

export type RawQuote = { id: string; text: string };
export type RawClaim = { claim: string; quotes: RawQuote[] };
export type RawResult = { against: RawClaim[]; for: RawClaim[]; unknowns: string[] };

export type CheckedQuote = { id: string; text: string; url?: string };
export type CheckedClaim = { claim: string; quotes: CheckedQuote[]; people: number };
export type CheckedResult = {
  against: CheckedClaim[];
  for: CheckedClaim[];
  unknowns: string[];
  checks: {
    quotesReturned: number;
    quotesFailed: number; // not found word for word, or cited an unknown record
    claimsDropped: number; // every quote failed
  };
  peopleLabel: "people" | "pasted items";
};

const MAX_AGAINST = 5;
const MAX_FOR = 3;
const MIN_QUOTE_CHARS = 8;

// Only whitespace is normalised (line breaks, repeated spaces). Wording, punctuation and case must match exactly.
export function normaliseWhitespace(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

export function quoteAppearsIn(quote: string, source: string): boolean {
  const q = normaliseWhitespace(quote);
  if (q.length < MIN_QUOTE_CHARS) return false; // too short to be evidence
  // A shortened quote ("a ... b") fails here unless the source literally contains it.
  return normaliseWhitespace(source).includes(q);
}

// The AI refers to records by internal ids (r30, p15). People see "record 30" or "item 15",
// matching the labels on the quotes, so rewrite ids that name a real record.
export function readableIds(text: string, byId: Map<string, SourceRecord>, pasted: boolean): string {
  return text.replace(/\b([rp])(\d+)\b/g, (m, _p, n, at: number) => {
    if (!byId.has(m)) return m;
    const word = pasted ? "item" : "record";
    const startsSentence = at === 0 || /[.!?]\s+$/.test(text.slice(0, at));
    return `${startsSentence ? word[0].toUpperCase() + word.slice(1) : word} ${n}`;
  });
}

function checkClaims(
  claims: RawClaim[],
  byId: Map<string, SourceRecord>,
  max: number,
  counters: CheckedResult["checks"],
  pasted: boolean,
): CheckedClaim[] {
  const out: CheckedClaim[] = [];
  for (const c of claims) {
    const kept: CheckedQuote[] = [];
    const seen = new Set<string>();
    for (const q of c.quotes ?? []) {
      counters.quotesReturned++;
      const rec = byId.get(q.id);
      if (!rec || !quoteAppearsIn(q.text, rec.text)) {
        counters.quotesFailed++;
        continue;
      }
      const key = `${q.id}\u0000${normaliseWhitespace(q.text)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      kept.push({ id: q.id, text: q.text.trim(), url: rec.url });
    }
    if (kept.length === 0 || !c.claim?.trim()) {
      counters.claimsDropped++;
      continue;
    }
    // Count different people, not comments. Pasted feedback has no authors, so count distinct items.
    const people = new Set(
      kept.map((q) => {
        const rec = byId.get(q.id)!;
        return pasted || !rec.author ? `item:${rec.id}` : `author:${rec.author.toLowerCase()}`;
      }),
    ).size;
    out.push({ claim: readableIds(c.claim.trim(), byId, pasted), quotes: kept, people });
  }
  // Strongest first: the AI is asked to order them; ties broken by how many people raised it.
  return out
    .map((c, i) => ({ c, i }))
    .sort((a, b) => b.c.people - a.c.people || a.i - b.i)
    .map(({ c }) => c)
    .slice(0, max);
}

export function verifyResult(raw: RawResult, records: SourceRecord[], pasted: boolean): CheckedResult {
  const byId = new Map(records.map((r) => [r.id, r]));
  const checks = { quotesReturned: 0, quotesFailed: 0, claimsDropped: 0 };
  return {
    against: checkClaims(raw.against ?? [], byId, MAX_AGAINST, checks, pasted),
    for: checkClaims(raw.for ?? [], byId, MAX_FOR, checks, pasted),
    unknowns: (raw.unknowns ?? []).map((u) => readableIds(u.trim(), byId, pasted)).filter(Boolean).slice(0, 5),
    checks,
    peopleLabel: pasted ? "pasted items" : "people",
  };
}

// Pasted feedback: blank lines separate comments. With no blank line, each line is its own comment.
export function pasteMode(text: string): "blank" | "line" {
  return /\n\s*\n/.test(text.trim()) ? "blank" : "line";
}

export function splitPasted(text: string): SourceRecord[] {
  return text
    .trim()
    .split(pasteMode(text) === "blank" ? /\n\s*\n/ : /\n/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t, i) => ({ id: `p${i + 1}`, text: t }));
}

// Records that at least one shown quote came from. The page uses it to say what was left out.
export function quotedIds(r: Pick<CheckedResult, "against" | "for">): Set<string> {
  return new Set([...r.against, ...r.for].flatMap((c) => c.quotes.map((q) => q.id)));
}

export function checksSentence({ quotesReturned, quotesFailed, claimsDropped }: CheckedResult["checks"]): string {
  const claims = `${claimsDropped} claim${claimsDropped === 1 ? "" : "s"} left with no quotes`;
  if (quotesFailed === 0) return claimsDropped === 0 ? "" : `Removed ${claims}.`;
  const failed = `${quotesFailed} of ${quotesReturned} quotes failed that check and ${quotesFailed === 1 ? "was" : "were"} removed`;
  return claimsDropped === 0 ? `${failed}.` : `${failed}, along with ${claims}.`;
}
