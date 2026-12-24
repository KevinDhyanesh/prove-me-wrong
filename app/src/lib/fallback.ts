import { APICallError } from "ai";
import { failureForLog, lastError } from "./failure.ts";

// Worth trying another model: this one is overloaded, over its limit, or too slow.
export function isBusy(err: unknown): boolean {
  const cause = lastError(err);
  if (cause instanceof Error && cause.name === "TimeoutError") return true;
  return APICallError.isInstance(cause) && cause.statusCode !== undefined && (cause.statusCode === 429 || cause.statusCode >= 500);
}

// Runs `ask` with each model in turn until one answers.
export async function firstAvailable<T>(models: string[], ask: (model: string, isLast: boolean) => Promise<T>): Promise<{ model: string; value: T }> {
  for (const [i, model] of models.entries()) {
    const isLast = i === models.length - 1;
    try {
      return { model, value: await ask(model, isLast) };
    } catch (err) {
      if (isLast || !isBusy(err)) throw err;
      console.warn(`${model} is busy, trying ${models[i + 1]}`, failureForLog(err));
    }
  }
  throw new Error("No model to ask.");
}
