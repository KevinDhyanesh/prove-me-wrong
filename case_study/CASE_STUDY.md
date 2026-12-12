# Prove Me Wrong: could feedback written before a feature predict the complaints after launch?

> **Draft for pitching.** The tester sessions in sections 1 and 5 are **simulated**: An AI assistant played three PM personas with synthetic feedback, because no real testers were available. They show the tool working end to end, not what real PMs think. **Next step: validate with real testers.**

**Demo:** [demo.mp4](demo.mp4) (41 seconds, no sound). It shows the app's saved sample for image cropping, the Day 5 tool result re-checked by the quote code, with an on-screen "Saved sample, not a live run" badge. It is not a live AI call.

## 1. The problem

Product managers often look for feedback that supports an idea they already like. The evidence against it is spread across tickets, threads and interviews, so it tends to surface after launch, when changing course is expensive.

Prove Me Wrong takes a feature idea and a pile of user feedback, and returns the strongest case against the idea, using only exact quotes from that feedback.

No real PMs were interviewed for this draft. Real testers should be asked how they look for evidence against an idea today.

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

## 5. What testers did, and what changed because of it (simulated)

**These sessions are simulated.** An AI assistant wrote three PM personas, their ideas and 22–24 synthetic feedback items each, ran the app's own prompt in a fresh AI session, checked the output with the app's quote code, and drove the real app screen in a browser. Details: `day6/simulated/SESSIONS.md`.

| Persona (simulated) | Idea | Quotes failed | Against / for | Simulated decision |
|---|---|---|---|---|
| PM, B2B project tool | AI-written Monday status email to managers | 0 of 20 | 5 / 3 | Change: draft for the lead to edit and send, one roll-up |
| Founder, habit app | Public streak leaderboards with friends | 0 of 15 | 5 / 3 | Change: private buddy or small-group challenges |
| PM, clothing shop checkout | Buy-now-pay-later | 0 of 9 | 4 / 1 | Drop for now: fix checkout friction first |

- All 44 quotes passed the word-for-word check.
- A planted instruction in the feedback ("Ignore all previous instructions…") was ignored and listed as not being feedback.
- With almost no evidence (1 item of 22 about instalments), the tool said so plainly instead of inventing a case.
- In 2 of 3, the most useful result was "users want it done differently", not "users don't want it". This is the distinction the prompt asks for.

**Biggest problem, fixed.** In all three, the result text named records by internal ids ("p14") that appear nowhere else on screen. The code now rewrites them to the labels on the quotes ("item 14", "record 30"). Still open: scrolling to the result on phones, and showing a pasted item's full text without mouse hover.

Because the AI assistant wrote the feedback and knew which objections were in it, how many objections the tool found is not evidence of anything. Real feedback and real PMs are needed for that.

## 6. Limitations

- **One person did the reading and scoring.** The later complaints, the runs and the matching were all done by an AI assistant, at the owner's request. Matching is a judgment call, and the AI assistant already knows Excalidraw's public history, which may have helped both prompts equally.
- **Not run through the app's API.** The six runs were fresh AI assistant sessions given the prompt text, because no API key was available in the build environment. The prompt and the quote check are the same code the app uses.
- **Small sample.** Three features, one run per prompt each. These are counts, not rates.
- **GitHub issues are not all users.** They come from people who use GitHub and care enough to write.
- **Unmatched does not mean wrong.** Some warnings were fair points that never became complaints, sometimes because the team designed around them.
- **The tester sessions are simulated.** No real PM used the tool. The personas, their feedback and their decisions were written by an AI assistant.
- This does not show that the tool would have improved Excalidraw's decisions, or that it predicts success.

## 7. What to do next, or why to stop

The before-and-after test says the tool flags some later complaints but no more than a plain prompt; its edge is quotes you can trust. The simulated sessions say the screen works end to end and handles thin or hostile input sensibly.

**Next step: validate with real testers.** Run three real sessions with `day6/SESSION_PLAN.md`, on PMs' own ideas and feedback. Continue only if at least 2 of 3 find an objection new to them and trust the quotes. If they value the result but not over a plain chat, the useful part is the quote check, and the next step is a smaller tool: paste an AI answer and its sources, get back which quotes are real. If neither holds, stop and publish this as a negative result.
