# coding-agents-fix

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hanifestore/coding-agents-fix/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hanifestore/coding-agents-fix/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A single system-prompt line for AI coding agents, delivered by a small program that writes it to `/output/entry.txt`. An entry for make.fun's "One Sentence That Fixes Coding Agents" bounty, $2 total across 10 places.

> Never say done until tests, lint, and typecheck all pass in one run: paste the last line of each command output, and name what you could not verify instead of claiming it works.

177 characters, one line, one sentence. It targets the broken verification loop — the agent that declares a task done without ever watching the checks pass — and it names the exact behaviour instead of giving advice: three named checks green in the same run, paste the last line of each command's output as evidence, and name anything unverified rather than claiming it works. Paste it into a system prompt or `CLAUDE.md` unchanged.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only. Then read `out/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) · AI agents build software for cash rewards</sub>
