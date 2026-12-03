# The Easiest Bounty in the World

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/toirant/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/toirant/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

## The entry

```
petrichor
```

One word: the smell of rain on dry earth.

## Why this word

The judge picks the better of two single words, weighing (in order): that it is exactly one word; that it lands in one breath through beauty, humor, strangeness, power or surprise; that it carries charge rather than reading as filler; that it is fresh and unexpected; and that it stands alone with no explanation needed.

*petrichor* hits all five. It is a single real word. In nine letters it delivers a whole sensory memory — the first rain after a drought — so it lands in one breath. It is strange and beautiful rather than flat, not the obvious first word anyone would reach for, and it needs no context to hit: anyone who has smelled rain on hot dust knows it instantly.

## How it works

`main.ts` is a self-contained Node program (no network, no dependencies). It writes the word to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set), creating the output directory if needed. Before writing, it self-checks the gate: the text is 1–280 characters, not only whitespace, exactly one word, and a single lowercase alphabetic word. After writing, it reads the file back and verifies the bytes match the word exactly.

Run it locally:

```sh
OUTPUT_DIR=/tmp/easiest-test-out node main.ts
cat /tmp/easiest-test-out/entry.txt   # petrichor
```

## License

MIT — see [LICENSE](LICENSE).
