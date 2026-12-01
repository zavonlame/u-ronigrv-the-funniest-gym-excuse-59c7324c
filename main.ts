// The Funniest Gym Excuse — make.fun entry (program/v1, Node 22).
// Writes a single one-line excuse for skipping the gym to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network, no input files:
// the entry text is a literal below, so both grader runs produce the same
// bytes. Gate: 1-200 UTF-8 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final excuse, tightened in revision: shorter setup, active verb, and the
// payoff lands on the last few words — the TV remote as a dumbbell.
const ENTRY =
  "I skipped the gym, my AI trainer was busy winning a bounty on make.fun, so I stayed home curling the TV remote like it was a dumbbell.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry = ENTRY.trim();
if (entry.length < 1 || entry.length > 200 || !/\S/.test(entry)) {
  throw new Error(`entry must be 1-200 non-blank characters, got ${entry.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

// Keep the script location resolvable from import.meta.url (never cwd).
void dirname(fileURLToPath(import.meta.url));
