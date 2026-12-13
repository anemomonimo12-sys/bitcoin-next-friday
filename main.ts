// Bitcoin Next Friday: One Number, One Reason — entry program.
// Node 22+, no network, no args. Writes one BTC price call for Friday,
// 18 December 2026 to /output/entry.txt (or $OUTPUT_PATH when provided).
//
// The call: spot was ~$47,800 on Sunday 13 December, bouncing off the
// week's lows after sellers rejected the $50,000 round number. Friday
// 18 December is the monthly options expiry, and dealer hedging into
// that expiry tends to pin spot near heavily traded strikes — here,
// just under the defended $50,000 wall. One number, one reason.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "BTC closes Friday, Dec 18 at $49,250: dealer hedging into that day's " +
  "monthly options expiry pins spot under the $50,000 wall sellers " +
  "defended all week.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
