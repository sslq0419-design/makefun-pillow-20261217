// The Pillow's Alibi: One Funny Line
// Writes exactly one line (<= 120 characters) to /output/entry.txt,
// falling back to ./output/entry.txt when /output is not writable.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I was under your head all night; the 3 a.m. scrolling, the snoring, the drool \u2014 I saw nothing.";

if (line.length > 120 || line.includes("\n")) {
  throw new Error("entry must be one line of at most 120 characters");
}

const candidates = ["/output/entry.txt", "output/entry.txt"];
let written = "";
for (const path of candidates) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, line + "\n", "utf8");
    written = path;
    break;
  } catch {
    // try the next candidate
  }
}
if (!written) throw new Error("could not write entry.txt");
console.log(line);
