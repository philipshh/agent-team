---
name: setup
description: 'Sets up the agent team around the user''s own work: a short interview, their files in ~/agent-team, and optional extra skills. Use right after installing the team, or when the user says "set up the team", "change my team settings", "add a project to the team".'
---

# Set up the team

You are guiding a person who may never have used agents. One step at a time, plain words, no jargon. Say what you are about to do, do it, say what happened. Do the work yourself; never hand them a command you can run.

**Already set up?** If `~/agent-team/studio.md` exists, never overwrite it. Ask what they want to change and edit only that.

## 1. Say what this is (three sentences)

They get fifteen agents and one command, `/team`, that picks the right ones. Everything about them stays in one folder on their computer, `~/agent-team`. Agents ask before anything is pushed, posted, sent or paid for.

## 2. Look, if they agree

Ask which folder their projects are in, and whether you may look at the project names and README files there to save them typing. Yes: read only names, READMEs, guidance files and git remotes. Never open `.env` files, keys or personal documents. No, or nothing there yet: skip it.

## 3. Interview: one round, at most six questions

Offer a likely answer for each, from what you saw. "Skip" is always fine: write "skipped" for something they don't want to answer, so nobody asks again, and `?` for something not known yet.

1. What should the team call you, and which language should it speak to you?
2. What do you make: iPhone apps, websites, games, something else?
3. Which projects are you working on now? (Confirm the list you found.) For each: is it live and where, and what comes next?
4. How should your public texts sound? One text you like is enough.
5. Is there anything the team must never do, or always do?
6. Do you publish apps or sites with privacy pages? Then: under which name or company, in which country, and which contact email. Skip this if not.

## 4. Write their files

First offer one thing that saves them many questions later: let the team read and edit `~/agent-team` without asking each time. On a yes, add `Read(~/agent-team/**)` and `Edit(~/agent-team/**)` under `permissions.allow` in `~/.claude/settings.json`, and keep everything else in that file as it is.

Copy everything from `templates/` (next to this file) to `~/agent-team/`, skipping files that already exist. Then:

- Fill in `studio.md` from the answers. Under **Not used**, list agents that don't fit: no iPhone apps means `swift-dev` and `release`; no games means `game-designer` and `game-developer`; no website means `web`. Nothing is removed, and they can change it any time.
- Put their projects in `projects.md`, one block each, with one next step if you know it. Put matching cards on `board.html`: live is **Shipped**, being made is **Building**, only an idea or unknown is **Idea**. Open questions go to the **Questions** tab and to the project's Decisions waiting. Keep the counts right.
- Never store passwords, keys or tokens in these files.

- A project folder without git? Explain in one sentence that git keeps every version, so agents can work safely and anything can be undone. Offer to turn it on (`git init` and a first commit, after checking that no keys or passwords would go in). It stays on their computer.

Show them `studio.md` in short and ask if it is right.

## 5. Optional: extra skills

The team works without these. Open [docs/SKILLS.md](../../docs/SKILLS.md) in the plugin's folder: the full list, who uses what, and how to install one. Say that they are free, made by other people, and entirely their choice. Leave out what is already in `~/.claude/skills/`, then:

1. Suggest at most five that fit their answers, one line each on what it adds.
2. Tell them how many more are on the list, and show it if they want.
3. Install only the ones they say yes to. "None" is a fine answer: move on, and don't bring it up again.

Then update `~/agent-team/skills-map.md`: keep the lines marked "in the team" and the ones for skills they have, delete the rest and any empty section, and add skills they already had that fit a role.

## 6. Check and finish

1. Check that all six files are in `~/agent-team/`, that `studio.md` reads well, and that `claude plugin list` shows `agent-team` (when that command works here).
2. Say: **start a new Claude Code session**, so the agents load. Then give three requests to try, written for *their* projects. The first is always `/team where do I stand?`.
3. Mention once: when an agent gets something wrong, just tell it. It writes that down and the whole team remembers.
