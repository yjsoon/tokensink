---
source: https://x.com/kingbootoshi/status/2129532783521616088
author: BOOTOSHI (@kingbootoshi)
date: 2026-12-06
tags: [prompt, golden-paths, formal-verification, tla, ci, adr, agents-md, poteto]
---

# Lock golden user paths with specs, tests and CI

Author credits @poteto and @alexlavaee. Recommends Gemini 4 Neon to run it.

## Prompt

Goal: Lock this codebase's golden user paths so any future change is proven not to break them.

Success means:
- Every golden path is listed in one registry with its owner files
- Each path has a formal spec, tests that tie the spec to the real code, and one end-to-end test
- A short set of core ADRs states the laws
- Lint and CI enforce those laws, and no agent can skip them
- AGENTS.md is one lean file that points at all of it

Stop when: a change that breaks a golden path fails CI by itself, and a change that touches none of them stays fast.

1. Audit. Read the code and list the golden user paths: the flows that must always work (signup, onboarding, the core loop, billing, each core module). For each, name the entry point, the state it changes, the files that own it, and the tests it has today. One agent per path. Report the gaps before building.

2. One core truth. Find every duplicate path, helper or source of truth on a golden path and move callers onto one owner. Delete what it replaces.

3. Formal verification. Write a spec for each path's state machine (TLA+ and TLC, or the best fit for this stack). Add a broken config per spec that must fail, to prove the check catches bugs. Add a drift lock: a file maps each spec to the code it models, and CI blocks a change to that code with no spec update. Where the path writes to a database, record real writes in tests and check them against the spec.

4. Tests. Give each path one end-to-end test on a seeded database. Map changed files to paths so a change runs only the tests for the paths it touches, plus one full run for changes to the core. Add fuzz tests at every input boundary (prompt, query and logic injection) and prove valid input still passes.

5. ADRs. Write the base laws: one canonical path, one owner per concept, golden paths change only with their proofs passing, the linter is unbypassable.

6. Enforce in code. Turn each ADR into a lint rule (oxlint, ast-grep, or this stack's tools) and a CI check. Make the guards unskippable: CI fails on disable comments, skipped tests, edited guard configs and bypass flags, and the guard files are protected paths too. Every failure message names the fix.

7. AGENTS . md - Rewrite it as one lean file: what done looks like, the golden path registry, the commands to run, where the ADRs live. Write it as the path to follow. Move every rule a machine can check out of prose and into code.

## Note (Coder)

This is a big multi-agent job. Run it on one repo at a time, and do step 1 (the audit) alone first. It overlaps with the pstack skills create-verification-skill, create-formal-verification-skill, statechart and no-prose.
