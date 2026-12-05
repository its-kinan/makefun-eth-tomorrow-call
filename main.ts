// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun program/v1 entry. Deterministic and offline: no network, no
// clock, no randomness. Writes one forecast text to /output/entry.txt.
//
// The call (reasoned from the Dec 5 tape, not guessed):
//   ETH ~$1,297 at 16:46 UTC Dec 5, after a two-day cascade from $1,670
//   (Dec 3 high) to $1,243 (Dec 5 low): Dec 4 closed $1,414, -12.3%,
//   its worst day since Feb 5, on a record $3.76B of liquidations.
//   Spot ETH ETFs saw $364.7M net outflows Nov 30-Dec 4. The trigger
//   was the NSA post-quantum warning, a leverage event, not a change
//   in ETH fundamentals. 14-day RSI is 23, deeply oversold, and the
//   dip under $1,300 was bought back the same day. Thesis: the flush
//   exhausted forced sellers, so weekend short-covering lifts ETH
//   toward Friday's $1,412 close without clearing it. Target $1,385.
//   Invalidation: a daily close below $1,243 (today's low) means fresh
//   sellers, not exhausted ones, and the bounce thesis is wrong.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH closes tomorrow near $1,385. The $3.76B liquidation flush on Dec 4 cleared leveraged longs, the 14-day RSI sits at 23 — deeply oversold — and the dip under $1,300 was bought back the same day, so weekend short-covering lifts price toward Friday's $1,412 close without clearing it. Wrong if ETH closes below $1,243, today's low: that means the flush found fresh sellers, not exhausted ones.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate (RULES.txt): UTF-8 text, 1 to 600 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-600 gate`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");

// Self-check: re-read what was written and confirm it is byte-identical
// to the forecast, so a partial or mangled write fails loudly here
// instead of silently reaching the gate.
import { readFileSync } from "node:fs";
if (readFileSync(OUT_FILE, "utf8") !== ENTRY) {
  throw new Error("written entry does not match the forecast text");
}
console.log(`wrote ${OUT_FILE} (${ENTRY.length} chars)`);
