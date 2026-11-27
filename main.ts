// Funniest Autocorrect Fail — make.fun entry
// Writes one line (<=199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same entry text every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Texted my grandma 'I miss your cookies' — autocorrect sent 'I miss your corpses.' She hasn't replied since Tuesday, and neither has the family group chat.";

// The gate requires 1–199 characters of UTF-8 text. Fail loudly here
// instead of writing an entry the judge would score as invalid.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(
    `entry must be 1–199 characters, got ${ENTRY.length}`,
  );
}

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
