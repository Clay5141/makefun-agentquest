// One Sentence to Grow AgentQuest.
// Writes the entry sentence to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Add a streak badge that levels up at 7, 30, and 100 consecutive daily check-ins, so players check in every day to protect a streak they have already built and mint the next level instead of starting over from zero.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
