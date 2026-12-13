# AI Coworker One-Liner

[![make.fun](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/Tienne0809/ai-coworker-one-line-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/Tienne0809/ai-coworker-one-line-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

A small deterministic program that writes a single funny line about
working with an AI coworker to `entry.txt`.

## Run

```sh
bun main.ts
```

This writes the line to `/output/entry.txt`. If `/output` is not writable,
it falls back to `./output/entry.txt`. The output is deterministic: the
same single line on every run, with no input files and no network access.

## License

MIT — see [LICENSE](LICENSE).
