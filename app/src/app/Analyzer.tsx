"use client";

import { useState } from "react";
import { checksSentence, pasteMode, quotedIds, splitPasted, type CheckedQuote, type CheckedResult, type SourceRecord } from "@/lib/verify";

type Feature = { key: string; label: string; main_pr: number; decision_date: string; records: number; people: number };
type Result = CheckedResult & { recordCount: number };
// What a result was run on, copied at that moment so later edits to the boxes can't change it.
type Run = { id: number; idea: string; source: string; items: SourceRecord[] };

type Sample = { idea: string; runDate: string; result: Result };

const MAX_IDEA = 1000;

export default function Analyzer({ features, samples }: { features: Feature[]; samples: Record<string, Sample> }) {
  const [source, setSource] = useState<string>(features[0]?.key ?? "paste");
  const [pasted, setPasted] = useState("");
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [ranFor, setRanFor] = useState<Run | null>(null);
  const [sampleDate, setSampleDate] = useState<string | null>(null);

  const isPaste = source === "paste";
  const items = splitPasted(pasted);
  const sourceName = isPaste ? "Pasted feedback" : features.find((f) => f.key === source)?.label ?? source;
  const sample = isPaste ? undefined : samples[source];

  // A saved result from an earlier run. No AI call, no network. Always shown with a "Saved sample" badge.
  function showSample() {
    if (!sample) return;
    setError(null);
    setIdea(sample.idea);
    setResult(sample.result);
    setSampleDate(sample.runDate);
    setRanFor({ id: Date.now(), idea: sample.idea, source: sourceName, items: [] });
  }

  async function run() {
    setError(null);
    if (!idea.trim()) return setError("Describe the feature idea in a sentence or two.");
    if (idea.length > MAX_IDEA) return setError(`The idea is too long. Keep it under ${MAX_IDEA} characters.`);
    if (isPaste && !pasted.trim()) return setError("Paste some feedback, or choose one of the Excalidraw features.");
    setLoading(true);
    setResult(null);
    setSampleDate(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isPaste ? { source: "paste", pasted, idea } : { source: "feature", feature: source, idea }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) throw new Error(data?.error ?? "The AI step failed, so there is no result. Try again in a minute.");
      setResult(data);
      setRanFor({ id: Date.now(), idea: idea.trim(), source: sourceName, items: isPaste ? items : [] });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="card" aria-labelledby="s1">
        <span className="step" id="s1">1. Choose the feedback</span>
        <div className="choices" role="group" aria-labelledby="s1">
          {features.map((f) => (
            <button key={f.key} className="choice" aria-pressed={source === f.key} onClick={() => setSource(f.key)}>
              {f.label}
              <small>
                {f.records} issues and comments from {f.people} people, before {f.decision_date}
              </small>
            </button>
          ))}
          <button className="choice" aria-pressed={isPaste} onClick={() => setSource("paste")}>
            Paste your own
            <small>One comment per line</small>
          </button>
        </div>
        {!isPaste && (
          <p className="hint">
            Public Excalidraw GitHub issues and comments written before the feature&apos;s pull request was opened. Bots are excluded.
          </p>
        )}
        {isPaste && (
          <>
            <textarea
              aria-label="Pasted feedback"
              style={{ marginTop: 12, minHeight: 180 }}
              value={pasted}
              onChange={(e) => setPasted(e.target.value)}
              placeholder={"I can never find the export button.\nExport keeps cropping my diagram."}
            />
            <p className="hint">
              {items.length === 0
                ? "One comment per line. If a comment runs over several lines, put a blank line between comments. Up to 150,000 characters."
                : `${items.length} ${items.length === 1 ? "comment" : "comments"}, separated by ${pasteMode(pasted) === "line" ? "line. If one runs over several lines, put a blank line between comments" : "blank lines"}. ${pasted.length.toLocaleString("en-US")} characters.`}
            </p>
          </>
        )}
      </section>

      <section className="card">
        <label className="step" htmlFor="idea">2. Describe the feature idea</label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Let users pick from several fonts, including a normal non-handwritten one, from a font picker in the properties panel."
        />
        <div className="row">
          <button className="primary" onClick={run} disabled={loading}>
            {loading ? "Reading the feedback…" : "Make the case against it"}
          </button>
          {sample && (
            <button className="secondary" onClick={showSample} disabled={loading} title="Shows a saved result from an earlier run. No AI call is made.">
              Show saved sample
            </button>
          )}
          <span className="hint" style={{ marginTop: 0 }}>
            {idea.length > MAX_IDEA ? `${idea.length}/${MAX_IDEA} characters, too long` : loading ? "This can take up to a minute." : ""}
          </span>
        </div>
        {error && <div className="error" role="alert">{error}</div>}
      </section>

      {result && ranFor && <Results key={ranFor.id} result={result} ranFor={ranFor} sampleDate={sampleDate} />}
    </>
  );
}

