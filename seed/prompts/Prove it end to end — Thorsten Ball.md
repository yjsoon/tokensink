---
source: https://x.com/thorstenball/status/2132445317467406703
author: Thorsten Ball (@thorstenball)
date: 2026-12-14
tags: [prompt, testing, verification, tooling]
---

# Prove it end to end

Thorsten Ball's lead-in: "If your agent can't verify its changes end to end yet, this is how I'd start". He suggests running it with Opus 5.5, Neon or 6.3 Astra in a headless cloud machine.

## Prompt

```
Hey, verify this change end to end, like a senior engineer would before opening a PR. Collect irrefutable proof that it works.

Build all the tooling necessary including changes to the dev environment. Add maintenance shafts to the codebase if necessary. Add tools to start all the services correctly. Use a headless browser if necessary.

You need to be able to verify changes like a user would. 

I want proof it works end to end. Once you have the tooling, document it briefly in an AGENTS file and commit it.
```
