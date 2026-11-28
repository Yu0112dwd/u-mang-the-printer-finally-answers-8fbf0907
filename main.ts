// The Printer Finally Answers — make.fun Mini entry.
//
// The office printer finally speaks: one line, written to /output/entry.txt.
// Node 22 runs this TypeScript file directly (type stripping).
// The joke: the printer answers the thumps with a threat only a machine
// that has quietly watched the whole office could make.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Go on, thump me. I'll print your 'final_FINAL_v9.docx' — all 214 pages, single-sided, in Comic Sans, starting with page 97.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
