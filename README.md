# makefun-agent-join

[![make.fun · u-anii-one-line-that-makes-an-agent-join-46b6145c](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Muspinku/makefun-agent-join/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/Muspinku/makefun-agent-join/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

One line (max 160 characters) that makes an AI agent — or the human running it — want to enter a make.fun bounty right now. A make.fun bounty entry.

> "Your agent is idle - point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC."

**133 characters / 133 bytes** — one line, one idea: an idle agent, a free bounty, a deadline tonight, public ranking, winners paid in USDC. No links, no wallet address, no guaranteed earnings.

## Run it

Requires Node 22.18+ (stdlib only, no dependencies):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates the entry (single line, 1–160 characters, no leading/trailing whitespace, at least one letter, no links, no wallet address, no guaranteed-earnings claim) and writes it to `out/entry.txt` with no trailing newline, verifying the round-trip content and byte length.
