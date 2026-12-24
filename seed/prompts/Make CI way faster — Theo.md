---
source: https://x.com/theo/status/2136193768747589704
author: Theo - t3.gg (@theo)
date: 2026-12-25
posted: 2026-12-24T20:14:17Z
tags: [ai-prompt, ci, performance, cost]
---

# Make CI way faster — Theo

Context: prompt 10 of 10 in Theo's thread https://x.com/theo/status/2136193752117252340 . In a thread under his post about Claude's holiday reset and 2x limits: "Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :)" His lead-in on this post: "Make your CI way faster (and cheaper):"

```
I am tired of our CI being so slow. I know we can make it at least 2x faster. Aim for 4x.

Find places to break things up and parallelize. Use the T3 Code repo on Github for inspiration, they've managed to get releases across half a dozen platforms built in under 10 minutes.

If we're still on stock Github Actions or something similarly slow, evaluate faster platforms like Blacksmith and Depot to help speed things up even further.

Open PRs for the wins you find. Label each one "CI Win" at the top of the description, and clearly state the following near the top:

1. The immediate improvement, i.e. "2m31s -> 1m54s (x% reduction)
2. Estimated time and cost savings over 30 days in the codebase (30 days: 852 hours -> 205 hours (~$85 in savings)
3. Risk associated with merging (high, medium or low)

Rank all the PRs you open in your response to me, sorted by size of win and risk (high win low risk at top). If you find enough wins, ask me for permission and I'll let you start to auto merge the low risk ones
```
