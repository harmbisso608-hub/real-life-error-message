import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Funniest Error Message for Real Life Wins.
//
// The hex code is the quiet punchline: 0x4C415445 spells LATE in
// ASCII, which is exactly the status of laundry that finished
// three business days ago and still sits unfolded.
const message =
  "ERROR 0x4C415445: Adulting failed because the laundry completed three business days ago and still has not been folded.";

const charLimit = 180;
const wordLimit = 25;

function checkMessage(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > charLimit) {
    throw new Error(`message is ${chars} chars, gate allows ${charLimit}`);
  }
  if (words > wordLimit) {
    throw new Error(`message is ${words} words, brief allows ${wordLimit}`);
  }
  if (text.includes("\n")) {
    throw new Error("an error message reports on one line");
  }
  if (!/^ERROR 0x[0-9A-F]+:/.test(text)) {
    // The brief wants an error code up front; keep the format.
    throw new Error("message must open with ERROR and a hex code");
  }
  return { chars, words };
}

const stats = checkMessage(message);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

// Read back and demand an exact match before reporting success.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== message) {
  throw new Error("entry.txt does not hold the error message verbatim");
}

console.log(message);
console.log(
  `ok: ${stats.chars}/${charLimit} chars, ${stats.words}/${wordLimit} words`,
);
