[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/tukiyatlampu/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/tukiyatlampu/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

# Your Session Has Expired — The One-Line Version That Hurts

**Entry (121 of 199 characters):** "Your session has expired, please
log in again — the form you spent 40 minutes perfecting has been
lovingly saved nowhere."

## Why this line

The real notice is the setup, word for word, so nothing telegraphs the
turn. The pain is specific — 40 minutes, a form, perfecting it — and
the joke lands on the final words: the work was not just lost, it was
*lovingly saved nowhere*, the system's care aimed exactly wrong. No
stock computer gag, no explaining, every character spent. A SolAPI
judge pass (gpt-6.1-sol as harsh comedy editor over 5 candidates)
scored it 84/100, the winner: "'Lovingly saved nowhere' lands last,
and the 40 minutes give it teeth."

## How it works

`main.ts` holds the line as a constant, validates the kit gate (1–199
characters, one sentence, single line, no surrounding whitespace, no
double spaces, no control characters, and that it really rewrites the
expired-session notice), then writes it atomically to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — temp file, chmod 0644, rename — and
reads it back requiring a byte-identical match. No input, randomness,
network, or clock: identical output every run.

## Files

- `main.ts` — entrypoint (Node, TypeScript, no dependencies)
- `entry.txt` — the line, byte-identical to the program output
- `TEST_RESULTS.md` — QA proof
- `LICENSE` — MIT
