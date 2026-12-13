---
source: https://x.com/owengretzinger/status/2116291924219060319
author: Owen Gretzinger (@owengretzinger), Boardy
date: 2026-10-31
tags: [ci, coding-agents, prompt]
---
# How I made our CI 20x faster (steal this)

Use: hand this note to a coding agent and ask it to audit and speed up a repo's CI the same way.

## Summary
Boardy got PR CI down from about 40 minutes to 2. Agent-written PRs push, wait for CI, then push again, so CI becomes the bottleneck.

1. **Leave GitHub's default runners.** Use Blacksmith or similar (`runs-on: blacksmith-4vcpu-ubuntu-2204`), and move every job, including the tiny ones. Waiting for a machine went from up to 11 min to 8 s, and total CI from 40 min to about 10.
2. **Use Oxlint instead of ESLint.** Lint went from 2 min to 5 s. Turn on strict rules, since agents don't mind them.
3. **Use the fastest typechecker.** Cold typecheck was 70 s with tsc, 13 s with TypeScript 7, and under 5 s with `bun check`. Locally, tsrs takes 0.6 s.
4. **Shard tests onto bigger machines.** They split tests into six shards on 8-vCPU machines, each with its own database. More cores helped more than more shards.
5. **Set Vitest `isolate: false`** so test files share a worker. Each shard went from 100 s to 35 s. Add a hook that resets state after each file.
6. **Fix setup.** One job went from 168 s to 74 s:
   - Have an agent audit the last 150 runs, splitting each into waiting, setup and running time.
   - Seed the dependency cache from main (PR caches are branch-scoped, so half the runs were missing it).
   - Cache node_modules (13 s restore instead of a 33 s install).
   - Use a blobless clone (`filter: blob:none`), not a shallow one: checkout went from 36 s to 12 s.
   - Match parallelism to the machine's cores.
7. **Run lint, typecheck, build and tests in parallel**, and move extra work off the slowest job.
8. **Only test what a PR touches** with `nx affected`, and run the full suite nightly. Test the skip logic itself so a skipped test can't report green.
9. **Pre-push hook** for format, lint and typecheck on changed files (under 9 s). Put it in a hook rather than AGENTS.md, because agents skip steps.

Cost: the CI bill rose from $230 to $4,300 a month, which they call worth it. Next bottleneck: humans clicking merge.

| Change | Before | After |
|---|---|---|
| Non-GitHub runners | up to 11 min waiting | 8 s |
| Oxlint | 2 min | 5 s |
| tsc → TS7 → bun check | 70 s | <5 s |
| Shared test workers | 100 s/shard | 35 s |
| Cache seeded from main | 50% misses | 1% |
