import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late, my kettle boiled my keys, and drying them in the oven revealed the gas has been on since Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
