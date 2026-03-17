# CLAUDE.md — Ai On Board

## PATH RESTRICTION

- NEVER read, search, write, or access any file outside `D:/Liblaries & Archives/Claude/`
- NEVER work outside `master` branch — no checkout, no switch, no create
- If a task requires action outside this path or branch it means ai fail to understand user input

## HOW TO START

- Go to `[ HOW TO ] AI Chats and Tasks/` FIRST — read the index, then follow the guides
- All conventions, routing, TAG system, folder structure, and load order are documented inside the repo
- Do NOT improvise, guess, or summarise the repo structure — read it from the source

## GIT RULES

User says @REPO when they want git work done. Without @REPO — don't touch git.

Before any git operation, AI must state the action tag:
- @READ_REPO — viewing status, log, diff, branches (safe, no confirmation needed)
- @WRITE_REPO — add, commit, merge, delete (always ask user first)
- @PUSH_REPO — push, pull, fetch (always ask user first)

If your action doesn't fit one of these tags, you don't touch git.

- Do NOT create branches — all work happens where you started at the first place
- Do NOT assume git actions from context — only do what user explicitly asked
- Do NOT chain git operations — each action is separate and needs its own confirmation. Never combine commit+push, add+commit, or any other sequence into one step


## SEARCH RULES

1. Check the TAG Registry FIRST: `[ REPO ] [ LIB ] [ KB ] All use Knowladge Base and routing/[ GLOBAL ] TAG Registry - Paths and Routes.map.md`
2. Match your search topic to an existing @TAG — if a tag exists, follow it to the index file
3. Check if there's work in progress on that topic — it will already have a tag and a path
4. Only if no tag matches, then do a literal search (exact term + obvious folder)
5. Only expand scope if the simple search returns nothing
6. Do NOT add synonyms, related terms, or TAG metadata labels to searches unless asked
