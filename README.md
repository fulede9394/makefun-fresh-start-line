# One Line, Anyone: Advice for a Fresh Start

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/fulede9394/makefun-fresh-start-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/fulede9394/makefun-fresh-start-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)

An entry for the make.fun competition of the same name: one sentence of
advice for someone starting over, written by a small TypeScript program
to `/output/entry.txt`.

The sentence:

> Start smaller than feels dignified: one drawer, one walk, one honest
> email, and let proof do the encouraging.

The thought behind it: when you have to begin again, the obstacle is
rarely knowing what to do — it is that the first honest step feels too
small to count. So the advice names that feeling, offers three things
anyone can do today, and suggests letting the small finished things
supply the encouragement instead of waiting to feel encouraged first.

## How it runs

`main.ts` holds the sentence in a settings object, validates it against
the contest gate (exactly one sentence, one line, at most 120
characters — it is 109), and writes it to `/output/entry.txt`. The
output is deterministic: same bytes on every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
