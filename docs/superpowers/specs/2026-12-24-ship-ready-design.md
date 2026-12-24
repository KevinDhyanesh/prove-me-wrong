# Ship-ready design

**Why:** a public link that can be sent to PMs, where the result is correct and nothing breaks in front of them. Approved by the owner on 2026-12-24 as four batches, done one at a time.

1. **Results you can trust** (below).
2. **Easier screen:** boxes that are hard to mix up, jump to the result, no sideways scrolling on phones, full comment on tap, copy the result, see past decisions.
3. **Safe to be public:** live AI open to everyone, privacy note, visitor-friendly errors, automatic tests, a Gemini key in its own Google project.
4. **Go live:** run the three built-in sets with real Gemini, merge, publish, check the public site.

**Not goals:** accounts, integrations, confidence scores, or anything else the brief leaves out.

## Approaches: who can run live AI on the public site

| Option | Trade-off |
|---|---|
| **Invite link (first choice, dropped the same day)** | Invited people can run it; everyone else sees saved samples. Strangers can't use up the daily quota |
| **Everyone (chosen by the owner)** | Easiest to try. Strangers could drain the daily quota, but the owner expects little traffic and uses a key only for this app |
| Saved samples only | No quota risk, but nobody can try their own idea |

## Batch 1 design

- **One comment per line.** If the pasted text has a blank line, blank lines separate comments, as now. If it has none, each line is a comment. The count under the box says which rule applied.
- **Comments not quoted.** Pasted runs list every comment that no shown quote came from. Built-in sets show only the count, since most of up to 172 records are never quoted.
- **Result tied to its input.** The result keeps a copy of the comments it was run on and names its idea and source, so later edits to the boxes can't change it.
- **Broken requests** get a 400 and a plain message, never a blank 500.
- **Quote-check sentence** reads correctly when a claim was removed but no quote failed.

Builder's calls: order of objections and the AI prompt are unchanged, so the Day 5 results still describe this app.

## Batch 2 design

- **Idea first, feedback second.** The owner pasted their idea into the feedback box because that box came first. Each box has its own heading. If the pasted feedback is a single comment, a note asks whether it is the idea; it doesn't block the run.
- **Jump to the result.** The page moves to a "Result" heading and focuses it, so screen readers announce it too.
- **No sideways scrolling.** Long links inside quotes wrap.
- **Full comment on tap.** When a quote is only part of a pasted comment, its label opens the whole comment. Before, this needed a mouse.
- **Copy result.** Plain text with claims, quotes and sources. A saved sample keeps its "not a live run" label in the copy.
- **Past decisions.** Listed at the bottom of the page, newest first, each removable. They stay in the browser only.

Approach for past decisions: browser storage as today, instead of accounts or a database, which the brief leaves out.

## Batch 3 design

- **Live AI open to everyone.** No invite link and no per-visitor limit. When the quota runs out, the message says so and points to the saved samples.
- **Privacy note** by the run button: what goes to Google, and what to leave out.
- **Server log.** A failed AI call logs only the error type, status and provider message. Before, the logged error could include the whole prompt with the pasted comments.
- **Two sets of error messages.** On Vercel, visitors get messages without setup steps or key names. On a laptop, the owner still sees what to fix.
- **Browser security headers,** including a content security policy.
- **Automatic checks on GitHub:** lint, tests and build on every pull request and on main.