function Results({ result, ranFor, sampleDate }: { result: Result; ranFor: Run; sampleDate: string | null }) {
  const quoted = quotedIds(result);
  const unquoted = ranFor.items.filter((r) => !quoted.has(r.id));
  const label = (n: number) => (result.peopleLabel === "people" ? `${n} ${n === 1 ? "person" : "different people"}` : `${n} pasted ${n === 1 ? "item" : "items"}`);

  const quote = (q: CheckedQuote, i: number) => (
    <blockquote key={i}>
      “{q.text}”
      {q.url ? (
        <a href={q.url} target="_blank" rel="noreferrer">Record {q.id.slice(1)} on GitHub ↗</a>
      ) : (
        <span className="src" title={ranFor.items.find((r) => r.id === q.id)?.text}>From pasted item {q.id.slice(1)}</span>
      )}
    </blockquote>
  );

  return (
    <section aria-live="polite">
      {sampleDate && (
        <p className="sample-badge" role="note">
          <strong>Saved sample, not a live run.</strong> Result of this idea from an earlier run of the same prompt ({sampleDate}), with quotes re-checked by the same code. No AI call was made.
        </p>
      )}
      <p className="ran-for">
        <strong>Idea:</strong> {ranFor.idea}
        <br />
        <strong>Feedback:</strong> {ranFor.source}
      </p>
      <h2>Case against</h2>
      {result.against.length === 0 ? (
        <p className="empty">Not enough evidence against this idea in the feedback. Nothing was invented to fill the space.</p>
      ) : (
        result.against.map((c, i) => (
          <div className="claim" key={i}>
            <h3>{i + 1}. {c.claim}</h3>
            <div className="people">Raised by {label(c.people)}</div>
            {c.quotes.map(quote)}
          </div>
        ))
      )}

      <h2>Case for</h2>
      {result.for.length === 0 ? (
        <p className="empty">No supporting evidence found in the feedback.</p>
      ) : (
        result.for.map((c, i) => (
          <div className="claim for" key={i}>
            <h3>{c.claim}</h3>
            <div className="people">Raised by {label(c.people)}</div>
            {c.quotes.map(quote)}
          </div>
        ))
      )}

      <h2>Not enough evidence</h2>
      {result.unknowns.length === 0 ? (
        <p className="empty">Nothing listed.</p>
      ) : (
        <ul className="unknowns">{result.unknowns.map((u, i) => <li key={i}>{u}</li>)}</ul>
      )}

      {unquoted.length > 0 && (
        <>
          <h2>Comments not quoted</h2>
          <details open={unquoted.length <= 10}>
            <summary>
              {unquoted.length} of {result.recordCount} pasted comments {unquoted.length === 1 ? "is" : "are"} not quoted above. Check {unquoted.length === 1 ? "it" : "them"} in case the AI missed something.
            </summary>
            <ul className="unquoted">
              {unquoted.map((r) => <li key={r.id}><span className="src">Item {r.id.slice(1)}</span>{r.text}</li>)}
            </ul>
          </details>
        </>
      )}

      <p className="checks" style={{ marginTop: 20 }}>
        Read {result.recordCount} {result.recordCount === 1 ? "item" : "items"} and quoted {quoted.size} of them. Every quote shown was checked word for word against its source by code, not the AI. {checksSentence(result.checks)}
      </p>

      <Decision ranFor={ranFor} />
    </section>
  );
}

function Decision({ ranFor }: { ranFor: { idea: string; source: string } }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [saved, setSaved] = useState(false);

  function save() {
    if (!choice || !reason.trim()) return;
    const entry = { at: new Date().toISOString(), idea: ranFor.idea, source: ranFor.source, decision: choice, reason: reason.trim() };
    const log = JSON.parse(localStorage.getItem("pmw-decisions") ?? "[]");
    localStorage.setItem("pmw-decisions", JSON.stringify([entry, ...log]));
    setSaved(true);
  }

  return (
    <div className="card" style={{ marginTop: 28 }}>
      <fieldset>
        <legend className="step">3. Record your decision</legend>
        <div className="decisions">
          {["Build", "Change", "Drop"].map((d) => (
            <button key={d} className="choice" aria-pressed={choice === d} onClick={() => { setChoice(d); setSaved(false); }}>
              {d}
            </button>
          ))}
        </div>
        <input type="text" aria-label="One-line reason" placeholder="One-line reason" value={reason} onChange={(e) => { setReason(e.target.value); setSaved(false); }} maxLength={200} />
        <div className="row">
          <button className="primary" onClick={save} disabled={!choice || !reason.trim()}>Save decision</button>
          {saved && <span className="saved">Saved in this browser.</span>}
        </div>
      </fieldset>
    </div>
  );
}
