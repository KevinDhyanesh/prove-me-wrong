"""Day 1: count candidate-feature issues before decision / after launch via GitHub search.
Saves every raw search response under data/day1/raw/. Usage: python3 day1_check.py <data/day1 dir>"""
import json, subprocess, sys, time, pathlib

base = pathlib.Path(sys.argv[1])
cfg = json.loads((base / "candidates.json").read_text())["features"]
REPO = "repo:excalidraw/excalidraw is:issue"

def search(q, tag):
    items, page = [], 1
    while True:
        out = subprocess.run(["gh", "api", "-X", "GET", "search/issues", "-f", f"q={q}",
                              "-f", "per_page=100", "-f", f"page={page}"],
                             capture_output=True, text=True)
        if out.returncode != 0:
            if "rate limit" in out.stderr.lower() or "rate limit" in out.stdout.lower():
                time.sleep(30); continue
            raise SystemExit(out.stderr + out.stdout)
        data = json.loads(out.stdout)
        (base / "raw" / f"{tag}_p{page}.json").write_text(json.dumps({"query": q, "page": page, "response": data}, indent=1))
        items += data["items"]
        time.sleep(2.5)
        if len(items) >= data["total_count"] or not data["items"] or page >= 10:
            return data["total_count"], items
        page += 1

summary = {}
for name, f in cfg.items():
    res = {}
    for period, rng in (("before", f"created:<{f['decision_date']}"),
                        ("after", f"created:>{f['launch_date']}")):
        total, items = search(f"{REPO} {rng} {f['query']}", f"{name}_{period}")
        items = [i for i in items if i["user"]["type"] != "Bot" and "pull_request" not in i]
        res[period] = {
            "issues": len(items),
            "search_total": total,
            "issue_authors": sorted({i["user"]["login"] for i in items}),
            "comments_on_issues": sum(i["comments"] for i in items),
            "sample_titles": [f"#{i['number']} {i['title']}" for i in items[:60]],
        }
    summary[name] = res
(base / "summary.json").write_text(json.dumps(summary, indent=1))
for n, r in summary.items():
    a = set(r["before"]["issue_authors"]) | set(r["after"]["issue_authors"])
    print(n, "before", r["before"]["issues"], "after", r["after"]["issues"], "authors", len(a),
          "comments(before/after issues)", r["before"]["comments_on_issues"], r["after"]["comments_on_issues"])
