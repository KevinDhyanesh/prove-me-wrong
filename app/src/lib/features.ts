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

export function listFeatures() {
  return Object.values(FILES).map((f) => f.meta);
}

// Short ids (r1, r2, ...) for the AI; authors stay on the server.
export function featureRecords(key: string): SourceRecord[] | null {
  if (!Object.hasOwn(FILES, key)) return null; // plain lookup would accept "constructor"
  const f = FILES[key];
  return f.records.map((r, i) => ({ id: `r${i + 1}`, text: r.text, url: r.url, author: r.author }));
}
