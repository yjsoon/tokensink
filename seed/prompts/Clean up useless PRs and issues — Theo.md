---
source: https://x.com/theo/status/2136193765660610755
author: Theo - t3.gg (@theo)
date: 2026-12-25
posted: 2026-12-24T20:14:16Z
tags: [ai-prompt, github, triage, cleanup]
---

# Clean up useless PRs and issues — Theo

Context: prompt 8 of 10 in Theo's thread https://x.com/theo/status/2136193752117252340 . In a thread under his post about Claude's holiday reset and 2x limits: "Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :)" His lead-in on this post: "Clean up useless PRs and issues:"

```
This repo has too many PRs and open issues right now. Help me close as many as possible without losing anything important. Code is cheap nowadays thanks to agents, operate accordingly.

Review every issue and PR currently open in this repo. Every single one. Use workflows, with about 30 agents at a time so you don't take down this machine. Be conscious of ram and cpu usage.

Make sure each reviewer reads the whole pr/issue, checks it against the current code, recent commits and past closed items. Close it if it's fixed, a duplicate, stale, out of scope or too small to matter. Lean toward closing. We can always reopen.

Anything that was touched by a maintainer in the last 7 days should be left alone.

Before you close anything, show me the totals, 20 examples including the ones you're least sure about, and 3 sample comments.

Once I approve, recheck each one for new activity right before closing it. Leave a short reason, and say it was an automated pass and we'll reopen it if we got it wrong. Try to be efficient with GitHub rate limits (look at T3 Code's repo if you want help being more efficient with them). Finish with the open items I should look at first.
```
