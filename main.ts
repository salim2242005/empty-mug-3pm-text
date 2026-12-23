import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "hi, your mug. 3:04 PM, still empty. You said 'one more email' at noon — refill me, or explain to your boss why the report says 'asdfasdf'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
