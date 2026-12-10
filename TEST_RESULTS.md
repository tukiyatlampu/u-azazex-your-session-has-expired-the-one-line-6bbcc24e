# Test Results — Your Session Has Expired (one line)

Run 2026-12-10, Node v24.22.1, zero errors.

Entry: "Your session has expired, please log in again — the form you
spent 40 minutes perfecting has been lovingly saved nowhere."
121 of 199 characters (kit gate: 1–199), one sentence, one line.

- `MAKEFUN_OUTPUT_DIR=<tmp> node main.ts` — exit 0, prints the line.
- Output `entry.txt`: 121 characters / 123 UTF-8 bytes (em dash),
  mode 0644, byte-identical to the committed `entry.txt` (`cmp` clean).
- Write is atomic (temp file + chmod 0644 + rename) with a read-back
  byte-identity check inside `main.ts`; in-program validation covers
  the length cap, single line/sentence, whitespace, control
  characters, and that the line rewrites the expired-session notice.
- SolAPI judge pass (gpt-6.1-sol Mode MAX, harsh comedy editor,
  5 candidates, criteria in kit order): **84/100, winner** —
  "'Lovingly saved nowhere' lands last, and the 40 minutes give it
  teeth." Runner-up scored 73/100.
- `.makefun/owner.json` is 58 bytes.
