"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

type Point = [number, number];
type Reading = { text: string; meta: string; url: string; many: boolean };

const OpenNote = createContext<(e: MouseEvent<HTMLButtonElement>) => void>(() => {});
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const round = (n: number) => Math.round(n * 10) / 10;

// A string hangs a little between its two ends. The offset draws the same curve lower, for its shadow.
function hang(a: Point, b: Point) {
  const sag = Math.min(54, Math.abs(b[0] - a[0]) * 0.11);
  return (o: number) =>
    `M${round(a[0])} ${round(a[1] + o)}Q${round((a[0] + b[0]) / 2)} ${round((a[1] + b[1]) / 2 + sag + o)} ${round(b[0])} ${round(b[1] + o)}`;
}

// The notes a person can flip through from this one: same group, and not folded away.
const group = (n: HTMLElement) =>
  [...n.closest("main")!.querySelectorAll<HTMLElement>("[data-group]")].filter((x) => x.dataset.group === n.dataset.group && x.offsetParent);

/**
 * The chalkboard. It draws string from each pin with `data-from` to the element whose `data-node` matches,
 * and lifts a note off the board when it is opened to read. `picked` moves the string to the chosen evidence.
 */
export function Board({ picked, arrive = false, children }: { picked?: string; arrive?: boolean; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const red = useRef<SVGPathElement>(null);
  const blue = useRef<SVGPathElement>(null);
  const shadow = useRef<SVGPathElement>(null);
  const tween = useRef(0);
  const pickedEnd = useRef<Point | null>(null);

  const centre = useCallback((el: HTMLElement, bottom = false): Point => {
    let x = el.offsetWidth / 2;
    let y = bottom ? el.offsetHeight - 6 : el.offsetHeight / 2;
    for (let n: HTMLElement | null = el; n && n !== root.current; n = n.offsetParent as HTMLElement | null) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return [x, y];
  }, []);

  const paint = useCallback((r: string, b: string, s: string) => {
    red.current?.setAttribute("d", r);
    blue.current?.setAttribute("d", b);
    shadow.current?.setAttribute("d", s);
  }, []);

  const measure = useCallback(() => {
    const el = root.current;
    if (!el || tween.current) return;
    let r = "", b = "", s = "";
    const pins = [...el.querySelectorAll<HTMLElement>(".pin")].filter((p) => p.offsetParent);
    pins.forEach((pin, n) => {
      const from = pin.dataset.from;
      const isBlue = pin.classList.contains("blue");
      if (!from || (from === "idea" && isBlue && el.offsetWidth <= 1000)) return; // one column: that string would cross every note
      const source = el.querySelector<HTMLElement>(`[data-node="${from}"]`);
      if (!source) return;
      const end = centre(pin);
      let start = centre(source, !source.classList.contains("pin"));
      const above = pins[n - 1]?.parentElement;
      if (above?.classList.contains("note")) {
        const p = centre(above, true); // notes in one column hang from the note above
        if (Math.abs(p[0] - end[0]) < 24 && p[1] < end[1]) start = p;
      }
      const d = hang(start, end);
      if (isBlue) b += d(0);
      else r += d(0);
      s += d(5);
      if (from === "evidence") pickedEnd.current = end;
    });
    paint(r, b, s);
  }, [centre, paint]);

  useEffect(() => {
    const el = root.current!;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts.ready.then(measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(tween.current);
      tween.current = 0;
    };
  }, [measure]);

  // The string springs from the last picked note to the new one.
  useLayoutEffect(() => {
    const el = root.current!;
    cancelAnimationFrame(tween.current);
    tween.current = 0;
    const from = pickedEnd.current;
    const pin = el.querySelector<HTMLElement>('.pin[data-from="evidence"]');
    const idea = el.querySelector<HTMLElement>('[data-node="idea"]');
    const hub = el.querySelector<HTMLElement>('.pin[data-node="evidence"]');
    if (!from || !pin || !idea || !hub || calm()) return measure();
    const began = performance.now();
    const step = (now: number) => {
      const u = Math.min(1, Math.max(0, now - began) / 650);
      if (u === 1) {
        tween.current = 0;
        return measure();
      }
      const to = centre(pin);
      const w = 1 - 2 ** (-9 * u) * Math.cos(u * 9);
      const end: Point = [from[0] + (to[0] - from[0]) * w, from[1] + (to[1] - from[1]) * w];
      const first = hang(centre(idea, true), centre(hub));
      const second = hang(centre(hub), end);
      paint(first(0) + second(0), "", first(5) + second(5));
      pickedEnd.current = end;
      tween.current = requestAnimationFrame(step);
    };
    tween.current = requestAnimationFrame(step);
  }, [picked, measure, centre, paint]);

  // Notes land on the board as they scroll into view.
  useEffect(() => {
    if (!arrive || calm()) return;
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, k) => {
        io.unobserve(e.target);
        e.target.animate(
          [
            { transform: "translateY(-34px) scale(1.16)", opacity: 0 },
            { transform: "translateY(2px) scale(.985)", opacity: 1, offset: 0.7 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 420, delay: Math.min(k, 10) * 55, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" },
        );
      });
    });
    root.current!.querySelectorAll(".note").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [arrive]);

  /* Reading a note up close */
  const dialog = useRef<HTMLDialogElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLElement | null>(null);
  const closing = useRef(false);
  const flipped = useRef(false);
  const [reading, setReading] = useState<Reading | null>(null);

  const show = useCallback((n: HTMLElement) => {
    note.current = n;
    setReading({
      text: n.querySelector("[data-text]")?.textContent ?? "",
      meta: n.dataset.meta ?? "",
      url: n.querySelector<HTMLAnchorElement>("a[href]")?.href ?? "",
      many: group(n).length > 1,
    });
  }, []);

  // Where the big note must sit to cover the small one on the board.
  function onBoard(n: HTMLElement) {
    const a = n.getBoundingClientRect();
    const b = big.current!.getBoundingClientRect();
    const x = a.left + a.width / 2 - b.left - b.width / 2;
    const y = a.top - b.top;
    const s = a.width / b.width;
    const r = parseFloat(getComputedStyle(n).rotate) || 0;
    return (dy = 0, ds = 1, dr = 0) => `translate(${x}px,${y + dy}px) scale(${s * ds}) rotate(${r + dr}deg)`;
  }

  const open = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    const n = e.currentTarget.closest<HTMLElement>("[data-group]");
    if (n && !dialog.current!.open) show(n);
  }, [show]);

  // Runs once the text is in the big note, so it is measured at its real size.
  useLayoutEffect(() => {
    const n = note.current;
    if (!reading || !n || dialog.current!.open) return;
    dialog.current!.showModal();
    big.current!.scrollTop = 0;
    const at = onBoard(n);
    n.classList.add("off");
    if (calm()) return;
    big.current!.animate(
      [
        { transform: at(), easing: "cubic-bezier(.3,0,.6,1)" },
        { transform: at(26, 1.05, 7), offset: 0.28, easing: "cubic-bezier(.2,.8,.25,1)" },
        { transform: "translate(0,-10px) scale(1.03) rotate(-1.5deg)", offset: 0.8, easing: "ease-in-out" },
        { transform: "none" },
      ],
      { duration: 620 },
    );
    n.querySelector(".pin")?.animate(
      [{ transform: "none" }, { transform: "translate(3px,-13px) rotate(24deg) scale(1.25)", offset: 0.35 }, { transform: "none" }],
      { duration: 520, easing: "ease-out" },
    );
  }, [reading]);

  function close() {
    const n = note.current;
    if (!n || closing.current) return;
    if (flipped.current) n.scrollIntoView({ block: "nearest" });
    if (calm()) return dialog.current!.close();
    closing.current = true;
    const at = onBoard(n);
    const back = big.current!.animate([{ transform: "none" }, { transform: at(10, 1, 4), offset: 0.85 }, { transform: at() }], {
      duration: 340,
      easing: "cubic-bezier(.4,0,.3,1)",
      fill: "forwards",
    });
    back.onfinish = () => {
      dialog.current?.close();
      back.cancel();
      n.querySelector(".pin")?.animate(
        [{ transform: "translateY(-16px) scale(1.4)" }, { transform: "scale(.9)", offset: 0.7 }, { transform: "none" }],
        { duration: 240 },
      );
    };
  }

  // Also runs if the browser closes the dialog itself, so a note can never stay missing from the board.
  function closed() {
    const n = note.current;
    closing.current = flipped.current = false;
    note.current = null;
    setReading(null);
    n?.classList.remove("off");
    n?.querySelector<HTMLElement>(".read")?.focus({ preventScroll: true });
  }

  function flip(by: 1 | -1) {
    const n = note.current;
    if (!n || closing.current) return;
    const all = group(n);
    const next = all[(all.indexOf(n) + by + all.length) % all.length];
    n.classList.remove("off");
    next.classList.add("off");
    flipped.current = true;
    show(next);
    big.current!.scrollTop = 0;
    if (!calm())
      big.current!.animate([{ transform: `translateX(${by * 70}px) rotate(${by * 5}deg)`, opacity: 0.2 }, { transform: "none", opacity: 1 }], {
        duration: 260,
        easing: "cubic-bezier(.2,.9,.3,1.2)",
      });
  }

  return (
    <OpenNote value={open}>
      <main ref={root} className="board">
        <svg className="strings" aria-hidden="true">
          <path ref={shadow} pathLength="1" stroke="#071813" strokeOpacity=".5" strokeWidth="4" />
          <path ref={red} pathLength="1" stroke="#F4634C" strokeWidth="3" />
          <path ref={blue} pathLength="1" stroke="#A9D9F5" strokeWidth="3" />
        </svg>
        <div className="inner">{children}</div>
      </main>
      <dialog
        ref={dialog}
        className="reader"
        aria-label="Note, up close"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClose={closed}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div ref={big} className="paper lg">
          <i className="hole" aria-hidden="true" />
          <p className="hand" aria-live="polite">{reading?.text}</p>
          {reading?.meta ? <p>{reading.meta}</p> : null}
          <div className="row">
            <button type="button" className="btn cta small" onClick={close}>Pin it back</button>
            {reading?.many ? (
              <>
                <button type="button" className="btn ink small" onClick={() => flip(-1)}>Previous</button>
                <button type="button" className="btn ink small" onClick={() => flip(1)}>Next</button>
              </>
            ) : null}
            {reading?.url ? <a className="link" href={reading.url} target="_blank" rel="noreferrer">See it on GitHub</a> : null}
          </div>
        </div>
      </dialog>
    </OpenNote>
  );
}

