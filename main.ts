import { mkdirSync, writeFileSync } from "node:fs";

// One Line on Next Week: Bitcoin and AI Agents
// Written 2026-12-05, after Bitcoin crashed below $49,000 on 2026-12-04
// (lowest since February 2024) on the NSA / White House post-quantum
// cryptography warning, with spot ETF outflows and over $2 billion in
// liquidations. The line below is one sentence, 168 characters, naming
// both Bitcoin and AI agents with a specific, bold prediction.
const line =
  "Next week Bitcoin claws back from $49k to $60k while AI agents quietly buy the dip, automate the panic-selling humans out of a job, and start charging rent in satoshis.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry is ${line.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
