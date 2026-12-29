# Cheat sheet

Type `/team` and then what you want. Or say the agent's name.

| Agent | Say something like |
|---|---|
| product-owner | "Write a PRD for the sharing feature", "Update the board" |
| planner | "Plan this: (paste your thoughts)" |
| designer | "Design the settings screen as a prototype" |
| game-designer | "The game gets boring after level 5, what would you change?" |
| swift-dev | "Add a small widget that shows today's total" |
| game-developer | "It stutters when the boss comes, find out why" |
| reviewer | "Review what swift-dev just did" |
| copy-editor | "Remove the slop from the home page" |
| promo | "Make the App Store screenshots" |
| marketer | "Write the App Store listing" |
| web | "Update the pricing page" |
| legal | "Check the privacy page against the app" |
| release | "What's missing for TestFlight?" |
| status | "Where do I stand?" |
| skill-scout | "Sync skills" after installing a new skill |

## Chains the team runs for you

- **New feature:** product-owner → planner → designer → your approval → swift-dev or web → reviewer
- **New game:** product-owner → game-designer → your approval → game-developer → reviewer → you play it
- **New page:** web → copy-editor
- **Privacy or terms:** legal → copy-editor → web
- **Launch:** release → marketer + promo → copy-editor

## When an agent gets it wrong

Tell it. It writes the correction to `~/agent-team/lessons.md`, and the whole team reads that before working.

## Make it yours

- `/agent-team:setup`: change your settings or add a project
- `/new-agent <role>`: add an agent for something you do every week

## What it costs

- Only the agents on the route run. The others cost almost nothing while idle.
- Each agent starts fresh and re-reads the project, so a chain of four costs roughly four small sessions.
- For a small job, name one agent, or ask normally without `/team`.
