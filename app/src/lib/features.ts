import "server-only";
import fontPicker from "@/data/font_picker.json";
import canvasSearch from "@/data/canvas_search.json";
import imageCropping from "@/data/image_cropping.json";
import type { SourceRecord } from "./verify";

type FeatureFile = {
  meta: { key: string; label: string; main_pr: number; decision_date: string; launch_date: string; records: number; people: number };
  records: { id: string; text: string; url: string; author: string }[];
};

const FILES: Record<string, FeatureFile> = {
  font_picker: fontPicker as FeatureFile,
  canvas_search: canvasSearch as FeatureFile,
  image_cropping: imageCropping as FeatureFile,
};

// Short comments picked by hand (record numbers) to show while a live run reads all of them.
const PEEK: Record<string, number[]> = {
  font_picker: [103, 47, 117, 68, 120, 40, 89, 65],
  canvas_search: [32, 7, 15, 5, 36, 33, 40, 23],
  image_cropping: [29, 32, 34, 33, 6],
};

export function listFeatures() {
  return Object.entries(FILES).map(([key, f]) => ({
    ...f.meta,
    peek: PEEK[key].map((n) => ({ id: `r${n}`, text: f.records[n - 1].text })), // no authors
  }));
}

// Short ids (r1, r2, ...) for the AI; authors stay on the server.
export function featureRecords(key: string): SourceRecord[] | null {
  if (!Object.hasOwn(FILES, key)) return null; // plain lookup would accept "constructor"
  const f = FILES[key];
  return f.records.map((r, i) => ({ id: `r${i + 1}`, text: r.text, url: r.url, author: r.author }));
}
