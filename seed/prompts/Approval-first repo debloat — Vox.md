---
source: https://x.com/Voxyz_ai/status/2131796228723589265
author: Vox (@Voxyz_ai)
date: 2026-12-13
tags: [prompt, simplification, audit, codex, testing]
---

# Approval-first repo debloat

## Prompt

```
1. Read the repo, git log, docs and any transcripts I attach, never summaries. Flag gaps. State my goal in 3 sentences. Rank 5 architecture assumptions to question.
2. Find 5 bloat sources: two code paths for one job; flags nobody changes; layers for a future that never came; state saved in 2+ places; caches, retries, queues for problems we never had.
3. Check ~/.codex/config.toml, .codex/config.toml and agent instructions for possible leftovers: service_tier = "fast" (2x burn on Plus and Pro), ultrafast, pinned gpt-6.2, rules forcing full doc rereads per edit.
4. Send a read only report first: goal, assumptions, stale configs, and a cut plan with current file and line counts and estimated cuts. Mark every claim PROVEN or GUESSED, list what went unchecked, then wait for approval.
5. Once approved, branch off. Add minimal end to end tests for current behavior first, then cut duplicate code and extra conditionals hard without scattering complexity across 10 new files.
6. Test cold like a first time user, compare before and after, report every failure.
```
