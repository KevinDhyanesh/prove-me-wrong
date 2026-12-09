# Day 6: tester session plan

Goal from the brief: watch three PMs or founders use the tool on their own idea, then fix the biggest problem. Done when there are notes from three sessions.

## Before the sessions

- **Who:** three PMs or founders who are deciding on a real feature now. Not friends who will be polite about the tool.
- **Ask them to bring:** one feature idea they are actually weighing, and 20 or more pieces of real user feedback about that area (support tickets, interview notes, survey answers, app reviews, issue comments). Plain text, one item per paragraph. They should remove names, emails and anything confidential before the session.
- **If they have no feedback:** they can use one of the three Excalidraw features with their own idea sentence. Note that they did this, because it tests less.
- **Where the app runs:** the live site needs a card added in Vercel AI Gateway before the AI step works. Until then, run it on your laptop (`app/README.md`) and share your screen, giving the tester control. Do one full run yourself on the morning of the session to check it works.
- **Length:** 30 minutes. Video call with screen sharing. Ask if you may record; take notes either way.
- **Have open:** the app, a copy of `NOTES_SHEET.md` for this tester, and a timer.

## Script

Read the bold lines aloud. Everything else is for you.

### 1. Set up (3 min)

**"I'm testing the tool, not you. If something is confusing, that's the tool's fault and it's what I need to hear. Please think out loud as you go."**

**"Tell me about the idea you brought. Before using anything: what do you think the strongest reason against it is?"**
Write their answer down word for word. This is the baseline you compare the tool against.

### 2. First use, no help (10 min)

**"Here's the tool. Use it on your idea however you think it works. I won't explain anything yet."**

- Do not help unless they are stuck for over a minute. If you do help, write down what you said.
- Watch for: where they hesitate, what they paste, how they word the idea, how long the AI step takes, any error.

### 3. Reading the result (8 min)

Let them read in silence first. Then:

- **"Which of these objections did you already know about?"**
- **"Is any of them new to you? Which one?"**
- **"Pick one quote and open its source. Does it say what the claim says it says?"**
- **"Is anything here wrong, or unfair to the feedback?"**
- **"What does the 'Not enough evidence' part tell you?"**

### 4. Decision (4 min)

**"Use the decision box at the bottom. Build, change or drop, and one line on why."**
Then: **"Did the tool change what you'd decide, or how sure you are? Be honest; 'no' is a useful answer."**

### 5. Wrap up (5 min)

- **"What was the most confusing moment?"**
- **"If you could change one thing, what would it be?"**
- **"Would you use this again for a real decision? What would have to be true?"**
- **"Is there someone else I should show this to?"**

Thank them. Do not defend the tool or explain what it "meant to do" during the session.

## After each session (15 min, same day)

1. Finish the notes sheet while it is fresh.
2. Save their result if they agree: copy the three sections into the notes, without their feedback text or anything confidential.
3. List every problem you saw, one per line, with how many testers hit it so far.

## After all three

- Pick the **biggest problem**: the one that stopped people getting a useful result, or the one most testers hit. Fix that one only (the brief says one).
- Write it in the Log in `PROJECT_BRIEF.md`: what the problem was, how many of the three hit it, what changed.
- Keep quotes from testers for case study sections 1 and 5. Ask before using their name or company.

## What not to claim

Three sessions show what three people did. Report counts ("2 of 3 testers..."), not percentages, and don't claim the tool predicts success.
