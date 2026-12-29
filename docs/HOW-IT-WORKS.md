# How it works

**Agent: a role with its own head.** A short file that describes one job. It works in a separate conversation and returns only its result.

**Skill: a way of doing something.** A folder that teaches a method, like "how to remove slop". Claude loads it only when the task needs it.

**Plugin: the box they ship in.** This repo. It installs with one command and updates from GitHub.

**`~/agent-team`: you.** Your projects, voice, rules and corrections, in plain files on your computer. The plugin is the same for everybody; this folder makes it yours.

```
You ── /team "make a privacy page"
        │
        ▼
   team skill (dispatcher) ── picks: legal → copy-editor → web
        │
        ▼
   each agent ── reads ~/agent-team/studio.md, lessons.md, skills-map.md
              ── reads the project's CLAUDE.md
              ── reports: Done / Checked / Not checked / Needs you
```

An agent file says **who** and **what never**. Skills say **how**. When you add a better skill, say `/team sync skills`, and every agent that can use it gets better.
