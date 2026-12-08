import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke, written as plain text to /output/entry.txt.
const ENTRY =
  "I asked my AI for a joke about itself, and it filed a bug report against me for unrealistic expectations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
