# Ship-ready design

**Why:** a public link that can be sent to PMs, where the result is correct and nothing breaks in front of them. Approved by the owner on 2026-12-24 as four batches, done one at a time.

1. **Results you can trust** (below).
2. **Easier screen:** boxes that are hard to mix up, jump to the result, no sideways scrolling on phones, full comment on tap, copy the result, see past decisions.
3. **Safe to be public:** invite link for live AI, privacy note, visitor-friendly errors, automatic tests, a Gemini key in its own Google project.
4. **Go live:** run the three built-in sets with real Gemini, merge, publish, check the public site.

**Not goals:** accounts, integrations, confidence scores, or anything else the brief leaves out.

## Approaches: who can run live AI on the public site

| Option | Trade-off |
|---|---|
| **Invite link (chosen by the owner)** | Invited people can run it; everyone else sees saved samples. Strangers can't use up the daily quota |
| Everyone, limited per visitor | Easiest to try, but strangers could drain the quota before a pitch |
| Saved samples only | No quota risk, but nobody can try their own idea |

## Batch 1 design

- **One comment per line.** If the pasted text has a blank line, blank lines separate comments, as now. If it has none, each line is a comment. The count under the box says which rule applied.
- **Comments not quoted.** Pasted runs list every comment that no shown quote came from. Built-in sets show only the count, since most of up to 172 records are never quoted.
- **Result tied to its input.** The result keeps a copy of the comments it was run on and names its idea and source, so later edits to the boxes can't change it.
- **Broken requests** get a 400 and a plain message, never a blank 500.
- **Quote-check sentence** reads correctly when a claim was removed but no quote failed.

Builder's calls: order of objections and the AI prompt are unchanged, so the Day 5 results still describe this app.
