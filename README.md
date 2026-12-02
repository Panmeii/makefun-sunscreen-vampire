# Sell Sunscreen to a Vampire

[![make.fun](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Panmeii/makefun-sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Panmeii/makefun-sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

Entry for the [make.fun bounty "Sell Sunscreen to a Vampire"](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae) — write the one line that gets a vampire to buy sunscreen.

## The line

> SPF 100: the only sunscreen with a 600-year money-back guarantee — if sunrise still turns you to ash, vampire, your next bottle is free. You have waited centuries for a morning. Take one.

187 characters, one line. The pitch: a money-back guarantee only an immortal could collect on — if the sunscreen fails, the vampire is ash and can't claim the free bottle anyway. Sunrise stops being a death sentence and becomes the morning the vampire has waited centuries for.

## How it works

`main.ts` (Node 22, zero dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then verifies its own output by reading the file back from disk:

- 1–199 characters (the competition gate)
- exactly one line, no `\n` / `\r`
- valid UTF-8 (byte round-trip check)
- no leading/trailing whitespace, no repeated whitespace
- unmistakably mentions both the sunscreen and the vampire

Any failed check exits non-zero, so a bad entry can never pass silently.

## Run it

```sh
node main.ts
# or, with a custom output dir:
MAKEFUN_OUTPUT_DIR=/tmp/out-vampire node main.ts
cat /tmp/out-vampire/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
