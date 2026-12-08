// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line to /output/entry.txt.
//
// The line targets the broken verification loop: coding agents that declare
// a task done without ever watching the checks pass. It names the exact
// behaviour (tests + lint + typecheck green in one run, paste the last line
// of each command's output, name what could not be verified) so a working
// engineer can paste it into a system prompt or CLAUDE.md unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Never say done until tests, lint, and typecheck all pass in one run: paste the last line of each command output, and name what you could not verify instead of claiming it works.";

// The gate allows 1-200 UTF-8 characters, not only whitespace. Validate the
// line structurally before touching the filesystem, so a bad string can
// never produce a bad entry: in range, a single line, no stray whitespace,
// and exactly one sentence (one terminal period, no other sentence ends),
// because the bounty asks for one sentence, not a paragraph.
// Verified length of LINE below: 177 characters.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (!/^[^.!?]*[.]$/.test(line)) {
    throw new Error("line must be exactly one sentence ending with a period");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
