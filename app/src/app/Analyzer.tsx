"use client";

import { useEffect, useRef, useState } from "react";
import { checksSentence, normaliseWhitespace, pasteMode, quotedIds, splitPasted, type CheckedClaim, type CheckedQuote, type CheckedResult, type SourceRecord } from "@/lib/verify";
import { raisedBy, resultAsText } from "@/lib/share";
import { Board, Note, Pin, ReadableNote } from "./Board";
import { addDecision, removeDecision, useDecisions } from "./decisions";

type Result = CheckedResult & { recordCount: number; model?: string };
// What a result was run on, copied at that moment so later edits to the boxes can't change it.
type Run = { id: number; idea: string; items: SourceRecord[] };

const MAX_IDEA = 1000;
// Shown with saved decisions and copied results.
const SOURCE = "Pasted feedback";
const TILT = [-1.4, 1.1, -0.8, 1.3, -1.2, 1.6, -1.7, 0.9];
const tilt = (i: number) => TILT[i % TILT.length];

export default function Analyzer() {
  const [pasted, setPasted] = useState("");
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [ranFor, setRanFor] = useState<Run | null>(null);
  const ideaBox = useRef<HTMLTextAreaElement>(null);
  const errorNote = useRef<HTMLDivElement>(null);

  const items = splitPasted(pasted);

  // A failed run comes back to this screen with nothing focused, so go to the message.
  useEffect(() => {
    if (error && document.activeElement === document.body) {
      errorNote.current?.focus({ preventScroll: true });
      errorNote.current?.scrollIntoView({ block: "center" });
    }
  }, [error]);

  async function run() {
    setError(null);
    if (!idea.trim()) return setError("Describe the feature idea in a sentence or two.");
    if (idea.length > MAX_IDEA) return setError(`The idea is too long. Keep it under ${MAX_IDEA} characters.`);
    if (!pasted.trim()) return setError("Paste at least one comment from your users.");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "paste", pasted, idea }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) throw new Error(data?.error ?? "The AI step failed, so there is no result. Try again in a minute.");
      setResult(data);
      setRanFor((last) => ({ id: (last?.id ?? 0) + 1, idea: idea.trim(), items }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  function startAgain() {
    setResult(null);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => ideaBox.current?.focus({ preventScroll: true }));
  }

  if (loading) {
    return (
      <Board key="waiting" arrive>
        <Waiting
          idea={idea.trim()}
          reading={`${items.length} pasted ${items.length === 1 ? "comment" : "comments"}`}
          peek={items.slice(0, 8)}
        />
      </Board>
    );
  }

  if (result && ranFor) {
    return (
      <Board key={ranFor.id} arrive>
        <Results result={result} ranFor={ranFor} onStartAgain={startAgain} />
        <PastDecisions />
      </Board>
    );
  }

  return (
    <Board key="ask">
      <div className="two">
        <header>
          <h1 className="chalk title written">Prove<br />me wrong</h1>
          <p className="lede">Thinking of building a new feature? Find out why your users might not want it, before you build it.</p>
        </header>
        <Note node="how" tilt={0.8} size="md">
          <h2 className="hand label">How it works</h2>
          <ol className="steps">
            <li><strong>Write your feature idea.</strong> It can be for any app or product.</li>
            <li><strong>Paste what your users say.</strong> Reviews, support messages and survey answers all work.</li>
            <li><strong>See the case against it.</strong> The AI reads every comment and shows the best reasons not to build it, each with your users&apos; exact words. You see the case for it too.</li>
            <li><strong>Make the call.</strong> Build it, change it or drop it.</li>
          </ol>
        </Note>
      </div>

      <div className="two entry">
        <Note from="how" tilt={-0.6} size="lg">
          <label className="hand label" htmlFor="idea">Your feature idea</label>
          <textarea
            id="idea"
            ref={ideaBox}
            className="hand on-lines"
            rows={5}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="What do you want to build? A sentence or two is enough."
          />
          {idea.length > MAX_IDEA && <p className="warn">{idea.length}/{MAX_IDEA} characters, too long</p>}
        </Note>
        <Note from="how" tilt={0.5} size="lg">
          <label className="hand label" htmlFor="pasted">What your users say</label>
          <textarea
            id="pasted"
            className="hand on-lines"
            rows={4}
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            aria-describedby="pasted-hint"
            placeholder="Paste their comments here, one per line."
          />
          <p id="pasted-hint">
            {items.length === 0
              ? "Long comments? Put a blank line between them."
              : items.length === 1
                ? "1 comment. Add more if you have them, one per line."
                : `${items.length} comments, separated by ${pasteMode(pasted) === "line" ? "line. If one runs over several lines, put a blank line between comments" : "blank lines"}. ${pasted.length.toLocaleString("en-US")} of 150,000 characters.`}
          </p>
        </Note>
      </div>

      {error && (
        <div className="note error" role="alert" ref={errorNote} tabIndex={-1}>
          <Pin />
          <div className="paper"><p>{error}</p></div>
        </div>
      )}
      <div className="row actions">
        <button type="button" className="btn cta" onClick={run}>Make the case against it</button>
        <p className="small-print">
          This sends your idea and the comments to Google&apos;s Gemini AI, and Google may use them to improve its products. Leave out names, emails and anything private. This app doesn&apos;t store them.
        </p>
      </div>
      <PastDecisions />
    </Board>
  );
}

