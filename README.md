# Prove Me Wrong

Enter a feature idea. Get the strongest case against building it, using only real user quotes.

Case study: could feedback that existed before an Excalidraw feature was built have predicted the complaints that came after launch? See [PROJECT_BRIEF.md](PROJECT_BRIEF.md) for the full brief, plan and decision log.

## Status

- Day 1: candidate features checked ([report](data/day1/DAY1_REPORT.md)). Chosen: **font picker**, **canvas search**, **image cropping**.
- Feedback collected for the three features (`data/feedback/`).
- Version one app in `app/`: see [app/README.md](app/README.md) to run it locally.

## Layout

| Path | What |
|---|---|
| `data/day1/candidates.json` | Main PR, decision date, launch date and search terms per feature |
| `data/day1/relevance.json` | Issues judged relevant to each feature |
| `data/day1/raw/` | Raw GitHub search responses |
| `data/feedback/raw_comments/` | Raw issue comments |
| `data/feedback/records.jsonl` | One record per issue body or comment (built by `scripts/build_records.py`) |
| `scripts/` | Screening, collection and record-building scripts |

API keys never go in this repository.
