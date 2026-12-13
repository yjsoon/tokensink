---
source: https://x.com/Voxyz_ai/status/2095951726452847071
author: Vox (@Voxyz_ai)
date: 2026-09-05
tags: [prompt, agents-md, code-review, guardrails, codex]
---

# Mine review comments into AGENTS.md rules

"As soon as you get Astra, run this in Codex." It finds the issues a reviewer keeps flagging and, after your approval, turns the ones you pick into global Codex rules.

## Prompt

```
Use gh to scan the 50 most recent PRs in each GitHub repo under [CODE DIRECTORY]. Find the issues [REVIEWER GITHUB USERNAME] keeps flagging. Rank them by frequency and link the relevant PRs. Wait for my approval, then add only the rules I choose to ~/.codex/AGENTS.md.
```
