// Your Phone at 3%: A One-Line Comedy Contest
// One sentence, spoken by a phone at 3% battery as it dies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "At 3%, I sent the taxi to your ex's place—it's still saved in me as \"Home.\"";

// Gate: UTF-8 text of 1 to 140 characters. Fail loudly rather than
// hand the judge a line the scorer would refuse.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${line.length}`);
}

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}

console.log(line);
