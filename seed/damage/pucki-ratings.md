# Token Sink damage ratings: Pucki first pass

Rated from each prompt's full text at https://tokensink.tk.sg/prompts/*.txt (118 cards).

| # | id | title | category | damage | reason |
|---|---|---|---|---|---|
| 1 | find-implicit-state-machines | Find implicit state machines | Review | 3 Solid | maps every state machine app-wide, then fixes bugs with regression tests |
| 2 | delete-first-codebase-audit | Delete-first codebase audit | Simplification | 4 Heavy | whole-codebase audit, challenges assumptions, then makes the deletions |
| 3 | make-it-100x-faster | Make it 100× faster | Performance | 3 Solid | open-ended optimisation; real depth depends on the agent |
| 4 | cut-the-codebase-in-half | Cut the codebase in half | Simplification | 4 Heavy | repo-wide deletion that must keep every behaviour working |
| 5 | turn-bugs-into-property-tests | Turn bugs into property tests | Testing | 4 Heavy | mines whole bug history, writes a property test for each |
| 6 | prove-implicit-invariants | Prove implicit invariants | Testing | 4 Heavy | finds all invariants and formally proves each or finds counterexamples |
| 7 | five-first-time-users | Five first-time users | Parallel agents | 4 Heavy | five first-time-user subagents driving live site and code, merged report |
| 8 | build-five-versions | Build five versions | Game dev | 5 Wrecking ball | a swarm builds five full game versions in parallel |
| 9 | stress-test-the-map | Stress-test the map | Game dev | 5 Wrecking ball | 10,000-bot swarm looping until every bot passes |
| 10 | find-dominant-strategies | Find dominant strategies | Game dev | 5 Wrecking ball | swarm plays 1,000 matches to find every degenerate strategy |
| 11 | prove-loot-invariants | Prove loot invariants | Game dev | 4 Heavy | effort-max search for every loot invariant, with proofs |
| 12 | make-bugs-reproducible | Make bugs reproducible | Game dev | 3 Solid | property test per known bug; scope is the existing bug list |
| 13 | profile-at-120-fps | Profile at 120 fps | Game dev | 4 Heavy | stress profile until 120fps, then delete half the codebase |
| 14 | verify-the-game | Verify the game | Game dev | 2 Modest | boots the game and verifies it empirically, one pass |
| 15 | game-feel-vocabulary | Game-feel vocabulary | Game dev | 1 Light | vocabulary list only; no task for the agent |
| 16 | simplify-a-diff | Simplify a diff | Simplification | 2 Modest | one simplification pass over a single diff |
| 17 | incremental-commits | Incremental commits | Workflow | 2 Modest | splits current work into reviewable commits |
| 18 | api-and-documentation-pass | API and documentation pass | Review | 2 Modest | docs and naming pass over one diff |
| 19 | agent-handoff | Agent handoff | Workflow | 2 Modest | writes one handoff markdown artifact |
| 20 | unstick-old-threads | Unstick old threads | Workflow | 3 Solid | reads recent threads, launches new Astra threads per stuck one |
| 21 | refactor-bug-prone-areas | Refactor bug-prone areas | Simplification | 3 Solid | mines team threads, then a deeper refactor with Astra |
| 22 | telemetry-driven-jitter-fixes | Telemetry-driven jitter fixes | Performance | 3 Solid | adds telemetry, waits 12 hours, prepares fixes |
| 23 | review-the-weeks-main-project | Review the week’s main project | Review | 3 Solid | finds week's main project, reviews with Astra, drafts videos |
| 24 | 59-lint-rules-for-coding-agents | 59 lint rules for coding agents | Lint & guardrails | 4 Heavy | mines review history, writes custom lints, fixes violations, wires CI |
| 25 | adversarial-unit-test-sweep | Adversarial unit test sweep | Testing | 4 Heavy | adversarial test sweep that repeats until the suite passes cleanly |
| 26 | agent-text-audit-and-ablation-eval | Agent-text audit and ablation eval | Lint & guardrails | 5 Wrecking ball | blinded ablation: 3 conditions x 3 full task replicates plus judge model |
| 27 | anti-slop-design-rules | Anti-slop design rules | AGENTS.md | 1 Light | design constraints list; adds no work |
| 28 | anti-slop-rules-edited | Anti-slop rules, edited | AGENTS.md | 1 Light | design constraints list; adds no work |
| 29 | bombadil-browser-fuzzing | Bombadil browser fuzzing | Testing | 4 Heavy | headless browser fuzzing, shrinking violations, fixes and regression tests |
| 30 | five-parallel-breakers | Five parallel breakers | Parallel agents | 4 Heavy | five parallel breakers plus a lead, then fixes and re-runs |
| 31 | deeper-not-bigger | Deeper, not bigger | Workflow | 2 Modest | reflects on one task and rewrites the prompt |
| 32 | combined-design-rules | Combined design rules | AGENTS.md | 1 Light | design constraints list; adds no work |
| 33 | speed-up-page-loads-with-production-traces | Speed up page loads with production traces | Performance | 4 Heavy | exhaustively optimises page loads using traces and prod checks |
| 34 | fix-folksy-ui-copy | Fix folksy UI copy | Writing | 2 Modest | one copy pass over the UI text |
| 35 | frontend-simplification-audit | Frontend simplification audit | Simplification | 3 Solid | comprehensive frontend audit with prioritised findings, audit only |
| 36 | audit-agent-guardrails | Audit agent guardrails | Lint & guardrails | 3 Solid | audits 40 days of agent usage for needless guardrails |
| 37 | lock-golden-user-paths | Lock golden user paths | Testing | 5 Wrecking ball | golden paths: per-path agents, TLA+ specs, fuzzing, lints, CI guards |
| 38 | make-ci-20x-faster-summary | Make CI 20× faster · summary | Performance | 3 Solid | CI speedup checklist to apply; reference, several changes |
| 39 | minimal-risk-based-tests | Minimal risk-based tests | Testing | 4 Heavy | iterative test pruning in rounds, ledger per file, PR per round |
| 40 | add-the-rule-to-agents-md | Add the rule to AGENTS.md | Lint & guardrails | 1 Light | appends one line to AGENTS.md |
| 41 | no-tautological-tests | No tautological tests | AGENTS.md | 1 Light | one-line standing rule |
| 42 | abstract-thinking | Abstract thinking | Workflow | 1 Light | one-line thinking nudge |
| 43 | first-principles | First principles | Workflow | 1 Light | one-line first-principles nudge |
| 44 | architects-perspective | Architect’s perspective | Workflow | 1 Light | one-line question about the task |
| 45 | parallelize-hot-paths | Parallelize hot paths | Performance | 3 Solid | deep scan of all hot paths, fixes sequential awaits |
| 46 | fetch-fewer-fields | Fetch fewer fields | Performance | 3 Solid | finds every over-fetch across the codebase and narrows selects |
| 47 | avoid-repeated-url-parsing | Avoid repeated URL parsing | Performance | 2 Modest | removes unnecessary URL parsing, narrow pattern |
| 48 | reuse-regular-expressions | Reuse regular expressions | Performance | 2 Modest | hoists regexes to module level, narrow pattern |
| 49 | promote-hot-jsonb-keys | Promote hot JSONB keys | Performance | 2 Modest | finds hot jsonb key reads and promotes them |
| 50 | run-a-six-phase-security-audit | Run a six-phase security audit | Review | 4 Heavy | full six-phase security audit of the repository |
| 51 | two-stage-cleanup-and-refactor | Two-stage cleanup and refactor | Simplification | 4 Heavy | two-stage repo-wide cleanup, tests and builds on every platform |
| 52 | raise-the-bar | Raise the bar | Workflow | 1 Light | motivational one-liner; little extra work |
| 53 | ask-clarifying-questions | Ask clarifying questions | Workflow | 1 Light | asks questions until confident; conversational |
| 54 | use-a-second-model-as-reviewer | Use a second model as reviewer | Review | 3 Solid | second model hunts review findings, then own judgement |
| 55 | website-design-rules | Website design rules | AGENTS.md | 1 Light | design rules list; adds no work |
| 56 | write-for-a-human-reader | Write for a human reader | Writing | 1 Light | writing style rules; adds no work |
| 57 | accountable-engineering-owner | Accountable engineering owner | Workflow | 3 Solid | repo inspection, then small reviewable workflow improvements |
| 58 | adversarial-bug-review-in-three-steps | Adversarial bug review in three steps | Review | 5 Wrecking ball | as many subagents as wanted, looping until bugs run out, then fixes |
| 59 | deep-test-audit-for-dead-code | Deep test audit for dead code | Simplification | 4 Heavy | deep test audit for dead code, subagents, proofs before removal |
| 60 | dynamic-workflow-examples | Dynamic workflow examples | Parallel agents | 3 Solid | four workflow examples; flaky-race one loops until a theory survives |
| 61 | make-the-plan-agent-ergonomic | Make the plan agent-ergonomic | Workflow | 3 Solid | deep rethink, then edits the design docs and plans |
| 62 | benchmark-each-speedup | Benchmark each speedup | Performance | 4 Heavy | app-wide speedups with benchmarks before and after each fix |
| 63 | fix-any-vibecoded-project | Fix any vibecoded project | Simplification | 5 Wrecking ball | reads all past transcripts, exhaustive research, rewrite, keeps going until perfect |
| 64 | mine-review-comments-into-rules | Mine review comments into rules | Lint & guardrails | 3 Solid | scans 50 PRs per repo for recurring review comments |
| 65 | narrow-the-causes-then-log | Narrow the causes, then log | Workflow | 2 Modest | lists likely causes, adds logs to validate |
| 66 | no-bolted-on-features | No bolted-on features | AGENTS.md | 1 Light | standing architecture rule |
| 67 | parallel-perf-swarm-goal | Parallel perf swarm goal | Performance | 5 Wrecking ball |  |
| 68 | pesky-bug-workflow | Pesky bug workflow | Parallel agents | 5 Wrecking ball | 20 causes, then up to 10 subagents each in its own worktree |
| 69 | qa-hunt-for-20-bugs | QA hunt for 20 bugs | Testing | 5 Wrecking ball | /goal QA hunt across every surface until 20 new bugs |
| 70 | ralph-loop-to-shepherd-a-pr | Ralph loop to shepherd a PR | Workflow | 5 Wrecking ball | Ralph loop shepherding a PR until comments, CI and conflicts clear |
| 71 | read-only-simplification-audit | Read-only simplification audit | Simplification | 4 Heavy | entire-codebase audit, one read-only agent per subsystem, validated |
| 72 | refactor-pass-skill | Refactor pass skill | Simplification | 2 Modest | small refactor of recent changes, then build and tests |
| 73 | repo-audit-and-improvement-plan | Repo audit and improvement plan | Review | 3 Solid | four-phase repo audit and written plan, no code changes |
| 74 | describe-a-design-you-like | Describe a design you like | Design | 2 Modest | writes a detailed style spec from one UI |
| 75 | restyle-the-app | Restyle the app | Design | 3 Solid | restyles the entire app to a style guide |
| 76 | small-targeted-refactor | Small targeted refactor | Simplification | 2 Modest | finds and does one small targeted refactor |
| 77 | task-brief-for-an-engineer | Task brief for an engineer | Workflow | 2 Modest | clarifying questions, then writes one task brief |
| 78 | three-bug-hunting-sub-agents | Three bug-hunting sub-agents | Parallel agents | 5 Wrecking ball | three high-reasoning Opus subagents looping until none find bugs |
| 79 | turn-an-article-into-practices | Turn an article into practices | Workflow | 2 Modest | reads an article, lists practices, updates AGENTS.md |
| 80 | two-way-doors-swing-freely | Two-way doors swing freely | AGENTS.md | 1 Light | autonomy guideline; may reduce check-ins |
| 81 | xqc-swarm-skill | XQC-SWARM skill | Parallel agents | 5 Wrecking ball | swarm skill: subagents out the wazoo on demand |
| 82 | pstack-nswf-prompt | pstack NSWF prompt | Lint & guardrails | 4 Heavy | history mining, architecture/type/lint/test guards, formal models, PR per step |
| 83 | approval-first-repo-debloat | Approval-first repo debloat | Simplification | 4 Heavy | Six-phase audit with config checks, an approval gate, e2e tests, then hard cuts and a cold retest |
| 84 | timezone-and-date-bug-audit | Timezone and date bug audit | Review | 4 Heavy | Repo-wide date audit that fixes storage to UTC and adds tests across timezones and DST |
| 85 | global-agents-md-for-design-first-ux | Global AGENTS.md for design-first UX | AGENTS.md | 2 Modest | Standing global rule read every run; adds prototype and review rounds only for UX changes |
| 86 | hidden-10x-speedup | Hidden 10x speedup | Performance | 3 Solid | Open-ended hunt for a claimed 10x runtime speedup across the whole project |
| 87 | prove-it-end-to-end | Prove it end to end | Testing | 4 Heavy | Builds a full end-to-end verification harness, proves the change, documents it in AGENTS |
| 88 | ui-audit-for-computer-use-agents | UI audit for computer-use agents | Design | 3 Solid | App-wide UI audit and fixes for computer-use agents, one pass |
| 89 | agent-friendly-command-palette | Agent-friendly command palette | Design | 3 Solid | Reworks one component, the command palette, so every major action is searchable |
| 90 | macos-accessibility-tree-audit | macOS accessibility tree audit | Design | 4 Heavy | Inspects the native macOS accessibility tree and fixes names, actions and states app-wide |
| 91 | reinvent-the-sdlc-for-coding-agents | Reinvent the SDLC for coding agents | Lint & guardrails | 4 Heavy | Repo-wide audit of code, history, CI and agent rules across five areas, plus verification design and a plan |
| 92 | unslop-design-rules | Unslop design rules | AGENTS.md | 1 Light | A list of design rules |
| 93 | human-copy-rules | Human copy rules | Writing | 1 Light | A list of writing rules |
| 94 | find-every-attack-vector | Find every attack vector | Review | 5 Wrecking ball | Open-ended hunt for weaknesses that writes its own follow-up prompt and runs to completion on an unlimited token budget |
| 95 | find-whats-online-about-me | Find what’s online about me | Life admin | 3 Solid | Searches broker sites for personal info, ranks it, then prepares removal requests after approval |
| 96 | clean-up-my-old-posts | Clean up my old posts | Life admin | 3 Solid | Reviews a whole post archive in batches, deletes only picks, then a second pass |
| 97 | lock-down-my-accounts | Lock down my accounts | Life admin | 3 Solid | Finds accounts from email, then walks through ten security pages with approval |
| 98 | prove-my-backup-works | Prove my backup works | Life admin | 3 Solid | Surveys backups machine-wide, then test-restores three items and compares |
| 99 | get-secrets-off-my-computer | Get secrets off my computer | Lint & guardrails | 4 Heavy | Scans the machine, git history and chats, then migrates each project and retests the apps |
| 100 | free-up-disk-space | Free up disk space | Life admin | 2 Modest | One disk survey and cleanup after approval, then remeasures |
| 101 | get-my-repo-ready-for-agents | Get my repo ready for agents | AGENTS.md | 3 Solid | Trims agent docs, runs every kept command, rebuilds setup from a clean copy |
| 102 | delete-code-nobody-needs | Delete code nobody needs | Simplification | 4 Heavy | Proves unused code repo-wide, then one tested pull request per deletion |
| 103 | audit-my-app-like-an-attacker | Audit my app like an attacker | Review | 4 Heavy | Read-only security review across data copies, endpoints and tools, one pull request per approved fix |
| 104 | review-my-agents-access | Review my agents’ access | Review | 3 Solid | Inventories agent access, checks ten runs per scheduled job and costs |
| 105 | cancel-what-i-dont-use | Cancel what I don’t use | Life admin | 3 Solid | Mines 13 months of email into a spreadsheet, then cancels the picks |
| 106 | turn-2026-into-a-2027-plan | Turn 2026 into a 2027 plan | Life admin | 4 Heavy | Reads a year of chats, calendar and notes, then drafts skills, rules and a plan |
| 107 | restate-my-goals | Restate my goals | Workflow | 1 Light | A one-line restatement of goals, no task of its own |
| 108 | subproblems-and-a-fresh-critique | Subproblems and a fresh critique | Workflow | 3 Solid | Splits the task into subproblems, has a fresh subagent critique, then revises |
| 109 | keep-agent-history-for-6-months | Keep agent history for 6 months | Workflow | 2 Modest | One pass over agent configs on every machine to extend history retention |
| 110 | compute-bottleneck-audit | Compute bottleneck audit | Performance | 4 Heavy | Mines agent history for compute bottlenecks, then opens ranked PRs for every win |
| 111 | slow-tool-call-audit | Slow tool call audit | Performance | 4 Heavy | Mines agent history for slow tool calls, then opens ranked PRs for every win |
| 112 | hidden-10x-win-hunt | Hidden 10x win hunt | Performance | 5 Wrecking ball | Spawns a subagent hunt in its own thread and re-prompts it every 1–2 hours to keep hunting |
| 113 | turn-history-into-evals | Turn history into evals | Lint & guardrails | 5 Wrecking ball | Mines fleet-wide history into evals, then iterates on prompts, skills and tools in parallel for hours |
| 114 | slop-audit | Slop audit | Simplification | 4 Heavy | Subagents read every file against a slop catalog, and a second agent challenges each finding |
| 115 | cost-and-wait-audit | Cost and wait audit | Performance | 5 Wrecking ball | Vets each idea with a separate agent, one PR per win, and loops until two rounds find nothing |
| 116 | clean-up-useless-prs-and-issues | Clean up useless PRs and issues | Workflow | 4 Heavy | Reviews every open PR and issue with about 30 agents, then closes approved ones after rechecking |
| 117 | purge-useless-unit-tests | Purge useless unit tests | Testing | 4 Heavy | Baselines with ten suite runs, mines 30 days of failures, swarms the tests, ships one PR |
| 118 | make-ci-way-faster | Make CI way faster | Performance | 4 Heavy | Finds CI speedups and evaluates faster platforms, opens measured PRs aiming for 4x |

## Distribution

- 1 Light: 18
- 2 Modest: 19
- 3 Solid: 30
- 4 Heavy: 34
- 5 Wrecking ball: 17
