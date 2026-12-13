---
source:
  - https://x.com/trevin/status/2118690987153186845
  - https://x.com/steveruizok/status/2116552016218710389
author: Trevin Chow (@trevin), riffing on Steve Ruiz (@steveruizok)
date: 2026-11-06
tags: [coding-agents, prompt, bugs, state-machines]
---
# Implicit state machines bug hunt

Trevin: "This is an amazing prompt that helps find a ton of bugs for me." It builds on Steve Ruiz's shorter version: "find all of the implicit state machines in my app".

```
Find the app's explicit and implicit state machines and document their states, invariants, and transition tables in one file. Identify invalid states or transitions the code can actually reach, with evidence, including through retries and concurrency. Prioritize confirmed bugs by impact, group related fixes into issues, then fix them with regression tests and keep the document updated.
```
