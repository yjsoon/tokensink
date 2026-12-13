---
source: https://x.com/sqs/status/2131491792998871186
author: Quinn Slack (@sqs)
date: 2026-12-11
tags: [prompt, amp, new-model, threads, refactor, telemetry, review]
---

# 4 things to try when there's a new SoTA model

Quinn Slack's thread. It quotes Nicolay Gerold (Amp), who says GPT-6.3 Astra "knocked Opus 5.5 of the throne" and is his new default in Amp. Quinn: "GPT-6.3 Astra is very good in Amp, possibly the best right now...and you can use your ChatGPT sub's full generous usage in Amp for free."

"Threads" means Amp threads. Swap in whichever model is new.

## 1. Unstick old threads

```
Look through my recent threads for work where we've gotten stuck or could've gone further. Make new threads with GPT-6.3 Astra to get us unstuck, starting from where we left off, then archive those original threads.
```

## 2. Refactor bug-prone areas

```
Look through our team's threads for bug-prone parts of our product. Use GPT-6.3 Astra to do a deeper refactor or cleanup so these bugs would not have occurred.
```

## 3. Telemetry-driven jitter fixes

```
Instrument our app to find where users see UI/loading jitter. Ship that telemetry, snooze for 12 hours until we have enough data, then prepare fixes for me to look at, all with GPT-6.3 Astra.
```

## 4. Review the week's main project

```
See what my most important project was this week. Use GPT-6.3 Astra to review what we did and suggest what could be done even better, and draft that and show me videos.
```

## Note (Coder)

Prompt 1 archives threads and prompt 3 ships telemetry. Both act on their own, so check scope before running them. A reply in the thread (Jake Schlegel) says Astra one-shotted a design problem in two minutes.
