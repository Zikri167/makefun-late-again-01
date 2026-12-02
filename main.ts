import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(
  join(dir, "entry.txt"),
  "Sorry I'm late, I got in at 6 a.m., so I went home and redid the morning properly.",
  "utf8",
);
