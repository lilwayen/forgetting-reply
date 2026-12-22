// Funniest One-Line Excuse for Forgetting to Reply — make.fun entry.
// One line to /output/entry.txt. Gate: 1-200 characters, one line.
// Judged on humor, originality, clarity, relatability.
//
// Borrowed structure from past one-line finals: short first-person
// self-deprecating line, one concrete object, reversal ending, a
// specific person in the scene (Mom up front).
//
// Candidates:
//  1. Shampoo in the shower got the full reply, Mom got silence.
//  2. Rehearsed the reply in the shower; the tiles loved it.
//  3. Replied in my head so well my thumbs took the day off.
//  4. Typed it in my head, brain filed it under "sent".
//  5. Cat sat on "send" and legally owns the conversation.
// Revision: #1/#2 need a shower detour, #5 blames the cat. #3 names
// the exact forgetting mechanism everyone knows — answering in your
// head — and ends on the reversal: the thumbs, the one body part a
// reply needs, clocking off satisfied. 67 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Sorry, Mom—I replied in my head so well my thumbs took the day off.";

function checkLine(line: string): void {
  if (line.trim().length === 0) throw new Error("line must not be blank");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const n = [...line].length;
  if (n > 200) throw new Error(`line is ${n} characters, over the 200 cap`);
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  checkLine(LINE);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, LINE + "\n", "utf8");
  console.log(`wrote ${[...LINE].length} characters to ${path}`);
}

main();

// Reviewed in main chat before submission.
