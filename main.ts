import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Tomorrow BTC breaks up to $98,500 as spot-ETF creations pull a fresh $400M bid into a thin book, squeezing the shorts stacked above $94,000. The call is dead on any 1-hour close below $91,750 — no dip-buying, no second thesis.";

if (text.length > 400) throw new Error(`call too long: ${text.length}/400`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
console.log(`chars: ${text.length}`);
