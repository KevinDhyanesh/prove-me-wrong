"""Build data/feedback/records.jsonl from saved raw data (no network).
Issue bodies come from the saved search responses (data/day1/raw), comments from data/feedback/raw_comments.
Period is set by each record's own created_at. Bots and pull requests are dropped."""
import json, glob
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
cand = json.loads((ROOT / "data/day1/candidates.json").read_text())["features"]
rel = json.loads((ROOT / "data/day1/relevance.json").read_text())
issues = {}
for f in glob.glob(str(ROOT / "data/day1/raw/*.json")):
    for i in json.load(open(f))["response"]["items"]:
        issues[i["number"]] = i

def bot(login, utype):
    return utype == "Bot" or (login or "").endswith("[bot]")

def period(ts, f):
    t = datetime.fromisoformat(ts.replace("Z", "+00:00"))
    dec = datetime.fromisoformat(f["decision_date"]).replace(tzinfo=timezone.utc)
    launch_end = datetime.fromisoformat(f["launch_date"]).replace(tzinfo=timezone.utc) + timedelta(days=1)
    return "before" if t < dec else ("after" if t >= launch_end else "between")

records, missing = [], []
for feat in rel["_chosen"]:
    f = cand[feat]
    for n in sorted(set(rel[feat]["before"] + rel[feat]["after"])):
        i = issues[n]
        if "pull_request" in i: continue
        rows = [("issue", i["id"], i["user"]["login"], i["user"]["type"], i["author_association"], i["created_at"], i["updated_at"], i["body"], i["html_url"])]
        cf = ROOT / f"data/feedback/raw_comments/{n}.json"
        if i["comments"]:
            if not cf.exists(): missing.append(n); continue
            for c in json.load(open(cf))["comments"]:
                rows.append(("comment", c["id"], c["login"], c["utype"], c["author_association"], c["created_at"], c["updated_at"], c["body"], c["html_url"]))
        for typ, cid, login, utype, role, ca, ua, body, url in rows:
            if bot(login, utype) or not (body or "").strip(): continue
            records.append({"id": f"{typ}-{cid}", "feature": feat, "type": typ, "issue_number": n, "author": login,
                            "author_role": role, "created_at": ca, "updated_at": ua, "text": body, "url": url,
                            "period": period(ca, f)})

out = ROOT / "data/feedback"; out.mkdir(exist_ok=True)
with open(out / "records.jsonl", "w") as fh:
    for r in records: fh.write(json.dumps(r, ensure_ascii=False) + "\n")
summary = {"missing_comment_files": missing}
for feat in rel["_chosen"]:
    rs = [r for r in records if r["feature"] == feat]
    users = lambda p: [r for r in rs if r["period"] == p and r["author_role"] not in ("MEMBER", "OWNER")]
    summary[feat] = {p: {"records": sum(r["period"] == p for r in rs),
                         "records_excl_maintainers": len(users(p)),
                         "people": len({r["author"] for r in rs if r["period"] == p})} for p in ("before", "between", "after")}
    summary[feat]["people_before_and_after"] = len({r["author"] for r in rs if r["period"] != "between"})
(out / "summary.json").write_text(json.dumps(summary, indent=1))
print(json.dumps(summary, indent=1))
