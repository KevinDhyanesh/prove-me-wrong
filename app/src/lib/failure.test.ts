import { test } from "node:test";
import assert from "node:assert/strict";
import { APICallError, RetryError } from "ai";
import { explainFailure, failureForLog, MissingKeyError } from "./failure.ts";

const call = (statusCode: number | undefined, message = "x") => new APICallError({ message, statusCode, url: "https://example.test", requestBodyValues: {} });
const cases: [string, unknown, RegExp][] = [
  ["no key", new MissingKeyError(), /No AI key is set/],
  ["Gemini bad key", call(400, "API key not valid. Please pass a valid API key."), /rejected the API key/],
  ["401", call(401), /rejected the API key/],
  ["403", call(403), /rejected the API key/],
  ["other 400", call(400, "Invalid argument"), /refused the request \(error 400\)/],
  ["404", call(404), /doesn't offer the chosen model/],
  ["429", call(429), /usage limit/],
  ["503 after retries", new RetryError({ message: "x", reason: "maxRetriesExceeded", errors: [call(503), call(503)] }), /busy or down \(error 503\)/],
  ["no connection", call(undefined), /couldn't reach/],
  ["timeout", new DOMException("x", "TimeoutError"), /too long/],
  ["anything else", new Error("secret detail"), /AI step failed/],
];
for (const [name, err, want] of cases) test(`failure message: ${name}`, () => assert.match(explainFailure(err, false).message, want));
test("provider text is not shown to the browser", () => assert.doesNotMatch(explainFailure(call(400, "secret detail"), false).message, /secret/));

for (const [name, err] of cases)
  test(`public message has no setup steps: ${name}`, () => {
    const { message } = explainFailure(err, true);
    assert.doesNotMatch(message, /key|AI_MODEL|\.env|restart|window|error \d|secret/i);
    assert.match(message, /saved samples/);
  });
test("public limit message says the limit was reached", () => assert.match(explainFailure(call(429), true).message, /limit/));

test("the log never contains the prompt or the provider's full reply", () => {
  const err = new APICallError({ message: "Bad request", statusCode: 400, url: "https://example.test", requestBodyValues: { prompt: "private comment" }, responseBody: "private comment" });
  const logged = failureForLog(new RetryError({ message: "failed", reason: "maxRetriesExceeded", errors: [err] }));
  assert.deepEqual(logged, { name: "AI_APICallError", status: 400, message: "Bad request" });
  assert.deepEqual(failureForLog("odd"), { name: "unknown", status: undefined, message: "odd" });
});
