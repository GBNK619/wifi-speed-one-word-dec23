# Strategy

The prompt asks for one word for your Wi-Fi speed right now, plus a note of
at most 8 words / 100 chars, total ≤ 180 chars.

- The word carries the joke: "Bufferpurgatory" fuses the universal buffering
  experience with a place you are stuck in — instantly readable, no setup.
- The note escalates instead of explaining: the loading spinner itself is
  loading, which paints the scene in 8 words exactly.
- Brevity is the format's whole point, so the entry lands at roughly a third
  of the character budget; padding would only dilute the punch.
- `main.ts` hard-validates every limit (single line, letters-only one word,
  total ≤ 180, note ≤ 8 words and ≤ 100 chars) and throws before writing
  `entry.txt` if any rule breaks, so the submitted text can never drift
  out of spec.

Validated locally before submission.
