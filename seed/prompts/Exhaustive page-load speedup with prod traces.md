---
source: https://x.com/sqs/status/2128971579753476468
author: Quinn Slack (@sqs)
date: 2026-12-05
tags: [performance, coding-agents, prompt]
---
# Exhaustive page-load speedup with prod traces

Use: hand to a coding agent on a web app with tracing and a read-only prod DB role.

```
exhaustively try to speed up page loads, see traces to see what's slow, check your changed queries against the prod DB with limited readonly access
```

My note: only give the agent a genuinely read-only prod role, never the app's own credentials.
