# Day 1: candidate feature check

Source: GitHub search API (`search/issues`, `is:issue`, so pull requests are excluded), repo excalidraw/excalidraw, run 2026-12-08.
Raw responses: `raw/`. Search terms per feature: `candidates.json`. Hand-picked relevant issues: `relevance.json`. Script: `../../scripts/day1_check.py`.

Decision date = main PR opened. Launch date = main PR merged (excalidraw.com deploys from master; verify on Day 2).
"Before" = issue created before decision date. "After" = issue created after launch date.
Comment counts are upper bounds: the cloud session cannot reach the per-comment endpoint, so comment dates, authors and relevance are not yet checked. Comments on "after" issues are certainly after launch; comments on "before" issues may be later.
Distinct authors counts issue authors only (bots excluded); commenters will add more.

| Feature | Main PR | Decision | Launch | Before: issues + comments | After: issues + comments | Distinct issue authors |
|---|---|---|---|---|---|---|
| elbow_arrows | #8299 | 2024-07-30 | 2024-08-01 | 3 + 11 | 22 + 68 | 17 |
| frames | #6123 | 2023-01-16 | 2023-06-14 | 4 + 52 | 37 + 75 | 33 |
| image_cropping | #8613 | 2024-10-08 | 2024-10-21 | 5 + 37 | 9 + 13 | 12 |
| text_wrapping | #7999 | 2024-05-09 | 2024-05-15 | 4 + 11 | 3 + 5 | 7 |
| lasso_selection | #9169 | 2025-02-21 | 2025-04-07 | 2 + 9 | 11 + 16 | 13 |
| font_picker | #8012 | 2024-05-12 | 2024-07-25 | 21 + 160 | 10 + 19 | 31 |
| eraser | #4887 | 2022-03-07 | 2022-03-11 | 4 + 46 | 21 + 78 | 25 |
| canvas_search | #8438 | 2024-08-28 | 2024-09-09 | 7 + 51 | 11 + 45 | 18 |
| mermaid_import | #6920 | 2023-08-21 | 2023-11-03 | 4 + 12 | 11 + 19 | 15 |

## Verdicts (rule: >=20 before, >=10 after, >=10 people)

- Font picker: qualifies clearly (21 relevant issues before on their own).
- Canvas search: qualifies (7 issues + 51 comments before, 11 + 45 after, 18 issue authors).
- Image cropping: qualifies (before rests on #4236's 34 comments; after 9 issues + 13 comments; 12 issue authors).
- Eraser: likely qualifies (before rests on comments in #2052 and #3682).
- Frames: borderline. Lots after, but only 2 issues ask for frames directly before; the rest is Presentation Mode (#253) and canvas size (#4093).
- Elbow arrows: fails before (3 issues + 11 comments).
- Lasso selection: fails before (2 + 9).
- Text wrapping: fails before (4 + 11) and after (3 + 5).
- Mermaid import: fails before (4 + 12).
