import { APICallError, RetryError } from "ai";

export class MissingKeyError extends Error {}

const NO_RESULT = "so there is no result.";

const SAMPLES = "The saved samples still work.";

export const lastError = (err: unknown) => (RetryError.isInstance(err) ? err.lastError : err);

// AI SDK errors carry the whole request, including pasted comments. Log only these fields.
export function failureForLog(err: unknown): { name: string; status: number | undefined; message: string } {
  const cause = lastError(err);
  return {
    name: cause instanceof Error ? cause.name : "unknown",
    status: APICallError.isInstance(cause) ? cause.statusCode : undefined,
    message: cause instanceof Error ? cause.message : String(cause),
  };
}

// Visitors to the public site can't fix a key or a setting, so they get what to do next instead.
function publicMessage(status: number): string {
  if (status === 429) return `The live AI has reached its usage limit, ${NO_RESULT} Try again in a minute. If it still fails, try tomorrow. ${SAMPLES}`;
  if (status === 504) return `The live AI took too long to answer, ${NO_RESULT} Try again, or use less feedback. ${SAMPLES}`;
  return `The live AI isn't available right now, ${NO_RESULT} Try again in a few minutes. ${SAMPLES}`;
}

export function explainFailure(err: unknown, publicSite: boolean): { message: string; status: number } {
  const failure = ownerMessage(err);
  return publicSite ? { status: failure.status, message: publicMessage(failure.status) } : failure;
}

// Says what to fix, for the person running the app. The provider's own text stays in the server log.
function ownerMessage(err: unknown): { message: string; status: number } {
  if (err instanceof MissingKeyError) {
    return { status: 500, message: `No AI key is set, ${NO_RESULT} Add GEMINI_API_KEY to app/.env.local, then stop and restart the app.` };
  }
  const cause = lastError(err);
  if (cause instanceof Error && cause.name === "TimeoutError") {
    return { status: 504, message: `The AI provider took too long to answer, ${NO_RESULT} Try again, or use less feedback.` };
  }
  if (APICallError.isInstance(cause)) {
    const code = cause.statusCode;
    // Gemini answers a bad key with 400 "API key not valid", other providers with 401 or 403.
    if (code === 401 || code === 403 || (code === 400 && /api key/i.test(cause.message))) {
      return { status: 502, message: `The AI provider rejected the API key (error ${code}), ${NO_RESULT} Check the key, then restart the app.` };
    }
    if (code === 404) {
      return { status: 502, message: `The AI provider doesn't offer the chosen model to this key (error 404), ${NO_RESULT} Set AI_MODEL to a model your key can use.` };
    }
    if (code === 429) {
      return { status: 429, message: `The AI provider's usage limit was reached, ${NO_RESULT} Wait a minute and try again. If it keeps failing, the daily limit may be used up.` };
    }
    if (code && code >= 500) {
      return { status: 502, message: `The AI provider is busy or down (error ${code}), ${NO_RESULT} Try again in a minute.` };
    }
    if (code) return { status: 502, message: `The AI provider refused the request (error ${code}), ${NO_RESULT} The window running the app shows the details.` };
    return { status: 502, message: `The app couldn't reach the AI provider, ${NO_RESULT} Check the internet connection and try again.` };
  }
  return { status: 502, message: "The AI step failed, so there is no result. Nothing was invented to fill the gap. The window running the app shows the details." };
}
