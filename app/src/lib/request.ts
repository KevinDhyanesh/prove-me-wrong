import { pasteMode, splitPasted, type SourceRecord } from "./verify.ts";

const MAX_IDEA = 1000;
const MAX_PASTE = 150_000; // characters
const MAX_ITEMS = 500;

type Parsed = { idea: string; records: SourceRecord[]; pasted: boolean };

// Checks what the browser sent. Anyone can send anything here, so no field is assumed to be text.
export function parseRequest(body: unknown, lookup: (key: string) => SourceRecord[] | null): Parsed | { error: string } {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return { error: "The app couldn't read that request. Reload the page and try again." };
  const field = (name: string) => {
    const v = (body as Record<string, unknown>)[name];
    return typeof v === "string" ? v.trim() : "";
  };

  const idea = field("idea");
  if (!idea) return { error: "Describe the feature idea in a sentence or two." };
  if (idea.length > MAX_IDEA) return { error: `The idea is too long (${idea.length.toLocaleString("en-US")} characters). Keep it under ${MAX_IDEA.toLocaleString("en-US")}.` };

  if (field("source") !== "paste") {
    const records = lookup(field("feature"));
    return records ? { idea, records, pasted: false } : { error: "Choose one of the three features." };
  }

  const text = field("pasted");
  if (!text) return { error: "Paste some feedback, or choose one of the Excalidraw features." };
  if (text.length > MAX_PASTE) return { error: `The pasted feedback is too long (${text.length.toLocaleString("en-US")} characters). The limit is ${MAX_PASTE.toLocaleString("en-US")}.` };
  const records = splitPasted(text);
  if (records.length > MAX_ITEMS) {
    const why = pasteMode(text) === "line" ? " There are no blank lines, so each line counts as one. Put a blank line between comments that run over several lines." : "";
    return { error: `That is ${records.length} items. The limit is ${MAX_ITEMS}.${why}` };
  }
  return { idea, records, pasted: true };
}
