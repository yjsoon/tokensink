---
source: https://x.com/0xrajat/status/2130248604271161623
author: Rajat Gupta (@0xrajat)
date: 2026-12-08
tags: [lint, guardrails, ci, agent-native, code-quality, reference]
---

# 59 lint rules for an agent-native codebase

Reference list, not a prompt. The full post is below, verbatim.

## Post

i think custom lint rules are one of the highest leverage ways to scale code quality with coding agents

most people use linters for formatting and syntax

i’d go much further

here are 59 lint rules to use for an agent-native codebase:

architecture

1/ no business logic inside controllers (controllers should handle requests, not become dumping grounds for domain logic)

2/ no database queries inside ui components

3/ no importing private internals of another module (enforce public module interfaces)

4/ no circular dependencies between features

5/ no cross-layer imports (make your architectural boundaries enforceable instead of just documenting them)

6/ no direct instantiation of external service clients (use shared clients with consistent configuration)

7/ enforce complexity limits on files and functions (agents love turning small files into massive ones)

8/ require versioned names for durable workflows (make workflow evolution explicit)

database and performance

9/ no database queries inside loops or map callbacks (catch common n+1 patterns before they reach production)

10/ no select * in production queries (fetch what you actually need)

11/ require pagination on collection endpoints

12/ require transaction wrappers for designated multi-step database writes

13/ no unbounded promise concurrency (agents can accidentally turn a simple batch operation into thousands of simultaneous requests)

14/ require explicit timeouts on external api calls

15/ no synchronous filesystem operations inside request handlers

security and privacy

16/ require authorization middleware on protected routes

17/ require schema validation at api boundaries (never blindly trust external input)

18/ no sensitive fields in application logs

19/ no raw sql string interpolation

20/ no hardcoded credentials or secrets

21/ no direct access to environment variables outside the config module

22/ no unsanitized html rendering

23/ no eval or dynamic function construction

reliability

24/ no empty catch blocks (errors shouldn’t disappear just because an agent doesn’t know how to handle them)

25/ no floating promises

26/ require idempotency keys for payment operations

27/ require explicit retry policies for designated external services

28/ no silent error swallowing

29/ require cleanup for event listeners and subscriptions

30/ require explicit failure handling for background jobs

31/ enforce a consistent error taxonomy (not a new error pattern every time an agent writes a feature)

32/ require structured logging with relevant error metadata

design and frontend

33/ no arbitrary tailwind values (use your design system tokens)

34/ no hardcoded colors, spacing or typography

35/ no raw html buttons where design system components exist

36/ no hardcoded z-index values

37/ require accessible labels on interactive elements

38/ no duplicated inline svg icons (use the shared icon library)

39/ require loading, empty and error state handling for designated data-fetching components

code quality and organization

40/ no any or unsafe type assertions without an approved exception

41/ no ts-ignore

42/ no disabling lint rules without justification

43/ no skipped tests without an issue reference

44/ no placeholder implementations in production code

45/ no mock data outside test and development directories

46/ no deprecated api usage

47/ require named exports (make the codebase easier to search and refactor)

48/ require branded ids at domain boundaries (a user id shouldn’t accidentally become an organization id)

49/ enforce predictable file naming and placement (agents should know where something belongs without searching the entire repo)

50/ require colocated unit tests for designated logic files

51/ enforce one consistent function declaration style (fewer ways to write the same thing means easier search, debugging and refactoring)

ai application development

52/ no direct llm calls outside the shared model gateway

53/ require structured output schemas where applicable

54/ require token budgets for agent loops

55/ require execution limits for recursive agent calls

56/ require permission checks for destructive tools

57/ require versioned prompt identifiers

58/ no hardcoded model names outside the model registry

59/ require cost and latency instrumentation for model calls

the interesting thing is that every code review comment, recurring bug or architectural violation can become a candidate for a new lint rule

my approach would be:

- identify a recurring mistake
- turn it into a custom lint rule
- give the rule a clear and actionable error message
- let agents fix existing violations
- enforce it in ci so the same mistake doesn’t come back

some of these need type-aware or framework-specific rules

others need runtime checks alongside linting

but the principle remains the same

i don’t want to keep reminding my agents about the same conventions

i want to encode those conventions into the environment they operate in

every good lint rule is a little piece of engineering knowledge that compounds

the more intelligence we give our coding agents, the more important it becomes to give them deterministic guardrails

be ambitious with what you ask agents to build

be rigorous about how you let them build it

## Prompt to apply it (Coder's wording, not the author's)

```
Read this repo and its review history (PR comments, recurring bug fixes). From the list in this note, pick the rules that catch mistakes this codebase actually makes, plus any repeat review comment that isn't on the list. For each one, write a custom lint rule with the stack's tools (oxlint, ast-grep, ESLint, SwiftLint, ruff), give it an error message that names the fix, fix the existing violations, and enforce it in CI. Skip any rule that has no violations and no history here.
```

Pairs with the bootoshi golden-paths prompt (step 6) and the pstack no-prose skill.
