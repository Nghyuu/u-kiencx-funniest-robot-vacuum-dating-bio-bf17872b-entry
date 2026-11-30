import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The funniest dating-app bio a robot vacuum cleaner would post about itself.
// Written fresh for this entry: self-deprecating, vacuum-voiced, turn at the end.
const BIO =
  "6'0\" in my bio, 3 inches tall in real life \u2014 but I suck at cleaning, " +
  "love long walks under your couch, and I always come home to recharge.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function validateBio(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`Bio must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Bio must not be only whitespace");
  }
}

function main(): void {
  validateBio(BIO);
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, BIO, "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // Best-effort only: never fail the run over a chmod.
  }
}

main();
