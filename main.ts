import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "★★★★★ He leaves one warm dent in the sofa and pretends it's his. I take it nightly; he perches on the arm like a gargoyle rather than wake me. Best landlord I've ever trained.";

const count = [...line].length;
if (count < 1 || count > 199) {
  throw new Error("entry.txt length out of range 1-199: " + count);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
