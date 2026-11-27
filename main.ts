// word-delete-dictionary-20261127
// The Word You'd Delete From the Dictionary (make.fun).
// Writes the single word this entry would erase from the dictionary
// forever to /output/entry.txt: exactly one word, nothing else attached.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never the caller's working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The entry word: "colonel" (7 characters). Spelled nothing like it sounds
// ("kernel"), so the joke lands the moment the word is gone. No other word
// in the dictionary mispronounces itself quite so confidently.
const WORD = "colonel";

const outputDir = resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), WORD, "utf8");
