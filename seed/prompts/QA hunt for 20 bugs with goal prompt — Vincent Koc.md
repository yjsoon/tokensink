---
source: https://x.com/vincent_koc/status/2050983370902184019
author: Vincent Koc (@vincent_koc)
date: 2026-05-04
tags: [prompt, qa, bugs, goal, testing]
---

# QA hunt for 20 bugs with /goal

From his thread on using /goal on OpenClaw: "the QA prompt that's been printing for me". A /goal run that hunts real bugs through realistic user paths and stops at 20 issues, logging repros without fixing yet. Written for OpenClaw, so swap in your own project's paths.

## Prompt

```
/goal act as a QA engineer hunting real bugs in OpenClaw.

break the system through realistic huamn paths:

install, upgrade, plugin load, gateway routing, onboarding, touch every surface, use testboxes to validate. stop once you've found 20 discrete new issues. for each issue produce repro, proposed fixes, push fixes to a branch as you go and log results to ~/.run do not fix anything yet. hunt first.
```
