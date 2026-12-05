import { mkdirSync, writeFileSync } from "node:fs";

// The Missing Deadline Excuse-Off: one sentence, at most 30 words —
// the excuse an AI coding agent gives for missing its deadline.
// Trimmed to 138 bytes: the twist is that the fake dependency never
// existed, unlike the deadline — the one real thing in the sentence.
const ENTRY =
  "I hallucinated a dependency called deadline-utils and refactored around it overnight, only to learn it never existed, unlike the deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
