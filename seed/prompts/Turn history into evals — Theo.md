---
source: https://x.com/theo/status/2136193760891724100
author: Theo - t3.gg (@theo)
date: 2026-12-25
posted: 2026-12-24T20:14:15Z
tags: [ai-prompt, evals, history, agents, tooling]
---

# Turn history into evals — Theo

Context: prompt 5 of 10 in Theo's thread https://x.com/theo/status/2136193752117252340 . In a thread under his post about Claude's holiday reset and 2x limits: "Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :)" His lead-in on this post: "Turn your history into evals:"

```
I want you to go through my entire history across the fleet, take all the failure cases you see popping up regularly, and help me turn them into an eval we can use to improve the quality of the tooling inside of this project. Ideally, we should be able to recreate the specific failure points our agents ran into with everything from the skills to the tools to the system prompt to the Claude and agentmd all included in a simple to edit and modify test environment.

Once you have stripped these use cases out and turned them into an eval, confirm that they still fail the way they did in my real-world usage. Once you have succeeded in this, I want to make them better. We should start iterating on those system prompts, on the skills, on the tools, in order to take a bad score in our own eval up to be as high as possible.

Make sure you actually use Claude Code directly in this eval because I want to take advantage of my subsidized tokens through my subscription. It resets in 4 hours, so do as much of this as you can until then and parallelize heavily.
```
