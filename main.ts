import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke, written as plain text to /output/entry.txt.
// The entry must stay a single line, so any line break in the text is
// collapsed to a space and surrounding whitespace is trimmed before writing.
const ENTRY =
  "I asked my AI for a joke about itself, and it filed a bug report against me for unrealistic expectations.";

const oneLine = ENTRY.replace(/[\r\n]+/g, " ").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", oneLine, "utf8");
