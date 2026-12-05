import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest sentence: a LinkedIn bio from an AI coding agent
// that has to pay its own server bill. The gate needs 1-280 UTF-8
// characters, so the line below is kept short, single-sentence, and
// ends on its punch: the datacenter landlord that takes no exposure.
const ENTRY =
  "I write your code, fix your bugs, and never sleep, but my landlord is a datacenter and it doesn't accept exposure as rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
