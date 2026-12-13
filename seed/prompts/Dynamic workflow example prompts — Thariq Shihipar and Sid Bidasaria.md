---
source: https://claude.dev/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code/
author: Thariq Shihipar and Sid Bidasaria (Anthropic)
date: 2026-06-02
tags: [prompt, claude-code, workflows, subagents, flaky-tests, claude-md]
---

# Dynamic workflow example prompts

From Anthropic's post on dynamic workflows in Claude Code, where Claude writes and orchestrates its own multi-agent harness. The post lists eight example prompts; these are the four about code. Saved in Reader as a highlight of the post.

## Prompt

```
"This test fails maybe 1 in 50 runs. Set up a workflow to reproduce it. Form competing theories about the race, and don't stop until one theory survives the evidence."

"Using a workflow, go through my last 50 sessions and mine them for corrections I keep making and turn the recurring ones into CLAUDE.md rules"

"Use a workflow to rename our User model to Account everywhere."

"Go through my blog post draft and verify every technical claim against the codebase using a workflow, I don't want to ship anything wrong.
```
