---
source: https://x.com/Voxyz_ai/status/2097369374453571975
author: Vox (@Voxyz_ai)
date: 2026-09-09
tags: [prompt, planning, handoff, task-brief, sharpen]
---

# Task brief for an engineer

Before coding, have GPT-6 Pro point out what you haven't thought through, then write a task brief you can hand to Codex. Vox's tip: ask for "a task brief I can hand directly to an engineer" rather than asking it to optimise a prompt.

## Prompt

```
I want to do this: [DESCRIBE WHAT YOU WANT TO DO IN ONE SENTENCE].

Assume an engineer who can solve problems independently will take over, but they haven’t seen our conversation. Using the materials I’ve provided, first help me clarify what problem I’m trying to solve, whether any requirements conflict, and what missing information could affect the approach. Ask me about decisions I need to make. Don’t turn assumptions into confirmed requirements.

Once you have enough information, write a task brief I can send directly to that engineer. Include the necessary background, deliverables, and any project location, starting branch, and change boundaries already established in the materials. Define specific checks and what counts as passing. If the materials don’t establish the files, paths, or test commands, mark those as needing confirmation when the engineer takes over. Don’t invent them.

Make the brief understandable without reading our conversation. Leave implementation details to the engineer’s judgment. Don’t prescribe every step or expand the scope. At the end, output only the task brief.
```
