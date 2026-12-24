import "server-only";
import { generateText, Output, type LanguageModel } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { createGoogle } from "@ai-sdk/google";
import { z } from "zod";
import { verifyResult, type RawResult, type SourceRecord } from "./verify";
import { buildPrompt } from "./prompt";
import { MissingKeyError } from "./failure";
import { firstAvailable } from "./fallback";

// Gemini 3.8 Flash is often overloaded, so a lighter model with its own capacity and quota is the backup.
const GEMINI_MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
const FIRST_TRY_MS = 60_000; // then move to the backup
const LAST_TRY_MS = 180_000;

// The first of these that is set decides the provider:
// 1. GEMINI_API_KEY: Google Gemini API. 2. ANTHROPIC_API_KEY: Anthropic API.
// 3. Neither: Vercel AI Gateway (works on Vercel only, no stored key).
// AI_MODEL replaces the default models, with no backup, and must be a model id of the provider in use.
function provider(): { models: string[]; connect: (id: string) => LanguageModel } {
  const own = process.env.AI_MODEL;
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) return { models: own ? [own] : GEMINI_MODELS, connect: createGoogle({ apiKey: geminiKey }) };
  if (process.env.ANTHROPIC_API_KEY) return { models: [own || "claude-sonnet-5-5"], connect: anthropic };
  if (!process.env.VERCEL && !process.env.AI_GATEWAY_API_KEY) throw new MissingKeyError();
  return { models: [own || "anthropic/claude-sonnet-5.5"], connect: (id) => id };
}

const quote = z.object({ id: z.string(), text: z.string() });
const claim = z.object({ claim: z.string(), quotes: z.array(quote) });
const schema = z.object({ against: z.array(claim), for: z.array(claim), unknowns: z.array(z.string()) });

export async function analyze(idea: string, records: SourceRecord[], pasted: boolean) {
  const { models, connect } = provider();
  const { model, value } = await firstAvailable(models, async (id, isLast) => {
    const { output } = await generateText({
      model: connect(id),
      output: Output.object({ schema }),
      prompt: buildPrompt(idea, records),
      maxRetries: isLast ? 1 : 0,
      abortSignal: AbortSignal.timeout(isLast ? LAST_TRY_MS : FIRST_TRY_MS),
    });
    return output;
  });
  return { ...verifyResult(value as RawResult, records, pasted), model };
}
