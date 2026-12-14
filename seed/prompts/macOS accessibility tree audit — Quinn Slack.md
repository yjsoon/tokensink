---
source: https://x.com/sqs/status/2132586576387649994
author: Quinn Slack (@sqs)
date: 2026-12-15
tags: [prompt, amp, computer-use, accessibility, macos]
---

# macOS accessibility tree audit

Quinn Slack noticed OpenAI Skydive was better at using Slack than at using Amp, so he's optimising Amp for it. Amp tests the changes by running the ChatGPT app with Skydive against a local Amp macOS build.

## Prompt

```
Inspect our app's actual macOS Accessibility tree (not just Chromium or the DOM) and fix gaps for computer-use agents: ensure buttons and links expose working AXPress actions, eliminate unnamed AXUnknown elements and unlabeled text inputs, give repeated controls contextual names (such as "Archive <item>"), and expose accurate selected, expanded, and busy states.
```
