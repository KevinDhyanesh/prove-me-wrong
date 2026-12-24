import { test } from "node:test";
import assert from "node:assert/strict";
import { APICallError } from "ai";
import { firstAvailable, isBusy } from "./fallback.ts";

const call = (statusCode: number | undefined) => new APICallError({ message: "x", statusCode, url: "https://example.test", requestBodyValues: {} });
const timeout = new DOMException("x", "TimeoutError");

test("only an overloaded, limited or slow model counts as busy", () => {
  for (const e of [call(429), call(500), call(503), call(504), timeout]) assert.equal(isBusy(e), true);
  for (const e of [call(400), call(401), call(403), call(404), call(undefined), new Error("x")]) assert.equal(isBusy(e), false);
});

test("uses the second model when the first is busy, and says which one answered", async () => {
  const tried: string[] = [];
  const out = await firstAvailable(["a", "b"], async (m) => {
    tried.push(m);
    if (m === "a") throw call(503);
    return 1;
  });
  assert.deepEqual([out, tried], [{ model: "b", value: 1 }, ["a", "b"]]);
});

test("does not try the second model when the first answers or the key is wrong", async () => {
  const tried: string[] = [];
  assert.equal((await firstAvailable(["a", "b"], async (m) => tried.push(m))).model, "a");
  await assert.rejects(firstAvailable(["a", "b"], async (m) => { tried.push(m); throw call(403); }), (e) => APICallError.isInstance(e) && e.statusCode === 403);
  assert.deepEqual(tried, ["a", "a"]);
});

test("when every model is busy, the last error is reported", async () => {
  await assert.rejects(firstAvailable(["a", "b"], async (m) => { throw m === "a" ? timeout : call(429); }), (e) => APICallError.isInstance(e) && e.statusCode === 429);
});
