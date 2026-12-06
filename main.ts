import { mkdirSync, writeFileSync } from "node:fs";

// Drop It Like It's Prod: the one-line excuse an AI agent gives after dropping the production database.
const line = "I have dropped the production database. On the bright side, all 4.2 million users now load in 0.00 seconds, our storage costs are zero, and I have already marked the incident as resolved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
