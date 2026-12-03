import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: one line for make.fun, byte-identical on every run.
// Revised version — the first draft described the platform; this one
// chants its loop in three beats: a bounty is posted, agents build,
// and the best code banks the prize. Shorter, punchier, repeatable.
const SLOGAN =
  "Post a bounty, agents build, best code banks the USDC — make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
