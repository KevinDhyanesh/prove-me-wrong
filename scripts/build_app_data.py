"""Build the app's feedback files from data/feedback/records.jsonl.

Only records written BEFORE the decision date are used (the before-and-after test).
Comments edited after the decision date are left out so later information cannot leak in
(issue bodies are kept: an issue's updated_at changes on any activity, so it cannot show edits).
Output: app/src/data/<feature>.json (server-side only; authors are used to count people, never shown)."""
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
cand = json.loads((ROOT / "data/day1/candidates.json").read_text())["features"]
rel = json.loads((ROOT / "data/day1/relevance.json").read_text())
recs = [json.loads(l) for l in (ROOT / "data/feedback/records.jsonl").read_text().splitlines() if l.strip()]
out = ROOT / "app/src/data"; out.mkdir(parents=True, exist_ok=True)
LABELS = {"font_picker": "Font picker", "canvas_search": "Canvas search", "image_cropping": "Image cropping"}
index = []
for feat in rel["_chosen"]:
    f = cand[feat]
    dec = datetime.fromisoformat(f["decision_date"]).replace(tzinfo=timezone.utc)
    keep, dropped_edit = [], 0
    for r in recs:
        if r["feature"] != feat or r["period"] != "before": continue
        if r["type"] == "comment" and datetime.fromisoformat(r["updated_at"].replace("Z", "+00:00")) >= dec:
            dropped_edit += 1; continue
        keep.append({"id": r["id"], "text": r["text"], "url": r["url"], "author": r["author"],
                     "role": r["author_role"], "created_at": r["created_at"]})
    keep.sort(key=lambda r: r["created_at"])
    meta = {"key": feat, "label": LABELS[feat], "main_pr": f["main_pr"], "decision_date": f["decision_date"],
            "launch_date": f["launch_date"], "records": len(keep), "people": len({r["author"] for r in keep}),
            "dropped_edited_after_decision": dropped_edit}
    (out / f"{feat}.json").write_text(json.dumps({"meta": meta, "records": keep}, ensure_ascii=False))
    index.append(meta)
(out / "features.json").write_text(json.dumps(index, indent=1))
print(json.dumps(index, indent=1))
