// Indonesia in One Line — u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes a single promotional line (<=280 chars) to /output/entry.txt
// when /output exists, and to ./entry.txt otherwise. Deterministic:
// same output on every run. Node stdlib only; no network, no reads
// outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { existsSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Stand at dawn on Mount Bromo as mist lifts off a sea of sand and the crater smokes at your feet \u2014 then come down for charcoal-grilled sate eaten with your hands. Indonesia is the morning you'll measure every other morning against.";

// The gate allows 1–280 characters of non-whitespace text.
const MAX_CHARS = 280;
if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
  console.error(
    `entry line must be 1–${MAX_CHARS} non-whitespace characters, got ${LINE.length}`,
  );
  process.exit(1);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : ".");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
