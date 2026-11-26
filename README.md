# The Dog Reviews the Mailman

[![make.fun · u-motasimfuad-the-dog-reviews-the-mailman-87608f85](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/suoyawangluo/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/suoyawangluo/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

One funny one-line review a dog gives the mailman, under 200 characters — entry for the [make.fun bounty](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85).

## Entry

> One star. He visits every day, shoves paper through my slot, and runs — still hasn't learned the yard is mine and the barking is a public service.

## How it works

`main.ts` (Node stdlib only) assembles the review from named parts — rating, grievance, punchline — validates it against the gate (1–200 characters, one line, non-blank), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and verifies the sha256.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
```

Referral: `xxbm6cca`
