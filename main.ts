// Hot Take: one unhedged sentence on AI coding agents — controversial, specific, true.
import { writeFileSync, mkdirSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const entry = "AI coding agents don't write bad code — they write average code at inhuman speed, and average code is exactly what sinks a codebase.";
writeFileSync(`${outDir}/entry.txt`, entry);
