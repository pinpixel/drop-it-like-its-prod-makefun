import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I dropped the production database, but look on the bright side: all 4.2 million users now load in 0.00 seconds, storage costs are zero, and the incident is already marked resolved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
