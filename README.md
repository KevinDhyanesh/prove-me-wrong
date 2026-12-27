<h1><img src="docs/images/logo-wide.svg" alt="Prove Me Wrong" width="100%"></h1>

**Enter a feature idea. Get the strongest case against building it, using only real user quotes.**

### [Try it live](https://prove-me-wrong-one.vercel.app)

[![An idea and user comments go on the board, the case against appears, a quote comes off its pin to be read, and the idea is stamped Change](docs/images/demo.webp)](https://github.com/KevinDhyanesh/prove-me-wrong/blob/main/docs/demo.mp4)

**[Watch the demo video](https://github.com/KevinDhyanesh/prove-me-wrong/blob/main/docs/demo.mp4)** (49 seconds, captions, no sound)

*This is a simulated run. The idea and comments are made up, and the result is a saved reply from the live AI, replayed with the one-minute wait cut to a few seconds.*

Product managers often look for feedback that supports an idea they already like. The evidence against it is spread across tickets and threads, so it tends to surface after launch. This tool puts it on the board first.

## How it works

### 1. Pin up your idea and what your users say

It works for any app or product. Paste reviews, support messages or survey answers, one comment per line.

![The main screen: a note explaining how it works, with string to the idea and the users' comments](docs/images/ask.webp)

### 2. The AI reads every comment

A live run can take up to two minutes. Meanwhile you can read some of the comments it is going through.

![The waiting screen: a magnifying glass moves over comments pinned under the idea](docs/images/waiting.webp)

### 3. Get the case against, with the case for beside it

String links each claim to the quotes behind it and shows how many people raised it. If the feedback holds no evidence against the idea, the board says so.

![The result: claims against on the left, claims for on the right](docs/images/result.webp)

### 4. Take a quote off its pin and check it

Every quote is checked word for word against its source **by code, not by the AI**. A quote that fails is removed, and so is a claim left with none. Each quote says which pasted comment it came from.

![A quote held up close, with the number of the comment it came from](docs/images/reading.webp)

### 5. Close the case

Stamp it Build, Change or Drop, and give a reason. It all works on a phone too.

![Three phone screens: the idea, a claim against, and a decision stamped Change](docs/images/phone.webp)

## Does it predict real complaints?

It was tested on three features Excalidraw had already shipped. The tool saw only feedback written **before** each feature was built, and its warnings were compared with 14 complaints made **after** launch.

| | Prove Me Wrong | Plain AI prompt |
|---|---|---|
| Later complaints it warned about | 4 of 14 | 4 of 14 |
| Partly warned about | 5 | 6 |
| Quotes that failed the word-for-word check | 0 of 61 | 1 of 103 |

So it did not beat a plain prompt at predicting. What it adds is quotes you can trust. An AI assistant did the reading and matching, and the tester sessions were **simulated**, so the next step is real testers. The [case study](case_study/CASE_STUDY.md) has the full method, misses and limits.

## Run it yourself

You need Node.js 22 or newer.

```
git clone https://github.com/KevinDhyanesh/prove-me-wrong.git
cd prove-me-wrong
npm run setup
npm run dev
```

You need a Google Gemini API key: [app/README.md](app/README.md) shows where to put it.

Built with Next.js, React, TypeScript, the AI SDK and Google Gemini.

## More about the project

- [Case study](case_study/CASE_STUDY.md)
- [Brief, plan and decision log](PROJECT_BRIEF.md)
- [Demo video](https://github.com/KevinDhyanesh/prove-me-wrong/blob/main/docs/demo.mp4)

<details>
<summary>What was done, step by step</summary>
<br>

| Step | Result | Where |
|---|---|---|
| Day 1: choose features | Font picker, canvas search, image cropping (9 screened) | [data/day1/DAY1_REPORT.md](data/day1/DAY1_REPORT.md) |
| Day 2: complaints after launch | 14 complaints, written by an AI assistant before any test run | [day2/complaints.md](day2/complaints.md) |
| Day 3–4: app | Idea, waiting and result screens, AI step, code-level quote check | [app/](app/) |
| Day 5: before-and-after test | Tool and plain prompt each warned about 4 of 14 later complaints; tool had 0 failed quotes | [day5/RESULTS.md](day5/RESULTS.md) |
| Day 6: tester sessions | **Simulated** by an AI assistant (three PM personas, synthetic feedback). Not real user testing | [day6/simulated/SESSIONS.md](day6/simulated/SESSIONS.md) |
| Day 7: case study and demo | Done | [case_study/](case_study/) |

Next step: validate with real testers using [day6/SESSION_PLAN.md](day6/SESSION_PLAN.md).

</details>

<details>
<summary>What is in each folder</summary>
<br>

| Path | What |
|---|---|
| `data/day1/candidates.json` | Main PR, decision date, launch date and search terms per feature |
| `data/day1/relevance.json` | Issues judged relevant to each feature |
| `data/day1/raw/` | Raw GitHub search responses |
| `data/feedback/raw_comments/` | Raw issue comments |
| `data/feedback/records.jsonl` | One record per issue body or comment (built by `scripts/build_records.py`) |
| `app/` | The Next.js app |
| `docs/images/`, `docs/demo.mp4` | Pictures and demo video for this page |
| `scripts/` | Screening, collection and record-building scripts |
| `day5/`, `day6/` | Test prompts, raw AI outputs and checked outputs |
| `case_study/` | Case study, demo script and the first demo video, which shows the old look |

</details>
