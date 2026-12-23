import { APICallError, RetryError } from "ai";
import { analyze } from "@/lib/analyze";
import { featureRecords } from "@/lib/features";
import { splitPasted } from "@/lib/verify";

export const maxDuration = 300;

const MAX_IDEA = 1000;
const MAX_PASTE = 150_000; // characters
const MAX_ITEMS = 500;

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(req: Request) {
  let body: { source?: string; feature?: string; pasted?: string; idea?: string };
  try {
    body = await req.json();
  } catch {
    return bad("The request was not valid JSON.");
  }
  const idea = (body.idea ?? "").trim();
  if (!idea) return bad("Describe the feature idea in a sentence or two.");
  if (idea.length > MAX_IDEA) return bad(`The idea is too long (${idea.length} characters). Keep it under ${MAX_IDEA}.`);

  let records;
  const pasted = body.source === "paste";
  if (pasted) {
    const text = (body.pasted ?? "").trim();
    if (!text) return bad("Paste some feedback, or choose one of the Excalidraw features.");
    if (text.length > MAX_PASTE) return bad(`The pasted feedback is too long (${text.length.toLocaleString()} characters). The limit is ${MAX_PASTE.toLocaleString()}.`);
    records = splitPasted(text);
    if (records.length > MAX_ITEMS) return bad(`That is ${records.length} items. The limit is ${MAX_ITEMS}.`);
  } else {
    records = featureRecords(body.feature ?? "");
    if (!records) return bad("Choose one of the three features.");
  }

  try {
    const result = await analyze(idea, records, pasted);
    // Pasted quotes carry the pasted text back so the page can point to it instead of a link.
    return Response.json({ ...result, recordCount: records.length });
  } catch (err) {
    console.error("analyze failed", err);
    const cause = RetryError.isInstance(err) ? err.lastError : err;
    if (APICallError.isInstance(cause) && cause.statusCode === 429) {
      return bad("The AI provider's usage limit was reached, so there is no result. Wait a minute and try again. If it keeps failing, the daily limit may be used up.", 429);
    }
    return bad("The AI step failed, so there is no result. Nothing was invented to fill the gap. Try again in a minute.", 502);
  }
}
