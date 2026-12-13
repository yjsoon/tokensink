---
source: https://antithesishq.github.io/bombadil/browser/4.4-running-with-chrome-headless-shell.html
author: Antithesis (Bombadil manual v0.8.0)
saved: 2026-11-21
tags: [tools, testing, property-based, browser, fuzzing]
---
# Bombadil browser fuzzing — Antithesis

Bombadil is Antithesis's property-based tester for web apps. You write properties in TypeScript, and it generates actions to find violations, then reproduces and shrinks them. YJ wants to try it on a web app, with Halation `apps/web` as the obvious candidate.

Faster headless variant (experimental, up to 4x the throughput):

```bash
npx @puppeteer/browsers install chrome-headless-shell@stable   # put it on PATH or set CHROME
bombadil browser test --chrome-variant headless-shell https://example.com
```

Use the same `--chrome-variant` and executable when you reproduce or shrink a violation.

Run prompt (my wording, not from the source):

```
Run this web app through Bombadil (https://antithesishq.github.io/bombadil/) against a local or dev build, never prod, using --chrome-variant headless-shell. Start with the default properties and action generators, then add properties for the app's key invariants. Shrink every violation, and report each with its trace and a repro. Open issues or one PR with fixes and regression tests. Do not merge or deploy.
```
