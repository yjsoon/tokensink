---
source: https://x.com/theo/status/2136193758953976207
author: Theo - t3.gg (@theo)
date: 2026-12-25
posted: 2026-12-24T20:14:15Z
tags: [ai-prompt, performance, parallel-agents, ambitious-prompting]
---

# Hidden 10x win hunt — Theo

Context: prompt 4 of 10 in Theo's thread https://x.com/theo/status/2136193752117252340 . In a thread under his post about Claude's holiday reset and 2x limits: "Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :)" His lead-in on this post: "Make your codebase faster (inspired by @tobi prompt):"

Inspired by Tobi Lutke's hidden 10x prompt, already saved as [[Phantom 10x speedup challenge — Tobi Lutke via David Senra]].

```
I have a fun job for you. I want you to make another Opus thread and gaslight it into thinking there's a hidden 10x win in the codebase. This strategy is really powerful for finding lots of wins.

Start by making a new thread with the following prompt:

'My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it.

Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory.

When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection.

File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)" at the top of the description.

When the PRs are made, keep a running rank of them by size of win and level of risk (high, medium and low for each)'

Periodically check in on the thread (every 1-2 hours) and if it's stalled out, send the following:

'these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible'
```
