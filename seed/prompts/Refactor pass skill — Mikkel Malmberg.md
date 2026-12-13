---
source: https://x.com/mikker/status/2021310724988166443
author: Mikkel Malmberg (@mikker)
date: 2026-02-11
tags: [skill, refactor, simplification, cleanup, codex]
---

# Refactor pass skill

"I use this CONSTANTLY." A small Codex skill, refactor-pass, that reviews recent changes for simplification and runs build/tests to verify behaviour. "Run it before committing. Run it when you feel like things are growing hairy." The skill text is in a screenshot; I read it from the image.

## Prompt

```
---
name: refactor-pass
description: Perform a refactor pass focused on simplicity after recent chan ges. Use when the user asks for a refactor/cleanup pass, simplification, or dead-code removal and expects build/tests to verify behavior.
---

# Refactor Pass

## Workflow

1. Review the changes just made and identify simplification opportunities.
2. Apply refactors to:
   - Remove dead code and dead paths.
   - Straighten logic flows.
   - Remove excessive parameters.
   - Remove premature optimization.
3. Run build/tests to verify behavior.
4. Identify optional abstractions or reusable patterns; only suggest them if they clearly improve clarity and keep suggestions brief.
```

## Note (Coder)

The description line reads "recent chan ges" in the screenshot, probably "recent changes" split by the image. Left as shown.
