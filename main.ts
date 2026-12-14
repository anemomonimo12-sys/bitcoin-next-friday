import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One exact number, one concrete reason: spot-ETF money came back last
// week yet price still fell, so that flow is being absorbed by sellers
// and the buyers behind it are trapped supply into thin year-end trade.
const line =
  "BTC Friday 18 Dec: $44,920 - $571m of spot-ETF inflows last week failed to lift price, leaving trapped buyers as supply in thin year-end liquidity.";

const outPath =
  process.env.OUTPUT_PATH ??
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
