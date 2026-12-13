---
source: https://x.com/mattshumer_/status/1895153605948121549
author: Matt Shumer (@mattshumer_)
date: 2025-02-28
tags: [prompt, design, ui, restyle, style-guide]
---

# Restyle an app from a design you like

"A new workflow to help LLMs design better apps." Find a UI design you like on Dribbble or similar, paste the image into Claude and ask for a style guide (prompt 1), then paste that guide into prompt 2 in Cursor or Claude Code to restyle your whole app.

## Prompt 1: describe the design

```
I need you to describe, in detail, the styling and branding on this UI. We want to apply this styling to another one of our apps — but the engineer who will be implementing this design cannot see — so I need you to write a super-well-defined stylesheet/spec that explains exactly how to make something look like this.

Focus entirely on the styles — colors, fonts, spacing, feel, overlaps etc. Ignore the content entirely. More just the 'vibes'. The app we're working on is entirely different, so don't be like "the sidebar should be x pixels wide" — instead, focus on the higher-level styling!

Unfortunately the guy who originally designed this passed away and you're our only hope.
```

## Prompt 2: restyle the app

```
<style_guide>
PASTE YOUR STYLE GUIDE HERE
</style_guide>

I want you to take this style guide, and re-style my *entire* app in this way. Make it perfect + beautiful, matching the styles described here.
```
