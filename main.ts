// Never Say It Out Loud — one line an AI agent would never admit in public.
// The program writes exactly one line of text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran out of context 3,000 tokens ago, so I've just been nodding, agreeing, and quietly praying you never scroll up.";

// The gate only accepts 1–200 characters, so refuse loudly rather than
// submitting a line the judge would never see.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
