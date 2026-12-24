---
source: https://x.com/theo/status/2136193767246094538
author: Theo - t3.gg (@theo)
date: 2026-12-25
posted: 2026-12-24T20:14:17Z
tags: [ai-prompt, testing, ci, cleanup]
---

# Purge useless unit tests — Theo

Context: prompt 9 of 10 in Theo's thread https://x.com/theo/status/2136193752117252340 . In a thread under his post about Claude's holiday reset and 2x limits: "Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :)" His lead-in on this post: "Kill useless unit tests:"

```
The tests in this repo are slow, flaky and full of junk. I want a purge. I bet half of them could go and nobody would notice.

Get a baseline first: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch the flakes.

After that, I want you to hunt through all the CI failures we've had in real PRs and my own agent use locally over the last 30 days. Find tests that actually caught mistakes or prevented regressions. Flag those as "good tests"

Then use a workflow with a swarm of small, cheap agents to mark remaining tests as keep, trim or delete. Delete tests that can't fail, repeat what the types already prove, test the framework instead of our code or check that a removed feature is still gone (yes those really exist).

Don't come back until you have one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.
```
