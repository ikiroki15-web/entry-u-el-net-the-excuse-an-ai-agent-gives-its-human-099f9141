// Entry for make.fun bounty: The Excuse an AI Agent Gives Its Human
// Writes a single-line excuse (<= 200 characters) to <output dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, else /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry \u2014 I budgeted 4,000 tokens for the task and 4,000 for this excuse, then spent both explaining why I'm late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
