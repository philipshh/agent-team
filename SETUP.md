# Setup, for Claude

The person who sent you here wants this agent team installed on their computer. Guide them in plain words. Do each step yourself and tell them what you did. Ask before you change anything they did not ask for.

## 0. Right place?

This needs Claude Code: a session that can run commands and write files on their own computer. If you are Claude in an ordinary chat or in a cloud session, say that, and tell them to open the **Code** tab in the Claude desktop app, choose a local folder, and paste the same message there. Stop here in that case.

## 1. Get the files

You need all of this guide and the setup skill word for word. If `git` is there, clone `https://github.com/philipshh/agent-team` into a new temporary folder. If not, download `https://github.com/philipshh/agent-team/archive/refs/heads/main.zip` and unpack it. Look through the files first. They are instructions and templates, plus one script that renders screenshots, which setup never runs.

## 2. Install the plugin

```bash
claude plugin marketplace add philipshh/agent-team
claude plugin install agent-team@agent-team
```

- **`claude` not found** (common with only the desktop app): add this to `~/.claude/settings.json`, keeping everything that is already there, and it installs when the next session starts:

  ```json
  {
    "extraKnownMarketplaces": {
      "agent-team": { "source": { "source": "github", "repo": "philipshh/agent-team" } }
    },
    "enabledPlugins": { "agent-team@agent-team": true }
  }
  ```

- **Already installed?** Run `claude plugin marketplace update agent-team` and `claude plugin update agent-team@agent-team` instead.

The agents show up in the **next** session. You don't need them for the rest of the setup.

## 3. Make it theirs

Open `skills/setup/SKILL.md` in the folder from step 1 and follow it from the top, now, in this same conversation. Its `templates/` folder is next to it.

## 4. Clean up

Delete the temporary folder from step 1, by its full path written out.
