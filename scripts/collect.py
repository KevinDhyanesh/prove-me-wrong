"""Collect feedback records (issue bodies + comments) for the chosen features.

Run from the project root:  python3 scripts/collect.py
Uses a GitHub token from $GITHUB_TOKEN or `gh auth token` if available (5000 req/h);
otherwise runs unauthenticated (60 req/h) and waits out the limit.
Writes raw API responses to data/feedback/raw/ and one record per line to data/feedback/records.jsonl.
"""
import json, os, subprocess, sys, time, urllib.request, urllib.error
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "https://api.github.com/repos/excalidraw/excalidraw"
cand = json.loads((ROOT / "data/day1/candidates.json").read_text())["features"]
rel = json.loads((ROOT / "data/day1/relevance.json").read_text())
OUT = ROOT / "data/feedback"; RAW = OUT / "raw"; RAW.mkdir(parents=True, exist_ok=True)

token = os.environ.get("GITHUB_TOKEN")
if not token:
    try:
        token = subprocess.run(["gh", "auth", "token"], capture_output=True, text=True, timeout=10).stdout.strip() or None
    except Exception:
        token = None
print("auth:", "token" if token else "none (60 requests/hour, this will be slow)")

def get(url):
    while True:
        req = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json", "User-Agent": "prove-me-wrong-research",
                                                   **({"Authorization": f"Bearer {token}"} if token else {})})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code in (403, 429) and e.headers.get("X-RateLimit-Remaining") == "0":
                wait = max(5, int(e.headers.get("X-RateLimit-Reset", time.time() + 60)) - int(time.time()) + 5)
                print(f"rate limited, waiting {wait}s"); time.sleep(wait); continue
            raise

def is_bot(u):
    return u is None or u.get("type") == "Bot" or u.get("login", "").endswith("[bot]")

def period(ts, f):
    t = datetime.fromisoformat(ts.replace("Z", "+00:00"))
    dec = datetime.fromisoformat(f["decision_date"]).replace(tzinfo=timezone.utc)
    launch_end = datetime.fromisoformat(f["launch_date"]).replace(tzinfo=timezone.utc) + timedelta(days=1)
    return "before" if t < dec else ("after" if t >= launch_end else "between")

records = []
for feat in rel["_chosen"]:
    f = cand[feat]
    issues = sorted(set(rel[feat]["before"] + rel[feat]["after"]))
    for n in issues:
        issue = get(f"{API}/issues/{n}")
        comments, page = [], 1
        while True:
            batch = get(f"{API}/issues/{n}/comments?per_page=100&page={page}")
            comments += batch
            if len(batch) < 100: break
            page += 1
        (RAW / f"{feat}_{n}.json").write_text(json.dumps({"issue": issue, "comments": comments}, indent=1))
        if "pull_request" in issue: continue
        items = [("issue", issue)] + [("comment", c) for c in comments]
        for typ, it in items:
            if is_bot(it.get("user")) or not (it.get("body") or "").strip(): continue
            records.append({
                "id": f"{feat}:{typ}:{it['id']}", "feature": feat, "type": typ, "issue_number": n,
                "author": it["user"]["login"], "author_role": it.get("author_association"),
                "created_at": it["created_at"], "updated_at": it["updated_at"],
                "text": it["body"], "url": it["html_url"], "period": period(it["created_at"], f),
            })
        print(f"{feat} #{n}: {len(comments)} comments")

with open(OUT / "records.jsonl", "w") as fh:
    for r in records: fh.write(json.dumps(r, ensure_ascii=False) + "\n")

summary = {}
for feat in rel["_chosen"]:
    rs = [r for r in records if r["feature"] == feat]
    summary[feat] = {p: {"records": sum(r["period"] == p for r in rs),
                         "authors": len({r["author"] for r in rs if r["period"] == p})} for p in ("before", "between", "after")}
    summary[feat]["distinct_authors_all"] = len({r["author"] for r in rs})
(OUT / "summary.json").write_text(json.dumps(summary, indent=1))
print(json.dumps(summary, indent=1))
