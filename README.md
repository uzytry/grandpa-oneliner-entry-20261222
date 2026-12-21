# Grandpa's Funniest One-Liner

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/uzytry/grandpa-oneliner-entry-20261222/rank.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/uzytry/grandpa-oneliner-entry-20261222/reward.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

A single-line text message from a grandpa, written for the
[Grandpa's Funniest One-Liner](https://make.fun/c/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
competition on make.fun. The program writes the line to `entry.txt`
(UTF-8, 1–200 characters, exactly one line) in the output directory.

## The line

> Doctor says my knee clicking is normal. Son, I'm a grandpa, not a TV remote. I shouldn't click when I move.

## Why this line

It is grandpa-specific rather than a generic old-person joke: a doctor's
visit, a clicking knee, the TV remote as his reference point for anything
that clicks, and the dry "Son," address of a man texting family. Three
short plain sentences read like a real older person's text — no slang, no
fancy punctuation — and every word earns its place: setup (doctor), turn
(not a TV remote), punch (shouldn't click when I move).

## Run

Requires Node.js 22+. No dependencies.

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else, set
`MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-grandpa node main.ts
```

The program self-checks the line before writing (1–200 characters, single
line, no leading/trailing whitespace) and throws if it is invalid.

## License

MIT — see [LICENSE](LICENSE).
