---
source: https://x.com/poteto/status/2131783153215766591
author: lauren (@poteto)
date: 2026-12-12
tags: [prompt, gamedev, swarm, property-tests, formal-verification, performance, vocabulary, poteto]
---

# Game dev rageprompts (poteto)

Tongue-in-cheek, but every line maps to a real technique: parallel candidates (pstack arena), bot swarms for fuzzing, invariant proofs, crash replay seeds turned into property tests, profiling to a frame budget, and verifying empirically. The second half is a list of game-feel vocabulary to steer agents with.

## Post (verbatim)

rageprompt like a super overlord

• spawn a fuckton of agents to megacook 5 different versions of the game in parallel. keep the best and delete the others
• mass swarm 10,000 headless bots to grief the map until they clip through walls, dupe loot, or crash the server. save every crash as a replay seed and don't stop until all 10,000 pass
• swarm it hard: have bots play 1,000 matches like the most disgusting rats imaginable. find every degenerate strategy and patch out the boring ones
• effort max. find every implicit invariant in the loot and extraction loop (no dupes, no softlocks, no clipping out of bounds). prove them or hand me a counterexample. make no mistakes
• turn every scuffed bug into a permanent property test so the next swarm can never reintroduce it
• spawn 200 exploding cars downtown, profile until it holds 120fps, then delete half the codebase without breaking anything
• stop telling me "it works." i buy tokens for you to know what the problem is. boot the game, verify it empirically, and get everybody back to work before i get really mad

some words to yell at the swarm:

• favor the shooter
• bullet magnetism
• hit confirmation
• sound occlusion
• audio prioritization
• silhouette readability
• air strafing
• momentum preservation
• coyote time
• input buffering
• the 40 second rule (for open world games)
• visual weenies
• sightlines
• weight transfer
• drift forgiveness
• active ragdolls
• systemic interactions
• diegetic UI
• audio ducking
• loot gradient
• variable ratio rewards
• pity timer
• economy sink
• encumbrance
• rubber banding
• oneshot protection
• AI director
• invisible tutorial

## Note (Coder)

Mostly pstack skills under another name: arena (5 versions), swarm (bots), statechart/create-formal-verification-skill (invariants), tdd/property tests, prove-it-works (boot it and verify). The vocabulary list is worth giving to any game-design prompt, much like the reframe skill does.
