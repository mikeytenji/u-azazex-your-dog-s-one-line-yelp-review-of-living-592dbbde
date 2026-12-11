import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "★★★★★ He leaves one warm dent in the sofa and pretends it's his. I take it nightly; he perches on the arm like a gargoyle rather than wake me. Best landlord I've ever trained.";

const count = [...line].length;
if (count < 1 || count > 199) {
  throw new Error(
    "entry.txt must be 1-199 characters, got " + count + " characters",
  );
}
if (line.includes(String.fromCharCode(10)) || line.includes(String.fromCharCode(13))) {
  throw new Error(
    "entry.txt must be exactly one line with no newline characters, got " +
      count +
      " characters",
  );
}
if (line.trim().length === 0) {
  throw new Error(
    "entry.txt must not be whitespace only, got " + count + " characters",
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
