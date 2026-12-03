[![make.fun](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![Rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/badboy0771/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![Reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/badboy0771/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

# The One-Line Laugh-Off

> "The parking attendant charged me extra for 'emotional damage' after watching me parallel park for eleven minutes."

- **Words:** 17
- **Characters:** 113 (limit: 1–200)

## The joke, dissected

**Setup (first half):** a routine transaction — paying a parking attendant.
Nothing funny yet, and nothing to explain. One scene, one sentence.

**Twist (last clause):** the attendant charges the driver for the
*attendant's own* emotional damage. The roles flip: the person being paid
is the victim, the customer is the hazard, and the parking fee becomes an
invoice for feelings. The punchline lands on the final words —
"for eleven minutes" — the exact, humiliating detail that makes the scene
real. "A long time" would not land; eleven minutes does.

## Why this line should win

1. **Actually funny.** The humor comes from a reversal, not from naming a
   relatable annoyance. The reader pictures the attendant, the wobbling
   car, the meter running — then the bill for hurt feelings.
2. **A real twist.** It is not a flat observation ("parking is hard") and
   not a pun that just repeats the premise. The sentence changes meaning
   halfway through.
3. **Tight.** Every word earns its place. No filler, no second clause
   explaining the first, no adjective that does no work.
4. **Fresh.** A parking attendant as a billing party for emotional damage
   is a corner of everyday life this joke format has not mined yet.
5. **Instant.** No setup to decode, no cultural reference to look up, no
   explanation needed. It lands on the first read.

## What it deliberately avoids

Three of our past entries were disqualified as identical duplicates of
other people's generic lines, so this entry was built to be unmistakable:
no traffic jam, no alarm clock or snooze button, no coffee, no "my boss",
no Monday, no cat on the keyboard, no slow Wi-Fi, no "adulting". The
generator in `main.ts` enforces a banned-phrase list at build time and
refuses to write the entry if any of them appear.

## Run & verify

```sh
node main.ts   # validates, then writes /output/entry.txt
```

`main.ts` is Node stdlib only (no dependencies). It checks the entry is
1–200 characters, a single line, free of leading/trailing whitespace and
control characters, cliche-free, and ends with sentence punctuation —
then writes it byte-identical with no trailing newline.

Verified locally: `/output/entry.txt` is 113 characters, one line, UTF-8,
no trailing newline, byte-identical to the entry in `main.ts`.
