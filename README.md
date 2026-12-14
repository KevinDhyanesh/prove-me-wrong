# Prove Me Wrong

Enter a feature idea. Get the strongest case against building it, using only real user quotes.

Case study: could feedback that existed before an Excalidraw feature was built have predicted the complaints that came after launch? See [PROJECT_BRIEF.md](PROJECT_BRIEF.md) for the full brief, plan and decision log.

[![Demo: Prove Me Wrong on the image cropping idea](case_study/demo.gif)](https://github.com/KevinDhyanesh/prove-me-wrong/raw/main/case_study/demo.mp4)

*41-second silent demo using a **saved sample** (shown on screen as "Saved sample, not a live run"), not a live AI call. Click the preview for the [full video (MP4)](https://github.com/KevinDhyanesh/prove-me-wrong/raw/main/case_study/demo.mp4).*

## Start here

- **Case study:** [case_study/CASE_STUDY.md](case_study/CASE_STUDY.md)
- **Demo video (41 s, no sound):** [case_study/demo.mp4](case_study/demo.mp4). It shows the app's **saved sample** for image cropping, labelled on screen "Saved sample, not a live run". Script: [case_study/DEMO_SCRIPT.md](case_study/DEMO_SCRIPT.md)
- **Run the app:** [app/README.md](app/README.md). Live mode needs an Anthropic API key; **Show saved sample** needs no key.

## What was done

| Step | Result | Where |
|---|---|---|
| Day 1: choose features | Font picker, canvas search, image cropping (9 screened) | [data/day1/DAY1_REPORT.md](data/day1/DAY1_REPORT.md) |
| Day 2: complaints after launch | 14 complaints, written by an AI assistant before any test run | [day2/complaints.md](day2/complaints.md) |
| Day 3–4: app | One screen, AI step, code-level quote check | [app/](app/) |
| Day 5: before-and-after test | Tool and plain prompt each warned about 4 of 14 later complaints; tool had 0 failed quotes | [day5/RESULTS.md](day5/RESULTS.md) |
| Day 6: tester sessions | **Simulated** by an AI assistant (three PM personas, synthetic feedback). Not real user testing | [day6/simulated/SESSIONS.md](day6/simulated/SESSIONS.md) |
| Day 7: case study and demo | Done | [case_study/](case_study/) |

**Next step: validate with real testers** using [day6/SESSION_PLAN.md](day6/SESSION_PLAN.md).

## Layout

| Path | What |
|---|---|
| `data/day1/candidates.json` | Main PR, decision date, launch date and search terms per feature |
| `data/day1/relevance.json` | Issues judged relevant to each feature |
| `data/day1/raw/` | Raw GitHub search responses |
| `data/feedback/raw_comments/` | Raw issue comments |
| `data/feedback/records.jsonl` | One record per issue body or comment (built by `scripts/build_records.py`) |
| `scripts/` | Screening, collection and record-building scripts |
| `day5/`, `day6/` | Test prompts, raw AI outputs and checked outputs |
| `case_study/` | Case study, demo script and demo video |

## Scripts

Run them from the repository root with Python 3, in this order. Only the first two use the network (GitHub API); the rest rebuild files from data already saved in the repository.

| Script | What it does | Writes |
|---|---|---|
| `python3 scripts/day1_check.py data/day1` | Day 1: counts each candidate feature's issues before the decision and after launch (needs the `gh` CLI) | `data/day1/raw/` |
| `python3 scripts/collect.py` | Collects issue bodies and comments for the chosen features (uses `$GITHUB_TOKEN` or `gh auth token` if available) | `data/feedback/` |
| `python3 scripts/build_records.py` | Builds one record per issue body or comment from the saved raw data (no network) | `data/feedback/records.jsonl` |
| `python3 scripts/build_app_data.py` | Builds the app's feedback files from records written before each decision date | `app/src/data/` |
| `python3 scripts/build_day2_pack.py` | Builds the Day 2 after-launch reading pack and by-hand prompt | `day2/` |
| `python3 scripts/build_day5_prompts.py` | Builds the Day 5 tool and plain prompts per feature | `day5/` |

API keys never go in this repository.
