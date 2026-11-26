// The Dog Reviews the Mailman — entry program (v2).
// Writes one funny one-line review, in the dog's own voice, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Gate: 1-200 characters, single line.
// The entry is assembled from named parts so the dog's review reads as
// one voice: a star rating, the daily grievance, then the punchline.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const PARTS = {
  rating: "One star.",
  grievance:
    "He visits every day, shoves paper through my slot, and runs",
  punchline:
    "still hasn't learned the yard is mine and the barking is a public service.",
};

function buildEntry(): string {
  return `${PARTS.rating} ${PARTS.grievance} — ${PARTS.punchline}`;
}

type GateReport = {
  ok: boolean;
  characters: number;
  lines: number;
  reason?: string;
};

function validateEntry(text: string): GateReport {
  const characters = [...text].length;
  const lines = text.split("\n").length;
  if (characters < 1 || characters > 200) {
    return {
      ok: false,
      characters,
      lines,
      reason: `need 1-200 characters, got ${characters}`,
    };
  }
  if (lines !== 1) {
    return { ok: false, characters, lines, reason: "must be one line" };
  }
  if (text.trim() === "") {
    return { ok: false, characters, lines, reason: "must not be blank" };
  }
  return { ok: true, characters, lines };
}

function verifyWritten(target: string, expected: string): string {
  const written = readFileSync(target, "utf8");
  if (written !== expected) {
    throw new Error("verification failed: written file differs from entry");
  }
  return createHash("sha256").update(written, "utf8").digest("hex");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const entry = buildEntry();
  const gate = validateEntry(entry);
  if (!gate.ok) {
    throw new Error(`gate failed: ${gate.reason}`);
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, entry, "utf8");
  const sha256 = verifyWritten(target, entry);
  console.log(
    `gate passes: ${gate.characters} characters, ${gate.lines} line, sha256 ${sha256}`,
  );
}

main();
