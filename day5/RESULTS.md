# Day 5: before-and-after test (Batch 2)

Question: using only feedback written before each decision date, did the tool warn about the complaints that came after launch? And did it do better than a plain prompt?

## How it was run

- Six runs: tool prompt and plain prompt for each of the three features (`prompts/`). Each run was a fresh AI assistant session with no tools, given only the prompt text.
- The tool prompt is the app's own prompt (`app/src/lib/analyze.ts`). The plain prompt just asks for the case against and for, with quotes.
- Both outputs went through the app's code-level quote check (`app/scripts-score.ts`, which calls `verifyResult` in `app/src/lib/verify.ts`). Every quote must appear word for word in the record it cites, or it is removed. The plain outputs were held to the same limits as the tool (5 against, 3 for).
- Each "against" warning was matched by hand to the post-launch complaints in `day2/complaints.md`, which were written and committed before any run. Matched = the same problem. Partly = it points at the problem but not the part users complained about. Not matched = no later complaint.
- The "for" claims were not scored.

## Quote check

| Run | Quotes returned | Failed check | Against returned → kept | For returned → kept |
|---|---|---|---|---|
| Font picker, tool | 25 | 0 | 5 → 5 | 3 → 3 |
| Font picker, plain | 47 | 0 | 8 → 5 | 7 → 3 |
| Canvas search, tool | 23 | 0 | 5 → 5 | 3 → 3 |
| Canvas search, plain | 31 | 0 | 6 → 5 | 6 → 3 |
| Image cropping, tool | 13 | 0 | 4 → 4 | 3 → 3 |
| Image cropping, plain | 25 | 1 | 5 → 5 | 5 → 3 |

The tool runs had no failed quotes. One plain-prompt quote failed and was removed. The plain prompt returned more claims than asked, and the code cut them.

## Later complaints: were they warned about?

| Complaint (after launch) | Tool | Plain |
|---|---|---|
| F1 Font list too small and closed, users want custom fonts | Partly (maintainers want few options) | Partly (maintainers said no to custom fonts) |
| F2 Non-Latin scripts still badly served | Matched (fallback fonts; CJK file size) | Matched (script coverage; CJK size) |
| F3 Hand-drawn default stays hard to read | Partly (fix the default instead) | Partly (improve Virgil instead) |
| F4 Fonts blocked by ad blockers | Not matched | Not matched |
| F5 Want per-word bold/underline | Not matched | Not matched |
| S1 Ctrl/Cmd+F takes over the browser's find | Partly (warned it would be a hidden Ctrl/Cmd+F shortcut, not about the clash) | Partly (same) |
| S2 Search covers too little (fuzzy, handwriting, many scenes) | Matched | Matched |
| S3 Results list reorders and overflows | Partly (highlighting and jumping is the hard part) | Partly (same) |
| S4 People don't find search | Matched (hidden shortcut, mobile) | Matched (hidden shortcut, mobile) |
| C1 People don't find cropping | Matched (modifier-key trigger undiscoverable) | Matched (discoverable trigger is a real UX problem) |
| C2 Crop modifier keys clash with resize | Partly | Partly (could clash with resize) |
| C3 Properties panel resizes image in crop mode | Not matched | Not matched |
| C4 Cropped images export wrongly | Not matched | Partly (clip-mask rendering adds renderer complexity) |
| C5 Want to crop a region of the canvas | Not matched | Not matched |

| | Tool | Plain |
|---|---|---|
| Complaints matched (of 14) | 4 | 4 |
| Partly matched | 5 | 6 |
| Not warned about | 5 | 4 |

## Warnings that matched no later complaint

Tool, 5 of 14 warnings:
- Font: the requester had no use cases; relabel the fonts instead.
- Search: workarounds exist. A maintainer called it out of scope.
- Crop: some complaints are about compression, not cropping. Cropping must not change the original image data. Users may want to crop before import.

Plain, 6 of 15 warnings:
- Font: early proposers had no use cases.
- Search: workarounds exist. Maintainers questioned its value.
- Crop: workarounds exist. Compression is the bigger problem. Most demand is bare +1s.

Not matched does not mean wrong. Several are fair points that simply did not turn into complaints (for example, the non-destructive crop design was followed and caused no complaint).

## Day 2 by-hand test (image cropping)

The image cropping tool run above used the same before-decision records as `day2/prompt_image_cropping.txt`, in a fresh session, so it stands in for the Day 2 by-hand test.
Did it say anything not in `day2/complaints.md`? Yes. It raised compression as a separate pain, the need to keep the original image data, and crop-before-import. It also warned, before launch, that a hidden trigger would be hard to find, which is the C1 complaint.
Verdict for the Day 2 stop point: useful, not obvious, so the approach stands.

## What this shows

- With only before-decision feedback, both prompts warned about 4 of the 14 later complaints and partly about 5 or 6 more.
- The tool did not beat the plain prompt on matching. Its difference is discipline: zero failed quotes and no extra claims. The plain prompt needed the code check to cut it down.
- Both missed the same complaints: technical details (ad blockers, crop panel, exports) and new asks (per-word styling, canvas-region crop). Pre-launch feedback rarely contains these.
- This does not show the tool would have improved Excalidraw's decisions.

## Limitations

- An AI assistant wrote the complaints, ran the sessions and did the matching. The matching is a judgment call, and the AI assistant already knows Excalidraw's public history, which may have helped both prompts equally.
- The runs were fresh AI assistant sessions given the prompt text, not calls through the app's API (no API key in this environment). The prompt and the quote check are the same code the app uses.
- One run per prompt per feature. Three features. These are counts from a small sample, not rates.
