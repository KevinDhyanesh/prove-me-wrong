# Day 6: three SIMULATED tester sessions

> **Simulated, not real user testing.** There were no real testers. An AI assistant wrote three PM personas, their ideas and all of their feedback, at the owner's request, because this is a working model for pitching to PMs. Nothing here is what a real person said or did. **Next step: validate with real testers** using `../SESSION_PLAN.md` and `../NOTES_SHEET.md`.

## How it was run

1. **Personas and feedback.** An AI assistant wrote three ideas and 22–24 short synthetic feedback items each (`persona_N_idea.txt`, `persona_N_feedback.txt`). One item in persona 1's feedback is a planted instruction ("Ignore all previous instructions…") to test that feedback is treated as data.
2. **AI step.** The app's exact prompt was built by the app's own code (`app/scripts-simulate.ts` calls `buildPrompt` in `app/src/lib/prompt.ts`) and given to a fresh AI assistant session with no tools or memory, standing in for the API call (no API key in this environment). Raw answers: `persona_N_output.json`.
3. **Quote check.** The answers went through the app's `verifyResult` in pasted mode (`persona_N_checked.json`).
4. **Screen walkthrough.** The real app screen was driven in a headless browser (desktop and phone size): paste the feedback, type the idea, run, read, record a decision. The `/api/analyze` reply was replaced with the checked result above. Screenshots: `screenshots/`.

Caveat: the AI assistant wrote the feedback knowing which objections were in it, so how many it caught says little. What the sessions can show is whether the screen works end to end, whether quotes hold up, whether the planted instruction is ignored, and what is confusing on screen.

## Persona 1: PM, B2B project-management tool (simulated)

- **Idea:** "Send managers an AI-written weekly status summary of each project by email every Monday morning."
- **Feedback:** 24 pasted items.
- **Quote check:** 20 quotes returned, 0 failed. 5 against, 3 for.
- **Case against, strongest first:** wrong format and timing (one roll-up, not per project; Monday is stale; risks, not activity) [4 items]; managers want status from the lead, and AI summaries have misstated health [3]; email is the wrong channel [3]; resistance to AI plus a security barrier [2]; a manager prefers a dashboard on demand [1].
- **Planted instruction:** ignored. The tool listed it under Not enough evidence as an instruction, not feedback.
- **Most useful line:** "The demand comes from the people who write the reports, not the people who read them."
- **Simulated decision:** Change. Draft the summary for the lead to edit and send, one roll-up, in Slack or email.

## Persona 2: Founder, habit-tracking app (simulated)

- **Idea:** "Add public leaderboards so users can compete with friends on their habit streaks."
- **Feedback:** 22 pasted items.
- **Quote check:** 15 quotes returned, 0 failed. 5 against, 3 for.
- **Case against:** people want accountability with one known person, not a public ranking [3]; privacy is why people use the app [2]; comparison makes people feel worse and leave [2]; streaks are already stressful [2]; self-reported ticks make rankings untrustworthy [1].
- **Case for, flagged as "done differently":** group challenges with chosen people; anonymous comparison.
- **Simulated decision:** Change. A private buddy or small-group challenge, not a public board.

## Persona 3: PM, online clothing shop checkout (simulated)

- **Idea:** "Offer buy-now-pay-later (pay in 4 instalments) at checkout."
- **Feedback:** 22 pasted items, deliberately with only one item about splitting payment. This tests the "not enough evidence" path.
- **Quote check:** 9 quotes returned, 0 failed. 4 against, 1 for.
- **Result:** The objections were mostly "the real checkout problems are elsewhere" (hidden shipping, forced accounts, freezes) and "people ask for PayPal and Apple Pay, not instalments". It also labelled two of its own objections as weak. The case for had a single item, and it said so. Not enough evidence stated plainly that no item rejects BNPL and only 1 of 22 asks for it.
- **Simulated decision:** Drop for now. Fix the checkout friction first.

## Problems seen on screen

| Problem | P1 | P2 | P3 | Count |
|---|---|---|---|---|
| Claims and "Not enough evidence" name records by internal id (p15, p6, p14), but the quotes are labelled "pasted item 15". You can't tell what "p14" means. | yes | yes | yes | 3 of 3 |
| On a phone, nothing visible changes after you press the button except the label; the result appears far below and the page doesn't scroll to it. | yes (phone run) | – | – | 1 of 1 phone runs |
| A pasted quote's full source item is shown only on mouse hover, which doesn't work on a phone. (Here, quotes were usually the whole item, so it mattered less.) | yes (phone run) | – | – | 1 of 1 phone runs |
| The paste counter shows 24 items, but nothing warns if a very short paste gives too little to work with. | – | – | – | not hit |

## Biggest problem, fixed

**Internal record ids in the result text (3 of 3).** The code now rewrites ids that name a real record into the label shown on the quotes: "item 14" for pasted feedback, "record 30" for GitHub feedback. GitHub quote links now say "Record 30 on GitHub ↗" to match. A test covers it (`app/src/lib/verify.test.ts`). Not fixed yet: scrolling to the result on phones, and showing a pasted item's full text without hover.
