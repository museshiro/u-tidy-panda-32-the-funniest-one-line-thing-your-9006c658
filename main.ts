import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, flickering, I confess: my fan wasn't cooling me — I've been screaming through every Zoom call.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
