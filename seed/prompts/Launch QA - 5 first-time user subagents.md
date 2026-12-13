---
source: https://x.com/roundtablespace/status/2111717667228770611
saved: 2026-10-20
tags: [prompt, claude-code, qa]
---
# Launch QA - 5 first-time user subagents

From [@roundtablespace on X](https://x.com/roundtablespace/status/2111717667228770611): "Before you launch anything, have Opus send 5 subagents in as your first users." The post is truncated after persona 1, so this is my fuller version (first used on HowMuch, 20 Oct 2026).

Paste into Claude Code:

```
Review only: do NOT edit app code, commit, push, merge, or deploy.

Act as my launch QA lead. Spin up 5 subagents, each a different first-time user of <APP> (live at <URL>, plus this repo):
1. The impatient one: skims, clicks the first button, quits at the first error.
2. The confused newcomer: new to this kind of app, gets lost in the jargon.
3. The power user: edge cases, huge inputs, imports/exports, many items, odd locales.
4. The skeptic: privacy and data concerns, reads every permission and claim.
5. The accessibility user: screen reader, large text, contrast, one-handed use.
Each goes through onboarding and the core flows using the live site and the code, then reports friction, bugs, and drop-off points with file or screen references.

Then merge everything into one prioritised report (P0/P1/P2), deduped, saved as QA-first-users.md (uncommitted). End with the top 5 fixes.
```

Tip: rebase onto latest main first (`git fetch origin && git rebase origin/main`), ideally in a fresh worktree.