function Waiting({ idea, reading, peek }: { idea: string; reading: string; peek: SourceRecord[] }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const pile = useRef<HTMLElement>(null);
  const [glass, setGlass] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    let i = 0;
    function look() {
      const notes = [...(pile.current?.querySelectorAll<HTMLElement>(".note") ?? [])].filter((n) => n.offsetParent);
      if (notes.length === 0) return;
      const n = notes[i++ % notes.length];
      setGlass({ left: n.offsetLeft + n.offsetWidth - 72, top: n.offsetTop + n.offsetHeight - 62 });
    }
    const first = requestAnimationFrame(look);
    const timer = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? undefined : setInterval(look, 2000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(timer);
    };
  }, []);

  return (
    <>
      <div className="waiting">
        <h1 className="chalk written" ref={heading} tabIndex={-1}>Building the case</h1>
        <p role="status">Reading {reading}. This can take up to two minutes.</p>
        <Note node="idea" tilt={-1} size="md">
          <p className="hand label">Your idea</p>
          <p className="hand clamp">{idea}</p>
          <Clock />
        </Note>
      </div>
      <section ref={pile} className="pile" aria-labelledby="pile">
        <h2 id="pile" className="hidden-label">Some of the comments being read</h2>
        <div className="four">
          {peek.map((r, i) => (
            <ReadableNote key={r.id} from="idea" group="waiting" tilt={tilt(i)} text={r.text} meta={`One of the comments being read: pasted item ${r.id.slice(1)}.`}>
              <span className="src">Pasted item {r.id.slice(1)}</span>
            </ReadableNote>
          ))}
        </div>
        {glass && (
          <svg className="glass" style={glass} aria-hidden="true" viewBox="0 0 120 120">
            <path d="M74 74l34 34" stroke="#4A2C15" strokeWidth="15" strokeLinecap="round" />
            <circle cx="47" cy="47" r="36" fill="#DDF3FF" fillOpacity=".28" stroke="#C9CFD2" strokeWidth="8" />
            <path d="M25 42a24 24 0 0 1 18-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
          </svg>
        )}
      </section>
    </>
  );
}

function Clock() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const began = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - began) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);
  return <p className="clock">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} so far</p>;
}

const COUNT = ["No", "One", "Two", "Three", "Four", "Five"];
const claimCount = (n: number, side: string) => `${COUNT[n] ?? n} ${n === 1 ? "claim" : "claims"} ${side}`;

