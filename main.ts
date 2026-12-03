import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late, a man was walking a tortoise like they had nowhere to be, and I believed him.";

const outputDir = "/output";
const outputFile = join(outputDir, "entry.txt");

// Write to the grading output folder first; only fall back to the
// current working directory if that location is unavailable.
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, line, "utf8");
} catch {
  try {
    writeFileSync(join(process.cwd(), "entry.txt"), line, "utf8");
  } catch {
    // Nothing else to try; exit quietly instead of crashing.
  }
}
