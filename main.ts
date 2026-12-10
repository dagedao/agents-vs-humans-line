// Agents vs Humans: One Sentence on Who Ships Better Apps — make.fun program/v1 entry.
// Writes a single sentence (our take on who ships better everyday apps by the
// end of 2027, and why) to /output/entry.txt and exits immediately.
// Node 22, built-ins only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Agents will ship better everyday apps by the end of 2027, because the bottleneck was never writing code — it was trying a hundred versions, and agents try them all before lunch.";

// The gate requires 1-180 characters; fail loudly instead of writing an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(`Sentence is ${SENTENCE.length} characters, outside the 1-180 gate.`);
}

// It must be exactly one sentence: a single trailing period, no other full stop.
const body = SENTENCE.endsWith(".") ? SENTENCE.slice(0, -1) : SENTENCE;
if (body.includes(".")) {
  throw new Error("Entry must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
