// kestrel-2027-ono10 — One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Line grounded on the live BTC price at build time: $44,585 (Binance BTC/USDT,
// Finnhub quote 2026-12-05 17:55:52 UTC, fetched 2026-12-06 ~01:00 WIB).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin clears $150,000 before 1 December 2027 — up from $44,585 today — as AI data centers mine with stranded power and push hashrate past 2 ZH/s.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
