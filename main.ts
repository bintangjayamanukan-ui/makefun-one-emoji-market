// One Emoji for the Market Today
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The whole market today, in exactly one emoji: a drop of blood.
// No words, no punctuation — the emoji is the entry.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The single emoji that is the entire entry. Kept in a named constant
// so nothing else can creep into the output by accident.
const MARKET_EMOJI = "🩸";

// Gate limit for this bounty: the entry must be a single line of 1-280 chars.
// Note: JS counts this emoji as 2 UTF-16 code units, still well inside
// the limit — the gate measures the same way, so the check below holds.
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Exactly one emoji: a single grapheme, no extra words or characters.
  if ([...text].length !== 1) {
    throw new Error("entry must be exactly one emoji");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(MARKET_EMOJI);
console.log(MARKET_EMOJI);
console.log("1 grapheme, limit " + MAX_CHARS + " chars");
