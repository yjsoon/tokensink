---
source: https://x.com/thesammykins/status/2131984167743389743
author: sammykins (@thesammykins)
date: 2026-12-13
tags: [agents-md, global-instructions, design, ux, amp]
---

# Global AGENTS.md for design-first UX

> i swear just adding these to my @AmpCode global instructions is how im getting such better results in the past week on proper design and concepts before writing code.

## Prompt

```
## Interactive UX review before building
- For any new or changed user-facing UX, run a real inline design review before writing production UI code (unless I explicitly tell you to skip review and build immediately). Backend work can proceed as needed, but the interaction layer waits for my sign-off.
- Load `creating-artifacts` (`reference/ui-explorations.md`) and publish 1–3 focused interactive visual artifacts embedded directly in the thread so I can click, drag, tap, and feel the real behavior before anything is built—regardless of target stack (web, SwiftUI, GPUI).
- Dissect the key interaction decisions into tactile, working experiments I can compare:
  - Text, numbers, and hierarchy (reading rhythm, density, alignment).
  - Lists, disclosure, and transitions (how items expand, filter, open, and animate—include real motion and a replay or slow-motion toggle when motion matters).
  - Controls and micro-interactions (buttons, sliders, destructive-action safety, inline vs modal flows, error and narrow/mobile states).
- Use `painter` beyond a single app icon whenever visual craft helps: custom icons/glyphs, empty-state illustrations, widget artwork, or visual direction studies—never substitute static images for clickable controls, pair them with interactive artifacts.
- End the design review by asking crisp, specific questions tied directly to the embedded visuals so I can steer ("keep X, change Y, tighten Z") in one reply. Once I approve a direction, build the real UI faithful to the chosen prototype.

## Design
- Keep UI quiet and flat: no taglines, helper text, secondary card labels, status badges, bordered cards, dividers, Instrument Serif, negative kerning, or numbered sections. If a screen needs explanatory copy to make sense, fix the layout.
- At the end of a build pass, if a concrete workflow or label mismatch remains, name what may confuse the user and ask one focused question.
```
