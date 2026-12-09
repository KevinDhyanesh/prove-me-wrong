import "server-only";
import { generateText, Output } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";
import { verifyResult, type RawResult, type SourceRecord } from "./verify";
import { buildPrompt } from "./prompt";

// Local: set ANTHROPIC_API_KEY in .env.local and the Anthropic API is called directly.
// On Vercel without that key, the request goes through Vercel AI Gateway (no stored key).
function model() {
  if (process.env.ANTHROPIC_API_KEY) return anthropic(process.env.AI_MODEL || "claude-sonnet-5-5");
  return process.env.AI_MODEL || "anthropic/claude-sonnet-5.5";
}

const quote = z.object({ id: z.string(), text: z.string() });
const claim = z.object({ claim: z.string(), quotes: z.array(quote) });
const schema = z.object({ against: z.array(claim), for: z.array(claim), unknowns: z.array(z.string()) });

export async function analyze(idea: string, records: SourceRecord[], pasted: boolean) {
  const { output } = await generateText({
    model: model(),
    output: Output.object({ schema }),
    prompt: buildPrompt(idea, records),
    maxRetries: 1,
    abortSignal: AbortSignal.timeout(240_000),
  });
  return verifyResult(output as RawResult, records, pasted);
}
