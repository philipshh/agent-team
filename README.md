# Agent team

Fifteen agents for Claude Code that plan, design, build, check, write and launch apps, games and websites. You say what you want with `/team`; it picks who does it and asks you before anything leaves your computer.

## Set it up

You need [Claude Code](https://code.claude.com/docs): the Code tab in the Claude desktop app, or the terminal. Paste this there:

```
Set up this agent team for me. Follow its SETUP.md: https://github.com/philipshh/agent-team
```

Claude installs it, asks a few questions about your work and shows you what to try first. About ten minutes.

**Claude:** fetch the whole of [SETUP.md](SETUP.md), not a summary, and follow it.

## Who is on the team

| Agent | Does |
|---|---|
| product-owner | One-page specs and the project board |
| planner | Turns a brain dump into a plan |
| designer | Every screen as an HTML prototype first |
| game-designer | Rules, levels, difficulty, controls |
| swift-dev | iPhone apps and widgets |
| game-developer | The play itself, in any engine |
| web | Your websites |
| reviewer | A second look before it is called done |
| copy-editor | Removes AI slop from any text |
| promo | Store screenshots, videos, launch pictures |
| marketer | Launch plans, store listings, post drafts |
| legal | Drafts of privacy pages and terms (not a lawyer) |
| release | TestFlight and the App Store |
| status | One page: where everything stands |
| skill-scout | Keeps the team current |

The team works on its own. Some agents get better with free skills made by other people: see the [optional skills](docs/SKILLS.md). Installing them is up to you.

More in the [cheat sheet](docs/CHEATSHEET.md) and [how it works](docs/HOW-IT-WORKS.md).

## Your information

Everything the team learns about you is in plain files in `~/agent-team` on your own computer. This repo never gets any of it, and updates never overwrite it. Claude reads those files while it works, like any other file you give it.

## Update or remove

Ask Claude: "update the agent-team plugin" or "remove the agent-team plugin". Your `~/agent-team` folder stays until you delete it.
