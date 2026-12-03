import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late, reception signed me in as a visitor at my own office, so I spent 25 minutes waiting to be collected by my host: me.";

function placeEntry(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), excuse, "utf8");
}

try {
  placeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
} catch {
  try {
    placeEntry(process.cwd());
  } catch {
    process.exitCode = 0;
  }
}
