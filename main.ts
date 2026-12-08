import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Add a 7-day duo streak badge that mints only if two friends check in together daily, so each streak recruits a second daily checker and doubles mints.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
