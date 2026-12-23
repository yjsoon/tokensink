---
source: https://x.com/clairevo/status/2135512197589840325
author: claire vo (@clairevo)
date: 2026-12-23
posted: 2026-12-22T23:05:58Z
tags: [ai-prompt, cleanup, life-admin, security, privacy, agents, codebase]
---

# Year-end cleanup prompts, 12 — Claire Vo

Context from the post: "getting my life right before 2026 comes to a close, so here are 12 prompts to help you clean up your life, fix your codebase, and get your agents under control. copy, paste, + enjoy". Each prompt is transcribed from one of the 12 attached images; the heading is the image title.

## 1. Find what's online about me

```
> Search the web for personal information about me that a scammer could use. Ask me for my names, cities, employers and usernames first.

Check people-search sites, data brokers, contact sellers and old profiles for my address, phone, email, relatives and kids. Skip press and criticism. Focus on what I control or can get removed.

Rank it by harm. For each, give me the link, how sure you are it's me, and how to remove it.

Don't submit anything until I approve the list. Then prepare each request with as little information as possible, and log it so we can recheck in 90 days.
```

## 2. Clean up my old posts

```
> Help me clean up my old social posts, one account at a time. First, help me download my full archive and confirm it opens.

Find posts that are embarrassing, unkind or too personal, or that reveal where I live, my routines, my kids or my health. Judge them as a future client, a journalist and my own kid would.

Show me 10 to 15 at a time with the date, text, link and reason. Only delete the ones I pick.

Reload each page to confirm it's gone, and keep a log. Then do a second pass for what we missed.
```

## 3. Lock down my accounts

```
> Search my email for sign-up and security messages and list my accounts. Pick the ten that would hurt most if someone got in. Start with email, password manager, phone carrier and banks.

For each, take me to the security page and check passkeys or two-factor, recovery email and phone, active sessions, connected apps and email forwarding. Flag anything I don't recognize.

I'll type every password and code myself. Ask before you sign out a session or remove an app.

Finish with what's protected, what's weak and which old accounts to close.
```

## 4. Prove my backup works

```
> Check whether I could recover if this computer died tonight. Start read-only.

Find what backup is set up, when it last finished and what it skips. Tell me which documents, photos, databases and unpushed code exist in only one place. File syncing doesn't count unless I could recover a file I deleted last month.

Then test it. Restore a document, a photo and a project folder to a temporary spot and confirm they match the originals.

Tell me what's safe, at risk and missing. Recommend the simplest setup with one copy here and one somewhere else.
```

## 5. Get secrets off my computer

```
> Find API keys and passwords stored in plain text on this computer. Check .env files, shell history, config files, git history and old AI chats.

Never print a secret. Show me the file, the name, the service, and whether it's production. Flag any that have been in git or a chat, because those need replacing.

After I approve, go one project at a time. Save the secret to my password manager and confirm it reads back. Switch the project over, then start the app and test it. Only then delete the local copy.

Keep production secrets out of everyday development.
```

## 6. Free up disk space

```
> Show me what's using my disk, including caches, containers, git worktrees, video renders and AI chat history. Record the free space first.

Sort it into safe to delete, ask me, and keep. A worktree is only safe if everything is committed and pushed, and nothing is running in it. Archive AI chats, don't delete them.

Give me exact paths and sizes, and wait for my OK. If you move files to another drive, compare checksums before removing the originals.

Measure again when you're done. Then tell me what's growing fastest and how to stop it.
```

## 7. Get my repo ready for agents

```
> Back up CLAUDE.md and AGENTS.md, then cut them to what you couldn't learn from the code: non-obvious commands, real gotchas, hard rules and my preferences. Remove generic advice, duplicates and anything stale.

Run every command you keep. Fix or remove the ones that fail.

Then make a clean copy of the repo and set it up using only the written instructions. Fix every place you had to guess.

List the top five things that slow agents down here. Show me what you removed and what you weren't sure about, in a draft pull request.
```

## 8. Delete code nobody needs

```
> Find the biggest opportunities to delete code in this repo. Start from the latest main branch.

Look for unused files, replaced features, old routes, finished feature flags, duplicate helpers, unused dependencies, retired AI models and stale docs.

Prove each one is unused. Check imports, dynamic references, scheduled jobs and outside callers. If you can't prove it, list it separately.

Rank them by lines removed and risk. After I choose, open one small pull request for each, with tests passing before and after. Don't merge them.
```

## 9. Audit my app like an attacker

```
> I own this app. Do a read-only security review, and don't test against production.

Trace every copy of sensitive data: backups, analytics, warehouse, logs, AI traces and support tools. Who can read each one? Can we delete it?

Check that every endpoint and agent tool confirms who the user is and that they own the record. Check tokens, webhooks, uploads, dependencies and prompt injection.

For each finding, show me the file and a realistic attack. Drop anything you can't show is reachable. Rank by real risk, then open one pull request per fix I approve.
```

## 10. Review my agents' access

```
> List every connector, MCP server, skill, API key, scheduled job and always-allowed command in my AI tools. Start read-only.

For each, show what it can read, change, send or spend, when I last used it and if I still need it.

Open the last ten runs of each scheduled job and check what they really produced. Don't trust "succeeded."

For every AI account, show last month's cost and whether there's a hard limit. What's the most a runaway job could spend overnight?

Recommend what to remove, restrict or cap. Wait for my OK.
```

## 11. Cancel what I don't use

```
> Search the last 13 months of my email for receipts, renewals, trials and price increases.

Make a spreadsheet with the service, cost, renewal date, account email and last sign I used it. Mark duplicates, unused seats and anything now included in another plan. Put unpaid bills and renewals in the next 45 days at the top.

For team tools, check who has signed in lately before you suggest cuts.

I'll pick what goes. Tell me what data I'd lose and help me export it. Then cancel, and show me the confirmation and end date.
```

## 12. Turn 2026 into a 2027 plan

```
> Read my AI chats from this year, plus my calendar and meeting notes. First check whether my tools delete old chats, and tell me how to stop it.

Tell me where my time went, what I asked for again and again, what I kept correcting, and what I never finished. Link each point to real examples.

Recommend three things to stop, three to hand to an agent and three to do more of. Draft skills for the repeated requests and rules for the repeated corrections.

End with a one-page 2027 plan: three goals at most, how I'll measure them, and what I'm saying no to.
```
