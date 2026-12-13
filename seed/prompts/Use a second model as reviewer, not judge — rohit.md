---
source: https://x.com/rohit3a/status/2128959495103758612
author: rohit (@rohit3a)
date: 2026-12-05
tags: [code-review, multi-model, prompt]
---
# Use a second model as reviewer, not judge

Use: when an orchestrating model (e.g. Opus 5.5) calls GPT-6.2 Sol as a code reviewer. Sol finds issues; the orchestrator decides what matters.

```
Use 6.2 Sol for code review, but don't take it at its word. It doesn't understand what's important or a priority. It is a miner that can't tell a rock from a diamond.

Use your own judgement on its findings, just use it to hunt. Consider it's assessment of those findings as dogshit
```

Context from the post: rohit says this helped Opus 5.5 and Gemini 4 Neon think for themselves instead of deferring to Sol. The quoted post warns that Neon turned a 400-line hotkey change into 5,000 lines to appease Sol, ignoring "don't let reviews cause scope creep".
