// One-Star Review, Written by the Cat
// Writes the entry text to /output/entry.txt.
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 130
// characters, not only white space. Only a valid entry goes before the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. He bought a $400 chair for his back; I got the box. Now I sit on his keyboard on every call.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, REVIEW, "utf8");

// Read back what landed on disk and confirm it is byte-for-byte the review:
// a silent short write or encoding slip must fail loudly, not ship.
const onDisk = readFileSync(OUT, "utf8");
if (onDisk !== REVIEW) {
  console.error("GATE FAIL: /output/entry.txt does not match the review");
  process.exit(1);
}
console.log("Round-trip check: file matches the review exactly");

const chars = [...REVIEW].length;
const words = REVIEW.split(/\s+/).filter(Boolean).length;
console.log(`Wrote ${OUT}`);
console.log(`Review: ${REVIEW}`);
console.log(`Characters: ${chars} (gate: 1-130)`);
console.log(`Words: ${words}`);
if (chars < 1 || chars > 130 || !REVIEW.trim()) {
  console.error("GATE FAIL: entry does not satisfy 1-130 chars, non-blank");
  process.exit(1);
}
console.log("GATE PASS");
