import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Grandma's text: gentle mischief, a $20 bingo debt, and a smile as payment.
const line =
  "Dear, I hid your father's dentures in the freezer again. He owes me $20 from bingo and has to smile to collect.";

if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry.txt must be 1-120 characters, got ${line.length}`);
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
