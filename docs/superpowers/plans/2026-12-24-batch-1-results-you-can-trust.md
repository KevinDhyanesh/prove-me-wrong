# Batch 1: Results You Can Trust, Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** every result accounts for all the feedback it read, stays tied to its input, and bad requests fail clearly.

**Architecture:** pure functions in `app/src/lib`, tested with node's test runner; the route and the page call them.

**Tech Stack:** Next.js 16, React 19, TypeScript, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-24-ship-ready-design.md`

## Global Constraints

- No new dependencies. The prompt (`prompt.ts`) and `src/data/samples.json` do not change.
- Limits stay: idea 1,000 characters, paste 150,000 characters, 500 items.

## Review Focus

- Windows line endings in pasted text: split the same way (Task 1).
- A long single document with no blank lines goes over 500 items: the message explains the line rule (Task 2).
- Every comment quoted: no empty "not quoted" section (Task 3, browser).
- Source or text changed after the result: result unchanged (Task 3, browser).
- `feature: "constructor"` or a non-text idea: 400, not 500 (Task 2).

### Task 1: Split, unused items, check sentence

**Files:** `app/src/lib/verify.ts`, `app/src/lib/verify.test.ts`

**Produces:** `pasteMode(text): "blank" | "line"`, `splitPasted(text): SourceRecord[]`, `quotedIds(r: Pick<CheckedResult, "against" | "for">): Set<string>`, `checksSentence(checks): string`

- [x] Tests: `"a b\r\nc d"` gives 2 items; a text with one blank line keeps multi-line items; `quotedIds` covers both lists; `checksSentence` for none, quotes only, claims only, both.
- [x] Run `npm test`, see them fail; implement; see them pass; commit.

### Task 2: Request checks

**Files:** `app/src/lib/request.ts`, `app/src/lib/request.test.ts`, `app/src/lib/features.ts`, `app/src/app/api/analyze/route.ts`

**Produces:** `parseRequest(body: unknown, lookup: (key: string) => SourceRecord[] | null): { idea: string; records: SourceRecord[]; pasted: boolean } | { error: string }`

- [x] Tests: null, array, numeric idea, unknown feature, empty paste, over each limit, valid paste, valid feature.
- [x] Fail, implement, pass; `featureRecords` uses `Object.hasOwn`; commit.

### Task 3: Page

**Files:** `app/src/app/Analyzer.tsx`, `app/src/app/globals.css`

- [x] Snapshot the split items with the result; show idea and source above it; list comments not quoted; reset the decision for each new result.
- [x] Check in a browser with a simulated reply, at desktop and phone sizes; commit.
