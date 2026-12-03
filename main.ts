import * as fs from "node:fs";
import * as path from "node:path";

// Single-line human warning label kept within 25 words and 180 characters.
const WARNING_LABEL: string =
  "WARNING: Retains every awkward goodbye for decades of 2:00 AM playback, yet forgets why it walked into the kitchen.";

function writeEntry(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });

  const outputPath: string = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outputPath, `${WARNING_LABEL}\n`, "utf8");
}

writeEntry();