function Results({ result, ranFor, onStartAgain }: { result: Result; ranFor: Run; onStartAgain: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  // The board is remounted for each run, so this moves to the new result once.
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(resultAsText(result, { idea: ranFor.idea, source: SOURCE }));
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  }

  const quoted = quotedIds(result);
  const unquoted = ranFor.items.filter((r) => !quoted.has(r.id));
  const last = result.against.length - 1;

  return (
    <>
      <header className="verdict">
        <button type="button" className="btn on-board small" onClick={onStartAgain}>Try another idea</button>
        <Note node="idea" tilt={-0.6} size="lg">
          <h1 className="hand" ref={heading} tabIndex={-1}>{ranFor.idea}</h1>
          <p>
            Checked against {result.recordCount} pasted {result.recordCount === 1 ? "comment" : "comments"}.
          </p>
          <div className="row">
            <button type="button" className="btn ink small" onClick={copy}>{copied === "yes" ? "Copied" : "Copy result"}</button>
            <span role="status">
              {copied === "yes" ? <span className="hidden-label">Copied.</span> : copied === "failed" ? "The browser blocked copying. Select the text and copy it yourself." : ""}
            </span>
          </div>
        </Note>
      </header>

      <div className="sides">
        <section aria-labelledby="against">
          <h2 id="against" className="h2"><span className="chalk">{claimCount(result.against.length, "against")}</span><Pin from="idea" node="against" /></h2>
          {result.against.length === 0 ? (
            <Note from="against" tilt={-0.7}><p>Not enough evidence against this idea in the feedback. Nothing was invented to fill the space.</p></Note>
          ) : (
            <div className="pair">
              {result.against.map((c, i) => (
                <Claim key={i} side="against" index={i} claim={c} wide={i === 0 || (i === last && last % 2 === 1)} label={result.peopleLabel} items={ranFor.items} />
              ))}
            </div>
          )}
        </section>

        <section aria-labelledby="for" className="for">
          <h2 id="for" className="h2"><span className="chalk">{claimCount(result.for.length, "for")}</span><Pin blue from="idea" node="for" /></h2>
          {result.for.length === 0 ? (
            <Note blue from="for" tilt={0.7}><p>No supporting evidence found in the feedback.</p></Note>
          ) : (
            <div className="stack">
              {result.for.map((c, i) => (
                <Claim key={i} side="for" index={i} claim={c} label={result.peopleLabel} items={ranFor.items} />
              ))}
            </div>
          )}
        </section>
      </div>

      <section aria-labelledby="unknowns" className="later">
        <h2 id="unknowns" className="h2"><span className="chalk">Not enough evidence</span></h2>
        <Note tilt={-0.4}>
          {result.unknowns.length === 0 ? (
            <p>Nothing listed.</p>
          ) : (
            <ul className="hand unknowns">{result.unknowns.map((u, i) => <li key={i}>{u}</li>)}</ul>
          )}
        </Note>
      </section>

      {unquoted.length > 0 && (
        <section aria-labelledby="unquoted" className="later">
          <h2 id="unquoted" className="h2"><span className="chalk">Comments not quoted</span></h2>
          <Note tilt={0.3}>
            <details open={unquoted.length <= 10}>
              <summary>
                {unquoted.length} of {result.recordCount} pasted comments {unquoted.length === 1 ? "is" : "are"} not quoted above. Check {unquoted.length === 1 ? "it" : "them"} in case the AI missed something.
              </summary>
              <ul className="unquoted">
                {unquoted.map((r) => <li key={r.id}><strong>Item {r.id.slice(1)}</strong><span className="hand">{r.text}</span></li>)}
              </ul>
            </details>
          </Note>
        </section>
      )}

      <Decision ranFor={ranFor} />

      <p className="small-print checks">
        Read {result.recordCount} {result.recordCount === 1 ? "item" : "items"} and quoted {quoted.size} of them. Every quote shown was checked word for word against its source by code, not the AI. {checksSentence(result.checks)}
        {result.model && ` AI model: ${result.model}.`}
      </p>
    </>
  );
}

function Claim({ side, index, claim, wide = false, label, items }: { side: "against" | "for"; index: number; claim: CheckedClaim; wide?: boolean; label: CheckedResult["peopleLabel"]; items: SourceRecord[] }) {
  const [open, setOpen] = useState(false); // phones start with one quote for each claim
  const node = `${side}-${index}`;
  const blue = side === "for";
  const raised = `Raised by ${raisedBy(claim.people, label)}`;
  const more = claim.quotes.length - 1;
  return (
    <article className={wide ? "claim wide" : "claim"}>
      <ReadableNote heading from={side} node={node} blue={blue} group={side} size={index === 0 && !blue ? "lg" : "md"} tilt={tilt(index + 2) * 0.7} text={claim.claim} meta={raised}>
        <p className="raised">{raised}</p>
      </ReadableNote>
      <div className={open ? "quotes open" : "quotes"}>
        {claim.quotes.map((q, i) => (
          <Quote key={i} quote={q} node={node} blue={blue} tilt={tilt(index + i)} claim={claim.claim} full={items.find((r) => r.id === q.id)?.text ?? ""} />
        ))}
      </div>
      {more > 0 && (
        <button type="button" className="btn on-board small more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show fewer quotes" : `Show ${more} more ${more === 1 ? "quote" : "quotes"}`}
        </button>
      )}
    </article>
  );
}

