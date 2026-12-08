import { writeFileSync, mkdirSync } from "node:fs";

// Entry gate: /output/entry.txt must be 1-180 characters, so this one line is kept at 93.
const ENTRY = "Production is down because I deployed a 'tiny fix' at 4:59pm, and the tiny fix had opinions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n", "utf8");
process.stdout.write(ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n");