export function Pin({ from, node, blue = false }: { from?: string; node?: string; blue?: boolean }) {
  return <i className={blue ? "pin blue" : "pin"} data-from={from} data-node={node} aria-hidden="true" />;
}

type NoteProps = { tilt: number; from?: string; node?: string; blue?: boolean; size?: "md" | "lg"; className?: string; children: ReactNode };

export function Note({ tilt, from, node, blue, size, className = "", children }: NoteProps) {
  return (
    <div className={`note ${className}`} data-node={node} style={{ rotate: `${tilt}deg` } as CSSProperties}>
      <Pin from={from} blue={blue} />
      <div className={size ? `paper ${size}` : "paper"}>{children}</div>
    </div>
  );
}

/** A note that comes off its pin when selected. Notes with the same `group` can be flipped through. */
export function ReadableNote({ group, meta, text, heading = false, children, ...note }: NoteProps & { group: string; meta: string; text: string; heading?: boolean }) {
  const open = useContext(OpenNote);
  const button = (
    <button type="button" className="read hand" aria-haspopup="dialog" onClick={open}>
      <span data-text>{text}</span>
    </button>
  );
  return (
    <div className={`note pick ${note.className ?? ""}`} data-node={note.node} data-group={group} data-meta={meta} style={{ rotate: `${note.tilt}deg` } as CSSProperties}>
      <Pin from={note.from} blue={note.blue} />
      <div className={note.size ? `paper ${note.size}` : "paper"}>
        {heading ? <h3>{button}</h3> : button}
        {children}
      </div>
    </div>
  );
}
