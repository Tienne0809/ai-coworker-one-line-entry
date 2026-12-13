import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes one funny line about working with
// an AI coworker to /output/entry.txt, falling back to ./output/entry.txt
// when /output is not writable (local runs). No input, no network,
// no randomness.
const entry = `My AI coworker is always green on Slack, replies instantly, and still made me the bottleneck of our two-person team.`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
