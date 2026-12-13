---
source: https://x.com/emanueledpt/status/2111457244311347691
author: Emanuele Di Pietro (@emanueledpt)
date: 2026-10-17
tags: [prompt, cleanup, dead-code, tests, audit]
---

# Deep test audit for dead code and bloated tests

"Paste this into Codex with GPT-6.1 Sol Ultra if you want to delete all the dead code and bloated tests in your repo."

## Prompt

```
Run a deep test audit to find unused legacy code, using subagents where helpful.
Prove code and tests are obsolete before removing them; fix genuine bugs instead of hiding failures.
Preserve meaningful coverage, run relevant checks, and report changes and remaining blockers.
```
