---
saved: 2026-10-20
tags: [prompt, claude-code, refactor]
---
# Two-stage cleanup and refactor pass

```
Do a cleanup and refactoring pass on this repository in two stages. Behaviour must not change for users at any point.

Stage 1, tidy-up: remove dead code (unused functions, props, exports, dependencies, CSS and scripts), consolidate repeated code into shared helpers, and delete debug logging, commented-out blocks and stale comments.

Stage 2, structure: merge near-duplicate features or components, share code that is copied across platforms or packages, split oversized files and components, settle on one naming convention, and tighten loose types.

Before each stage, list the candidates ranked by payoff, then work down the list. Use one PR per stage with a commit per area, so each part can be reviewed on its own. Run all existing unit and end-to-end tests, and build and test on every platform the project ships to. Note any failures that also happen on the main branch. Leave out deliberate trade-offs and release config, and list anything larger you skipped so it can be done later.
```
