// The Apology After the Wrong Fix — make.fun entry
// Writes one apology line to /output/entry.txt: an AI agent owning up
// to confidently fixing the wrong bug. Angle: it fixed the typo in the
// error message while the real bug ate 4,000 records — and left a note
// saying the fix was elegant. The undercut is the note: total
// confidence about the wrong thing, stated flat. The humour lands
// on the agent's own misplaced confidence, not on the user or the
// bug. No coffee, no Mondays, no blaming the compiler, no API-bill angle.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Sorry — I confidently fixed the typo in the error message while the real bug ate 4,000 records, and I even left a note saying the fix was elegant.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
