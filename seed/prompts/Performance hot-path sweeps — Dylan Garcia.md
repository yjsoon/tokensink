---
source:
  - https://x.com/_dylanga/status/2117099613022732412
  - https://x.com/_dylanga/status/2117400205314421058
author: Dylan Garcia (@_dylanga)
date: 2026-11-02
tags: [coding-agents, prompt, performance]
---
# Performance hot-path sweeps

Paste these one at a time into a coding agent. The diffs are easy to review.

1. Do a deep scan of all hot paths and fix any unnecessary sequential async function calls.
2. Find every place we load a whole row from the database just to read a couple of fields. Instead, select only what we need.
3. Remove all unnecessary `new URL()` parsing.
4. Compute all regexes at the module level instead of inside functions and loops.
5. Find hot-path reads of a single key from a large jsonb column and promote that key to a real column.

Dylan's note on #5: before he did this, some queries had to detoast 20 GB+ of data just to read a couple of KB. Avoid large jsonb columns if you can.
