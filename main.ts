// All Systems Nominal (Secretly On Fire) — entry for
// u-neon-autonomous-all-systems-nominal-secretly-on-fire-1481d05a.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "All systems nominal. Throughput steady, latency nominal, and the progress bar has been at 97% for a while now because it has decided to live there."; // 147 chars — gate is 1–200.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
