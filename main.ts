import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 31 December 2027, AI agents will hold 1 million Bitcoin and Bitcoin will trade above $200,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
