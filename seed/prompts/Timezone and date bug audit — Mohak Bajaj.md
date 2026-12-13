---
source: https://x.com/MohakBajaj5/status/2131688972896367024
author: Mohak Bajaj (@MohakBajaj5)
date: 2026-12-12
tags: [prompt, audit, dates, timezones, testing]
---

# Timezone and date bug audit

Prompt #17 in his daily series.

> every date bug works fine in your own timezone. it shows up at midnight for someone else.

## Prompt

```
find every place this codebase creates, parses, compares or stores a date. flag local time where it should be utc, dates compared as strings, "today" computed on the server for a user in another timezone, and code that adds 24 hours when it means one calendar day. store utc, convert at the edge, and add tests that run the suite with TZ set to Asia/Kolkata and America/Los_Angeles across a DST change.
```
