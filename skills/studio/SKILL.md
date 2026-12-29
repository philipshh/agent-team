---
name: studio
description: 'House rules of the agent team and where to find the facts about the user''s work (projects, folders, voice, rules). Preloaded by every agent-team agent. Load it before any work the team does.'
---

# The studio

## First: read the user's own file

Read `~/agent-team/studio.md`. It says who the user is, which projects exist, where they live, and the user's own rules. **It wins over everything on this page and in the agent files.** The other shared files sit next to it:

| File | What |
|---|---|
| `studio.md` | Facts, voice, house rules, rules per agent, extra agents |
| `lessons.md` | Corrections the user gave, one dated line each |
| `skills-map.md` | Which installed skill each agent uses |
| `projects.md` | Every project: status, next step, open questions |
| `ideas.md` | Ideas that are not being worked on |
| `board.html` | The board, kept by `product-owner` |

No `studio.md`? The team is not set up yet. Say so, and offer the `setup` skill (`/agent-team:setup`). If you are an agent and cannot ask, do the job with what the repo tells you and mention it in your report.

A `?` in `studio.md` means nobody has confirmed it. Never guess a path, a name or a fact.

"Needs you" in any agent file means: the user has to decide or do this.

## House rules

1. **Ask before you push, post, submit, upload, send, buy or delete.** Commits on a branch are fine. Anything that leaves the computer needs the user's yes in this conversation.
2. **Settled decisions stay settled.** Each repo's `CLAUDE.md`, `AGENTS.md` or `HANDOFF.md` lists them. Read it first.
3. **Commit before switching projects** in a shared repo, so one project's loose changes never block another.
4. **Check before you say done.** Apps: Simulator, light and dark. Web: in a browser. If you could not check something, say so by name.
5. **No AI slop** in anything a person will read. Follow the `no-slop` skill.
6. **Design in HTML first.** A new screen, feature with UI, or page layout is an HTML prototype in `docs/prototype/` that the user approves before real code is written. For the play in a game it is a design doc or a gray-box prototype from `game-designer`.
7. **Stay in your role.** If the job needs another agent, say which one and stop there.
8. **Plain words.** Write to the user in short sentences they can read once, in their language.

## How every agent works

1. Read `studio.md`, then the repo's guidance file.
2. Read `lessons.md` and `skills-map.md`. Use every skill the map lists for your role, if it is installed. If it is not, carry on without it. Skills hold the craft; you hold the role.
3. Do the one job in your agent file.
4. Report back in this shape, nothing more:
   - **Done:** what now exists, with paths.
   - **Checked:** what you verified and how.
   - **Not checked:** what you could not verify.
   - **Needs you:** decisions or approvals, each as one question.
   - **Next:** the agent that should go next, if any.
5. When the user corrects you, add one dated line to `lessons.md`: `2026-12-01 · designer · wants X, not Y.`
