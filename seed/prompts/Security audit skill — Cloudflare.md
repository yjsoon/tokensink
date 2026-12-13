---
source:
  - https://x.com/CloudflareDev/status/2118013149538390253
  - https://github.com/cloudflare/security-audit-skill
author: Cloudflare Developers (@CloudflareDev)
date: 2026-11-05
saved: 2026-11-06
tags: [coding-agents, skill, security, audit]
---
# Security audit skill — Cloudflare

An open-source coding-agent skill that runs a multi-agent security audit on one repo. It seeded Cloudflare's vulnerability discovery harness ([blog post](https://blog.cloudflare.com/build-your-own-vulnerability-harness)). Token-heavy: isolated hunters, a fresh verifier per candidate, then independent re-verification.

## Six phases
1. Reconnaissance: map architecture, trust boundaries and inputs into `architecture.md` and `coverage-ledger.json`.
2. Coverage-led hunting: isolated hunters per ledger unit, plus coverage critics to find gaps.
3. Candidate validation: a fresh verifier tries to disprove each candidate.
4. Structured output: `confirmed`, `needs_validation` and `rejected` records in `findings.json`, checked against `report-schema.json`.
5. Independent record verification by fresh agents.
6. Reporting: `REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md`.

Re-runs on the same repo are additive and target gaps from the previous ledger.

## Install

```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```

Add `--global` for a user-level install.

## Prompt to run it

```
Review only: do NOT commit, push, merge, or deploy. Use the security-audit skill to run a full six-phase security audit of this repository, and report what's confirmed, rejected, and still needs validation.
```
