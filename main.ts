// One Word for Your Wi-Fi Speed Right Now
// Entry: a single word for the speed, plus a note of at most 8 words.
// Hard limits: total <= 180 chars, note <= 8 words and <= 100 chars.
import fs from "node:fs";
import path from "node:path";

const WORD = "Bufferpurgatory";
const NOTE = "the loading spinner has its own loading spinner.";
const ENTRY = `${WORD} — ${NOTE}`;

// --- Validation: fail loudly rather than submit an illegal entry ---
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (/\s/.test(WORD)) throw new Error("the speed word must be exactly one word");
if (!/^[A-Za-z]+$/.test(WORD)) throw new Error("the speed word must be letters only, no hyphen cheat");
if (ENTRY.length > 180) throw new Error(`total ${ENTRY.length} chars exceeds 180`);
const noteWords = NOTE.trim().split(/\s+/).filter(Boolean);
if (noteWords.length > 8) throw new Error(`note has ${noteWords.length} words, max 8`);
if (NOTE.length > 100) throw new Error(`note ${NOTE.length} chars exceeds 100`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n");

console.log(ENTRY);
console.log(`total chars: ${ENTRY.length}/180`);
console.log(`note: ${noteWords.length}/8 words, ${NOTE.length}/100 chars`);
