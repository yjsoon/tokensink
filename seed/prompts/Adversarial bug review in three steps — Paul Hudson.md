---
source: https://x.com/twostraws/status/2108180654982586413
author: Paul Hudson (@twostraws)
date: 2026-10-08
tags: [prompt, bugs, review, subagents, tests, codex]
---

# Adversarial bug review in three steps

Three prompts to run in order on Astra 6 Ultra in Codex: find bugs with subagents, walk through each with repro steps, then fix the ones you verify behind a failing test. He reports 43 issues found, 2 of which he disagreed with.

## Prompt

```
1. "Examine this project thoroughly, looking for bugs. Treat it as an adversarial review using as many subagents as you want. When an issue comes back, double-check it's correct, and add checked issues to a list."

2. "When all agents have finished, walk me through each issue one at a time, giving me reproduction steps so I can verify."

3. "For all bugs I report as verified, write a failing test proving the bug exists, fix the issue, check your work carefully, then run the test again to verify it's resolved."
```
