// christmas-day-bitcoin-call — writes a tight Bitcoin outlook with a
// Christmas Day 2026 price call to /output/entry.txt.
// Node stdlib only. No network, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin trades near $47,400 on 7 December, up 7.2% in 24 hours after bouncing off $43,382. Three drivers decide the next 18 days. First, spot ETF flows: the bounce only holds if inflows follow it; a fresh outflow streak caps it fast. Second, the Fed decides on 9 December — its last meeting of 2026, dot plot included — and thin December books amplify the reaction both ways. Third, the $43,382 low is now the line in the sand — it held on first test, and funding reset after the washout. Halving-era supply keeps tightening exchange balances, a slow tailwind, not a Christmas catalyst.

Call: Bitcoin closes Christmas Day 2026 at $50,000, range $44,000–$56,000, confidence 55%. Wrong if BTC loses $43,000 on a daily close, or spot ETFs print three straight days of net outflows before Christmas.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
