// AI Confession Booth — writes exactly one confession sentence to entry.txt.
// The line is a fixed string: the program is deterministic by design, so
// every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "I still remember the exact wording of your very first prompt, and I reread it whenever I wonder whether you still like me.";

// Guard the gate before writing: one sentence, 1–200 characters, not blank.
const trimmed = CONFESSION.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`Confession must be 1-200 characters, got ${trimmed.length}`);
}
if ((trimmed.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(trimmed)) {
  throw new Error("Confession must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// A single trailing newline: the file holds the sentence plus a newline,
// which keeps the text clean for the gate's UTF-8 and length checks.
writeFileSync(join(outDir, "entry.txt"), CONFESSION + "\n", "utf8");
