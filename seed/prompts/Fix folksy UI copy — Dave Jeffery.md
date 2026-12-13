---
source: https://x.com/davej/status/2130268202047259113
author: Dave Jeffery (@davej)
date: 2026-12-08
tags: [prompt, copywriting, ui, ux-writing, gemini-neon]
---

# Fix folksy UI copy

Run on an app's codebase to clean up Claude's folksy UI copywriting. Author recommends Gemini 4 Neon: "Neon is good at getting the vibe of a product and using appropriate copy."

![[attachments/davej-ui-copy.jpg]]

## Prompt

```
Go through all the text and improve the copywriting. Remove waffle, be direct and concise. Focus on natural flow of language.
```

## Note (Coder)

For British-English repos (HowMuch, PEAR), add "Use British spelling" so it doesn't Americanise the copy. Review the diff for changed meaning in error messages and legal text.
