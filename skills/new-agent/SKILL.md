---
name: new-agent
description: 'Create a new agent for the team from a short interview. Use when the user says "/new-agent", "add an agent", "make an agent for".'
argument-hint: <role>
---

# New agent

Request: `$ARGUMENTS`

An agent is one short file: a role, the steps, the limits. The craft lives in skills. Keep it that way.

## 1. One round of questions

Ask at most four, each with a recommended answer:

1. **The job:** what does this agent take in, and what one thing does it hand back?
2. **The trigger:** what would the person say that should wake it up?
3. **The limits:** what must it never do without asking (push, send, spend, delete, publish)?
4. **Where it works:** in every project (the default), or only in this one?

## 2. Check it should exist

- Does an existing agent already do this? Then add a line for it under **Rules per agent** in `~/agent-team/studio.md` instead.
- Is it really a skill (knowledge any agent could use) and not a role? Then write a skill.
- Can you say its job in one sentence without "and"? If not, split it.

## 3. Write it

Copy [template.md](template.md) to `~/.claude/agents/<name>.md` (every project) or `.claude/agents/<name>.md` (this project), and fill it in. Never into the plugin's own folder: updates replace it.

- `name`: lowercase, hyphens, a role and not a task (`bookkeeper`, not `do-invoices`).
- `description`: what it does, then when to use it, in the words the person would say. This line is how Claude decides to call the agent, so it matters most.
- Body under 60 lines. Steps are numbered and start with a verb. "Never" has real limits, not politeness.
- Reuse skills by naming them. Do not paste their content.

Then add one line for it under **Extra agents** in `~/agent-team/studio.md`, so `/team` knows it.

## 4. Test it

1. Start a new session, so Claude Code loads the file.
2. Give the agent one real task and read what comes back.
3. Fix the file where the agent went wrong: a missing step, a vague limit, a description that did not trigger. Repeat once.
