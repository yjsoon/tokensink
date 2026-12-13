---
source: https://x.com/argofowl/status/2109588745729278253
author: 🥔🥔🥔 (@argofowl)
date: 2026-10-12
tags: [prompt, bugs, subagents, parallel]
---

# Three sub-agents hunt and fix bugs until none are left

A reply in a thread about code review never running out of bugs: keep parallel bug-hunting sub-agents going until all of them come back empty.

## Prompt

```
I want you to spawn three Opus 5.5 sub-agents on high reasoning and let them all search for bugs. If one of them finds a bug, it should fix that bug and then search for more bugs until all of them find zero bugs.
```
