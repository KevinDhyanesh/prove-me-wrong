import "server-only";
import { generateText, Output } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { createGoogle } from "@ai-sdk/google";
import { z } from "zod";
import { verifyResult, type RawResult, type SourceRecord } from "./verify";
import { buildPrompt } from "./prompt";
import { MissingKeyError } from "./failure";

// The first of these that is set decides the provider:
// 1. GEMINI_API_KEY: Google Gemini API. 2. ANTHROPIC_API_KEY: Anthropic API.
// 3. Neither: Vercel AI Gateway (works on Vercel only, no stored key).
// AI_MODEL overrides the default model and must be a model id of the provider in use.
function model() {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) return createGoogle({ apiKey: geminiKey })(process.env.AI_MODEL || "gemini-3.8-flash");
  if (process.env.ANTHROPIC_API_KEY) return anthropic(process.env.AI_MODEL || "claude-sonnet-5-5");
  if (!process.env.VERCEL && !process.env.AI_GATEWAY_API_KEY) throw new MissingKeyError();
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
