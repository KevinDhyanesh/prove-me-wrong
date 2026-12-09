# Prove Me Wrong: could feedback written before a feature predict the complaints after launch?

> **Draft.** Sections 1 and 5 depend on the Day 6 tester sessions, which have not happened yet. Every `[TESTER: ...]` marker must be filled from real session notes (`day6/`) or the sentence removed. Nothing in those markers is a result.

## 1. The problem

Product managers often look for feedback that supports an idea they already like. The evidence against it is spread across tickets, threads and interviews, so it tends to surface after launch, when changing course is expensive.

Prove Me Wrong takes a feature idea and a pile of user feedback, and returns the strongest case against the idea, using only exact quotes from that feedback.

[TESTER: one or two quotes from testers about how they currently look for evidence against an idea. Ask before naming them.]

## 2. Why this idea, and what was left out

The tool does one thing: make the case against, with a short case for so the result is fair, and a list of what the feedback can't tell you.

Every quote is checked by code, not by the AI: it must appear word for word in the record it cites, or it is removed. A claim left with no quotes is removed too. The number of people behind a claim is counted in code from the authors, not estimated by the AI.

Left out on purpose: accounts, integrations, live sync, dashboards, roadmaps and confidence scores. A score would suggest a precision the evidence doesn't have.

## 3. How the before-and-after test worked

**Data.** Public GitHub issues and comments from Excalidraw, an open-source whiteboard. Nine shipped features were screened. A feature qualified with at least 20 relevant records before the decision and 10 after, from at least 10 people. Three qualified clearly:

| Feature | Decision (PR opened) | Launch (PR merged) | Records before | People before | Records after |
|---|---|---|---|---|---|
| Font picker | 2024-05-12 | 2024-07-25 | 172 | 83 | 62 |
| Canvas search | 2024-08-28 | 2024-09-09 | 53 | 24 | 59 |
| Image cropping | 2024-10-08 | 2024-10-21 | 36 | 30 | 28 |

Elbow arrows, text wrapping, lasso selection and Mermaid import failed the "20 before" rule. Each record was dated by its own creation time, bots were excluded, and comments edited after the decision date were excluded so later knowledge couldn't leak in.

**Steps.**
1. The complaints after launch were read and written down first (14 across the three features), and committed before any AI output existed.
2. For each feature, the tool's prompt and a plain prompt ("give the case against and for, with quotes") were each run once on the before-decision records only.
3. All outputs went through the same quote check.
4. Each warning was matched by hand to the later complaints: matched, partly, or not.

## 4. Results, including misses

| | Tool | Plain prompt |
|---|---|---|
| Later complaints warned about (of 14) | 4 | 4 |
| Partly warned about | 5 | 6 |
| Not warned about | 5 | 4 |
| Quotes that failed the word-for-word check | 0 of 61 | 1 of 103 |
| Warnings that matched no later complaint | 5 of 14 | 6 of 15 |

**What it caught.** Before launch, both warned that people would not find canvas search behind a hidden shortcut, and that people would not find a hidden crop trigger. Both happened. Both warned that non-Latin scripts would stay a problem for fonts, and that search would cover less than people wanted. Both happened.

**What it missed.** Ad blockers breaking font loading, the properties panel resizing the image in crop mode, cropped images exporting wrongly, and requests for per-word styling and cropping a region of the canvas. These are technical details or new asks that rarely show up in feedback before something exists.

**The honest answer to the question:** sometimes. Feedback written before the decision predicted about a third of the later complaints outright, mostly the ones about discoverability and scope.

**The tool did not beat a plain prompt at predicting.** Its difference is discipline: no failed quotes and no extra claims. The plain prompt returned more claims than asked and needed the code check to trim it. Given that a plain prompt is free, the case for the tool rests on trust in the quotes, not on better foresight.

Full table: `day5/RESULTS.md`.

## 5. What testers did, and what changed because of it

[TESTER: for each of the three sessions, one line on who (role only), what idea they tested, and what feedback they used.]

[TESTER: how many of the three found at least one objection that was new to them. Use counts, e.g. "2 of 3".]

[TESTER: how many checked a quote and found it held up.]

[TESTER: how many said the tool changed their decision or how sure they were.]

[TESTER: the biggest problem seen, how many hit it, and what was changed. Link the commit.]

## 6. Limitations

- **One person did the reading and scoring.** The later complaints, the runs and the matching were all done by Claude (the AI assistant), at the owner's request. Matching is a judgment call, and Claude already knows Excalidraw's public history, which may have helped both prompts equally.
- **Not run through the app's API.** The six runs were fresh Claude sessions given the prompt text, because no API key was available in the build environment. The prompt and the quote check are the same code the app uses.
- **Small sample.** Three features, one run per prompt each. These are counts, not rates.
- **GitHub issues are not all users.** They come from people who use GitHub and care enough to write.
- **Unmatched does not mean wrong.** Some warnings were fair points that never became complaints, sometimes because the team designed around them.
- This does not show that the tool would have improved Excalidraw's decisions, or that it predicts success.

## 7. What to do next, or why to stop

[TESTER: decide after Day 6. Use the rule below.]

Suggested rule: continue only if at least 2 of 3 testers found an objection new to them and trusted the quotes. If testers valued the result but not over a plain chat, the useful part is the quote check, and the next step is a smaller tool: paste an AI answer and its sources, get back which quotes are real. If neither held, stop and publish this as a negative result.
