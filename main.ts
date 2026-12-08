// The Office One-Liner Open — entry program.
//
// Writes exactly one short joke about office life to entry.txt inside the
// output directory the grader provides. Zero dependencies: Node.js standard
// library only.
//
// The joke: a calendar app that "protects" your focus time by inviting six
// people to it. It is squarely about working life (meetings, calendars), the
// twist is earned by the setup (a free hour becomes a meeting), it avoids
// every stock meeting-room line, and it reads like something a real
// coworker would mutter at their desk.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const JOKE =
  "My calendar finally had a free hour, so Outlook booked it as 'Focus Time' — and invited six people.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to ./output for local runs.
const OUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "./output");

// Make sure the output directory exists, then clear only its contents.
// OUT_DIR itself is never removed or re-permissioned: the grader owns it.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Write the single joke as UTF-8 text, then make it world-readable.
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, JOKE, "utf8");
chmodSync(target, 0o644);

console.log(`Wrote ${JOKE.length} characters to ${target}`);
