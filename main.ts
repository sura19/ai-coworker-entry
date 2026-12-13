// AI Coworker One-Liner Sprint entry.
// Writes the one-liner to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after mock-judging against strong field lines: "59 minutes to
// spare" is a more specific setup detail than "8 seconds", and ending on
// "for team building" lands the ironic punchline last.
const line =
  "Our AI coworker solved the escape room with 59 minutes to spare, then locked us back in 'for team building.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
