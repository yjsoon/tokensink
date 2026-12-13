---
source: https://x.com/jakubkrehel/status/2131775832758583661
author: Jakub Krehel (@jakubkrehel)
date: 2026-12-12
tags: [prompt, audit, simplification, frontend, react, css, performance, cleanup]
---

# Frontend codebase simplification audit

"A prompt I like to run every once in a while to keep my codebases clean."

## Prompt

```
Do a comprehensive audit of this project and look for things we could simplify, improve or make more efficient.

- What are we unnecessarily hand-rolling that could be handled by native browser APIs, modern CSS or dependencies we already use?

- What are we solving with JavaScript that could be solved entirely with CSS?

- Where do we have unnecessary state, effects, refs or memoization?

- Where can we avoid expensive computations, unnecessary re-renders or layout thrashing?

- Which components, abstractions and utilities are more complex than they need to be?

- Where are we fighting the framework instead of using its built-in features?

- Where could we improve perceived performance through immediate feedback, optimistic updates or preventing layout shifts?

- What code could we delete entirely without changing the user experience?

Prioritize simplicity, readability, maintainability and performance. Avoid premature optimization and unnecessary abstractions. Prefer explicit, readable code over clever solutions.

Provide concrete examples from the codebase and prioritize findings by impact.

Before suggesting how to improve something, question whether we even need it in the first place.
```

## Note (Coder)

Web and React-flavoured (CSS, re-renders, effects). This is an audit-only prompt, so it suits a cheap Cursor sweep: report first, then fix the top items. Pairs with Mitchell Hashimoto's simplification prompt, which works per diff rather than per repo.
