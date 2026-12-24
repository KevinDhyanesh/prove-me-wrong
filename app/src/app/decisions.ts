import { useMemo, useSyncExternalStore } from "react";
import { parseDecisions, type SavedDecision } from "@/lib/share";

// Decisions stay in this browser. Reads and writes can throw when the browser blocks storage.
const KEY = "pmw-decisions";
const CHANGED = "pmw-decisions-changed";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // another tab
  window.addEventListener(CHANGED, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

function write(list: SavedDecision[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGED));
  return true;
}

export const addDecision = (d: SavedDecision) => write([d, ...parseDecisions(read())]);
export const removeDecision = (at: string) => write(parseDecisions(read()).filter((d) => d.at !== at));

export function useDecisions(): SavedDecision[] {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => parseDecisions(raw), [raw]);
}
