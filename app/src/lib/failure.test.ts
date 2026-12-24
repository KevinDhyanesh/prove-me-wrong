import { test } from "node:test";
import assert from "node:assert/strict";
import { APICallError, RetryError } from "ai";
import { explainFailure, MissingKeyError } from "./failure.ts";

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
for (const [name, err, want] of cases) test(`failure message: ${name}`, () => assert.match(explainFailure(err).message, want));
test("provider text is not shown to the browser", () => assert.doesNotMatch(explainFailure(call(400, "secret detail")).message, /secret/));
