"use client";

import { useEffect, useRef, useState } from "react";
import { checksSentence, normaliseWhitespace, pasteMode, quotedIds, splitPasted, type CheckedQuote, type CheckedResult, type SourceRecord } from "@/lib/verify";
import { raisedBy, resultAsText } from "@/lib/share";
import { addDecision, removeDecision, useDecisions } from "./decisions";

type Feature = { key: string; label: string; main_pr: number; decision_date: string; records: number; people: number };
type Result = CheckedResult & { recordCount: number; model?: string }; // saved samples have no model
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
      <section className="card">
        <label className="step" htmlFor="idea">1. Describe your feature idea</label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Let users pick from several fonts, including a normal non-handwritten one, from a font picker in the properties panel."
        />
      </section>

      <section className="card" aria-labelledby="s2">
        <span className="step" id="s2">2. Choose what users said</span>
        <div className="choices" role="group" aria-labelledby="s2">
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
            <label className="field" htmlFor="pasted">Comments from your users</label>
            <textarea
              id="pasted"
              style={{ minHeight: 180 }}
              value={pasted}
              onChange={(e) => setPasted(e.target.value)}
              placeholder={"I can never find the export button.\nExport keeps cropping my diagram."}
            />
            <p className="hint">
              {items.length === 0
                ? "One comment per line. If a comment runs over several lines, put a blank line between comments. Up to 150,000 characters."
                : items.length === 1
                  ? "1 comment. If that is your feature idea, put it in step 1 instead."
                  : `${items.length} comments, separated by ${pasteMode(pasted) === "line" ? "line. If one runs over several lines, put a blank line between comments" : "blank lines"}. ${pasted.length.toLocaleString("en-US")} characters.`}
            </p>
          </>
        )}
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
            {idea.length > MAX_IDEA ? `${idea.length}/${MAX_IDEA} characters, too long` : loading ? "This can take up to two minutes." : ""}
          </span>
        </div>
        <p className="hint">
          A live run sends your idea and any pasted comments to Google&apos;s Gemini AI, and Google may use them to improve its products. Leave out names, emails and anything private. This app doesn&apos;t store them.
        </p>
        {error && <div className="error" role="alert">{error}</div>}
      </section>

      {result && ranFor && <Results key={ranFor.id} result={result} ranFor={ranFor} sampleDate={sampleDate} />}
      <PastDecisions />
    </>
  );
}

function Results({ result, ranFor, sampleDate }: { result: Result; ranFor: Run; sampleDate: string | null }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  // Results are remounted for each run, so this moves to the new result once.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(resultAsText(result, ranFor, sampleDate));
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  }

  const quoted = quotedIds(result);
  const unquoted = ranFor.items.filter((r) => !quoted.has(r.id));

  const quote = (q: CheckedQuote, i: number) => (
    <blockquote key={i}>
      “{q.text}”
      {q.url ? (
        <a href={q.url} target="_blank" rel="noreferrer">Record {q.id.slice(1)} on GitHub ↗</a>
      ) : (
        <PastedSource quote={q} full={ranFor.items.find((r) => r.id === q.id)?.text ?? ""} />
      )}
    </blockquote>
  );

  return (
    <section aria-labelledby="result">
      <h2 id="result" className="result-title" ref={heading} tabIndex={-1}>Result</h2>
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
      <div className="row">
        <button className="secondary" onClick={copy}>Copy result</button>
        <span className="hint" style={{ marginTop: 0 }} role="status">
          {copied === "yes" ? "Copied." : copied === "failed" ? "The browser blocked copying. Select the text and copy it yourself." : ""}
        </span>
      </div>
      <h3 className="part">Case against</h3>
      {result.against.length === 0 ? (
        <p className="empty">Not enough evidence against this idea in the feedback. Nothing was invented to fill the space.</p>
      ) : (
        result.against.map((c, i) => (
          <div className="claim" key={i}>
            <h4>{i + 1}. {c.claim}</h4>
            <div className="people">Raised by {raisedBy(c.people, result.peopleLabel)}</div>
            {c.quotes.map(quote)}
          </div>
        ))
      )}

      <h3 className="part">Case for</h3>
      {result.for.length === 0 ? (
        <p className="empty">No supporting evidence found in the feedback.</p>
      ) : (
        result.for.map((c, i) => (
          <div className="claim for" key={i}>
            <h4>{c.claim}</h4>
            <div className="people">Raised by {raisedBy(c.people, result.peopleLabel)}</div>
            {c.quotes.map(quote)}
          </div>
        ))
      )}

      <h3 className="part">Not enough evidence</h3>
      {result.unknowns.length === 0 ? (
        <p className="empty">Nothing listed.</p>
      ) : (
        <ul className="unknowns">{result.unknowns.map((u, i) => <li key={i}>{u}</li>)}</ul>
      )}

      {unquoted.length > 0 && (
        <>
          <h3 className="part">Comments not quoted</h3>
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
        {result.model && ` AI model: ${result.model}.`}
      </p>

      <Decision ranFor={ranFor} />
    </section>
  );
}

// A quote is often part of a longer comment. Tapping its label shows the whole comment.
function PastedSource({ quote, full }: { quote: CheckedQuote; full: string }) {
  const label = `From pasted item ${quote.id.slice(1)}`;
  if (!full || normaliseWhitespace(full) === normaliseWhitespace(quote.text)) return <span className="src">{label}</span>;
  return (
    <details className="src">
      <summary>{label}: show the full comment</summary>
      <p>{full}</p>
    </details>
  );
}

function PastDecisions() {
  const decisions = useDecisions();
  if (decisions.length === 0) return null;
  return (
    <details className="card past">
      <summary>Past decisions ({decisions.length})</summary>
      <p className="hint">Saved in this browser only.</p>
      <ul>
        {decisions.map((d) => (
          <li key={d.at}>
            <div>
              <strong>{d.decision}:</strong> {d.idea}
              <small>{d.reason}</small>
              <small>{d.source}, {new Date(d.at).toLocaleDateString()}</small>
            </div>
            <button className="secondary" aria-label={`Remove decision: ${d.idea}`} onClick={() => removeDecision(d.at)}>Remove</button>
          </li>
        ))}
      </ul>
    </details>
  );
}

function Decision({ ranFor }: { ranFor: Run }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [saved, setSaved] = useState<"yes" | "failed" | null>(null);

  function save() {
    if (!choice || !reason.trim()) return;
    const ok = addDecision({ at: new Date().toISOString(), idea: ranFor.idea, source: ranFor.source, decision: choice, reason: reason.trim() });
    setSaved(ok ? "yes" : "failed");
  }

  return (
    <div className="card" style={{ marginTop: 28 }}>
      <fieldset>
        <legend className="step">3. Record your decision</legend>
        <div className="decisions">
          {["Build", "Change", "Drop"].map((d) => (
            <button key={d} className="choice" aria-pressed={choice === d} onClick={() => { setChoice(d); setSaved(null); }}>
              {d}
            </button>
          ))}
        </div>
        <input type="text" aria-label="One-line reason" placeholder="One-line reason" value={reason} onChange={(e) => { setReason(e.target.value); setSaved(null); }} maxLength={200} />
        <div className="row">
          <button className="primary" onClick={save} disabled={!choice || !reason.trim() || saved === "yes"}>Save decision</button>
          {saved === "yes" && <span className="saved" role="status">Saved. See Past decisions below.</span>}
          {saved === "failed" && <span role="alert">The browser blocked saving, so this decision is not stored.</span>}
        </div>
      </fieldset>
    </div>
  );
}
