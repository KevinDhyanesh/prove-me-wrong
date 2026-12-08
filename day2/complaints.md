# Post-launch complaints (Day 2, step 1)

**Written by Claude (the AI assistant), not by the project owner**, on 2026-12-08 at about 16:05 UTC, at the owner's request.
Written from `after_launch/*.md` only, before any tool or plain-prompt output existed for these features. Committed before the runs (see git history).
Limitation for the case study: the same assistant later runs and scores the test, and it already knows Excalidraw's public history.

People counts are distinct non-maintainer authors I could see raising the point (rough, by reading).

## Font picker (launched 2024-07-25)

| # | Complaint | Evidence | People |
|---|---|---|---|
| F1 | The built-in list is too small and closed: users want custom, local or Google fonts (and an API to add fonts when embedding). Maintainers keep it minimal on purpose. | #8656, #8724, #9132, #9368, #10184, #10834, #11373, #8394 (asgmoj) | 9 |
| F2 | Non-Latin scripts are still badly served: Arabic/Persian, Korean, other CJK and missing Unicode characters in the handwritten font. | #8394, #9984, #6679, #11373, #11629 | 7 |
| F3 | The hand-drawn default stays the default and is hard to read (people, OCR, AI); there is no obvious way to change the default font, and you have to type text before you can change it. | #7721 (i-am-t), #10172 (2 people), #10172 (piotrk) | 3 |
| F4 | Fonts load from third-party hosts, so ad blockers break them. | #8290 | 1 |
| F5 | Users want per-word styling (bold, underline), which the font picker does not give. | #6701 | 1 |

## Canvas search (launched 2024-09-09)

| # | Complaint | Evidence | People |
|---|---|---|---|
| S1 | Ctrl/Cmd+F is taken over by canvas search, breaking the browser's own find in the help dialog and library sidebar. | #8534, #9276 | 5 |
| S2 | Search covers too little: not frame titles, not handwritten text, no fuzzy match, not across multiple scenes or files. | #9457, #12135, #9019, #9160 | 4 |
| S3 | The results list misbehaves: it reorders while you edit, and long lists overflow and don't scroll. | #9503, #11092 | 1 (+ maintainers) |
| S4 | People don't find the feature (asked how to search after it shipped). | #8950 | 1 |

## Image cropping (launched 2024-10-21)

| # | Complaint | Evidence | People |
|---|---|---|---|
| C1 | People don't find cropping: one asked for it three months after launch; others were told to double-click, press Enter, use the context menu or the command palette. | #9016, #4236, #8427, #7769 | 2 |
| C2 | Modifier keys are inconsistent: crop keeps the aspect ratio by default while shape resize doesn't, which confuses people. | #11308 | 3 |
| C3 | In crop mode, the properties panel changes the image size instead of the crop area. | #8821 | 1 |
| C4 | Cropped images export wrongly (SVG scaling, offsets, rounded corners). | #8729, #10386 | 0 (maintainers) |
| C5 | Users want to crop/export a selected region of the canvas, not only images. | #11256 | 2 |
