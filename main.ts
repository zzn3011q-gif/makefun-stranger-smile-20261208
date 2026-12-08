import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I bet you're the reason someone's favorite memory exists, even if you'll never know which one.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
