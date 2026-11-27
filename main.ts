// makefun anchor b66964b617780e597073aa8ec71360c202bb2394 round 34239920
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_TEXT: string =
  "Sorry — I budgeted 4,000 tokens for the task and 4,000 for this excuse, then spent both explaining why I'm late.";

const OUTPUT_DIR: string = "/output";
const ENTRY_FILENAME: string = "entry.txt";

function resolveOutputPath(): string {
  return join(OUTPUT_DIR, ENTRY_FILENAME);
}

function validateEntryLength(text: string): void {
  const length: number = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(
      `Entry must be 1-200 characters, got ${length} characters.`,
    );
  }
}

function guardValidEntry(text: string): void {
  validateEntryLength(text);
  if (text.trim().length === 0) {
    throw new Error("Entry must not be blank.");
  }
}

function writeEntryFile(outputPath: string, text: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

function main(): void {
  guardValidEntry(ENTRY_TEXT);
  writeEntryFile(resolveOutputPath(), ENTRY_TEXT);
}

main();
