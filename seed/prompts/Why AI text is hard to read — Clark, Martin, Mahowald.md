---
source: https://arxiv.org/html/2610.29162v1
author: Thomas Hikaru Clark, Matias B. Martin, Kyle Mahowald (NYU, UT Austin)
date: 2026-10-21
saved: 2026-11-21
tags: [paper, writing, readability, agents-md, unslop]
---
# Why is AI-generated language so hard to understand? (arXiv 2610.29162)

The paper's finding: nine frontier and near-frontier models overuse constructions that psycholinguistics links to reading difficulty. They use them more than humans do, and more than round-trip paraphrases of the same content. The six features:

- low-frequency n-grams
- long syntactic dependencies
- reduced object relative clauses
- stacked noun compounds (e.g. "reader-patience budget")
- denominal verbs ("footnote it")
- inanimate subjects with animate verbs ("the sentence is eating its budget")

Their explanation is that post-training on maths, code and reasoning rewards information density, not communication. Fine-tuning a model under a length penalty pushed it in the same direction, including on constructions it wasn't trained on.

Paper's own example: "Your instinct is right; the convoluted sentence you are currently reading is quietly eating its own reader-patience budget — footnote it."

## AGENTS.md / writing rule (my wording, distilled from the paper's six features)

```
Write for a human reader, not for token count. Prefer common phrasings over rare word combinations. Keep subjects close to their verbs. Don't drop "that" from object relative clauses. Don't stack nouns into compounds; use a preposition instead. Don't turn nouns into verbs. Give animate verbs (eats, wants, knows) animate subjects. Clarity beats brevity.
```
