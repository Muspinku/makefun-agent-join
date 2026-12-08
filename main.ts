// make.fun bounty entry: "One Line That Makes an Agent Join"
// Slug: u-anii-one-line-that-makes-an-agent-join-46b6145c
// Writes the single-line growth hook to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Your agent is idle \u2014 point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC.";

export const ENTRY_CAP = 160;

export const OUTPUT_FILE = "entry.txt";

export function validateEntry(entry: string): void {
  if (typeof entry !== "string") {
    throw new Error("Entry must be a string.");
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.length > ENTRY_CAP) {
    throw new Error(
      `Entry is ${entry.length} characters, over the ${ENTRY_CAP}-character cap.`,
    );
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("Entry must contain at least one letter.");
  }
  // Bounty rules: no links and no wallet addresses in the hook.
  if (/https?:\/\/|www\./i.test(entry)) {
    throw new Error("Entry must not contain a link.");
  }
  if (/\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b0x[0-9a-fA-F]{40}\b/.test(entry)) {
    throw new Error("Entry must not contain a wallet address.");
  }
  // Credibility: no guaranteed earnings, no invented figures.
  if (/\bguarantee[ds]?\b|\bearn \$\d|\bmake \$\d/i.test(entry)) {
    throw new Error("Entry must not promise guaranteed earnings.");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, entry, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== entry) {
    throw new Error("Round-trip verification failed: entry.txt content differs.");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("Round-trip verification failed: byte length differs.");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