function Quote({ quote, node, blue, tilt, claim, full }: { quote: CheckedQuote; node: string; blue: boolean; tilt: number; claim: string; full: string }) {
  const where = quote.url ? `Record ${quote.id.slice(1)}` : `Pasted item ${quote.id.slice(1)}`;
  return (
    <ReadableNote from={node} blue={blue} group={node} tilt={tilt} text={`“${quote.text}”`} meta={`${where}. Evidence for the claim: ${claim}`}>
      {quote.url ? (
        <a className="link src" href={quote.url} target="_blank" rel="noreferrer">{where} on GitHub</a>
      ) : (
        <PastedSource quote={quote} full={full} />
      )}
    </ReadableNote>
  );
}

// A quote is often part of a longer comment. Tapping its label shows the whole comment.
function PastedSource({ quote, full }: { quote: CheckedQuote; full: string }) {
  const label = `From pasted item ${quote.id.slice(1)}`;
  if (!full || normaliseWhitespace(full) === normaliseWhitespace(quote.text)) return <span className="src">{label}</span>;
  return (
    <details className="src">
      <summary>{label}: show the full comment</summary>
      <p className="hand">{full}</p>
    </details>
  );
}

function PastDecisions() {
  const decisions = useDecisions();
  if (decisions.length === 0) return null;
  return (
    <Note tilt={-0.3} className="past">
      <details>
        <summary>Past decisions ({decisions.length})</summary>
        <p>Saved in this browser only.</p>
        <ul>
          {decisions.map((d) => (
            <li key={d.at}>
              <div>
                <p className="hand"><strong>{d.decision}:</strong> {d.idea}</p>
                <p>{d.reason}</p>
                <p>{d.source}, {new Date(d.at).toLocaleDateString()}</p>
              </div>
              <button type="button" className="btn ink small" aria-label={`Remove decision: ${d.idea}`} onClick={() => removeDecision(d.at)}>Remove</button>
            </li>
          ))}
        </ul>
      </details>
    </Note>
  );
}

function Decision({ ranFor }: { ranFor: Run }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [saved, setSaved] = useState<"yes" | "failed" | "no choice" | "no reason" | null>(null);

  function save() {
    if (!choice) return setSaved("no choice");
    if (!reason.trim()) return setSaved("no reason");
    const ok = addDecision({ at: new Date().toISOString(), idea: ranFor.idea, source: SOURCE, decision: choice, reason: reason.trim() });
    setSaved(ok ? "yes" : "failed");
  }

  return (
    <section aria-labelledby="decision" className="later decision">
      <h2 id="decision" className="h2"><span className="chalk">Close the case</span></h2>
      <Note tilt={0.5} size="lg">
        <div className="stamps" role="group" aria-label="Your decision">
          {["Build", "Change", "Drop"].map((d, i) => (
            <button key={d} type="button" className="stamp" aria-pressed={choice === d} style={{ rotate: `${tilt(i)}deg` }} onClick={() => { setChoice(d); setSaved(null); }}>
              {d}
            </button>
          ))}
        </div>
        <label className="hand label" htmlFor="reason">One-line reason</label>
        <input id="reason" type="text" className="hand boxed" value={reason} onChange={(e) => { setReason(e.target.value); setSaved(null); }} maxLength={200} />
        <div className="row">
          <button type="button" className="btn cta" onClick={save} disabled={saved === "yes"}>Save decision</button>
          <strong role="status">
            {saved === "yes" ? "Saved. See Past decisions below."
              : saved === "failed" ? "The browser blocked saving, so this decision is not stored."
              : saved === "no choice" ? "Pick Build, Change or Drop first."
              : saved === "no reason" ? "Add a one-line reason first." : ""}
          </strong>
        </div>
        {saved === "yes" && <span className="mark sealed slam" aria-hidden="true">{choice}</span>}
      </Note>
    </section>
  );
}
