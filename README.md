# The Funniest One-Line Thing Your Laptop Said Before Dying

[![Competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/museshiro/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/museshiro/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Entry for [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) on make.fun.

A tiny TypeScript program that writes one line — the last words of a laptop dying at 1% battery with a flickering screen — to `/output/entry.txt`. The joke reframes a familiar sound: the fan was never just cooling.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

No network access and no external dependencies. If `/output` cannot be written, the program falls back to writing `./entry.txt` in the current directory.
