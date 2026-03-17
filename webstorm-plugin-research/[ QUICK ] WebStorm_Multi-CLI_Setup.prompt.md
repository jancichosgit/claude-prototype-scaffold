# Technique: Layered Multi-CLI in WebStorm

> Multiple CLIs, each running agent teams, each team spawning sub-agents.
> Workers within workers. Scale up or down depending on the task.

---

## The layers

```
WebStorm
│
├── CLI 1 (Feature work)
│   └── Agent Team inside
│       ├── BUILDER (writes code)
│       ├── CHECKER (reviews + tests)
│       └── sub-agents (research, file search — spawned on demand)
│
├── CLI 2 (Bug fixes / second feature)
│   └── Agent Team inside
│       ├── BUILDER
│       ├── CHECKER
│       └── sub-agents
│
├── CLI 3 (Git ops + coordination)
│   └── solo session — stages, commits, pushes across all work
│
└── CLI 4+ (as needed)
    └── solo or team — whatever the task needs
```

Each CLI is independent. Each can run solo or spawn its own team. Teams spawn sub-agents for focused tasks. Workers within workers.

---

## One-time setup

Add to `~/.claude/settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

---

## The prompts

### CLI with Agent Team (feature work)

Open a WebStorm terminal tab. Run `claude`. Paste:

```
Create an agent team with 2 teammates:

1. BUILDER — writes and edits code. Implements features. Does NOT test or commit.
   When done, reports "READY FOR CHECK" with list of changed files.
   Use sub-agents freely for research, file lookups, and exploring the codebase.

2. CHECKER — reviews code, runs tests/lint/typecheck. Does NOT write features or commit.
   Reports "PASS" or "NEEDS FIX" with file:line details.
   Use sub-agents freely for running parallel test suites or checking multiple files.

Workflow: BUILDER writes → CHECKER validates → repeat until PASS.
Handoff is the file system — both see the same project folder.
```

Use **Shift+Down/Up** to switch between teammates in WebStorm terminal.

### CLI solo (git ops)

Separate terminal tab. Run `claude`. Paste:

```
You handle git only. Stage, commit, push, branch, merge. No code writing, no tests.
Always show diff before commit. Ask before push. Cover all work from other terminals.
```

### CLI solo (quick tasks)

Another tab if needed. Run `claude`. No special prompt — just use it for one-off questions, lookups, small edits.

---

## How many CLIs to run

| Task size | CLIs | Teams inside? |
|---|---|---|
| Small fix | 1 solo | no |
| Single feature | 1 team + 1 git | yes (2 teammates) |
| Multiple features | 2-3 teams + 1 git | yes |
| Big refactor | 3-4 teams + 1 git | yes, with sub-agents |

Scale up by opening more tabs. Scale down by closing them. No config changes needed.

---

## How the layers talk to each other

They don't directly. The **file system is the shared state**.

```
CLI 1 team BUILDER writes src/login.vue     → file on disk
CLI 1 team CHECKER reads src/login.vue      → same file
CLI 3 solo git commits src/login.vue        → same file

CLI 2 team BUILDER writes src/dashboard.vue → different file, no conflict
```

**You** are the router. You tell each CLI what to work on. Keep them on separate files to avoid overwrites.

---

## Depth chart

```
You (human)
└── CLI session (terminal tab in WebStorm)
    └── Agent Team (optional — lead + teammates)
        └── Sub-agents (spawned by teammates for focused tasks)
```

- **CLI sessions** — you control how many, open/close tabs freely
- **Agent Teams** — Claude spawns teammates, they coordinate via shared task list
- **Sub-agents** — teammates spawn these for quick research/search, results bubble up

Each level adds parallelism. Use what the task needs, skip what it doesn't.

---

## Sources

- [Official Agent Teams docs](https://code.claude.com/docs/en/agent-teams)
- [Sub-agents docs](https://code.claude.com/docs/en/sub-agents)
- [Claude Squad](https://github.com/smtg-ai/claude-squad) — manages multiple AI terminal agents
- [WezTerm multi-session setup](https://gist.github.com/johnlindquist/9b06a09125b03c59de53a397bbdf45dd)
- [Parallel coding agents](https://simonwillison.net/2025/Oct/5/parallel-coding-agents/) — Simon Willison's approach
