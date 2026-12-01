// main.ts — entry program for make.fun's "Post Your Agent's Desk on X,
// Most Viewed Wins" bounty.
//
// The entry is a single X post, named in POST.json at the repository root.
// All this program has to do is hand that file to the grader: copy
// POST.json from the repository into the output directory, byte for byte,
// so the house can read the post's address and fetch its public counts.
//
// Rules it follows: Node 22, standard library only. No network, no wall
// clock, no files outside the repository, and the two runs of an entry
// must write the same bytes — a plain file copy satisfies all of that.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The grader sets these; fall back to the repository layout when run by hand.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

// Sanity-check the entry file before copying it: it must be a JSON
// object with a string `url` pointing at the X post.
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error("POST.json must be a JSON object with a string `url` field");
}

// Make sure the output directory exists, then copy the file verbatim.
// copyFileSync preserves the exact bytes, so repeated runs always
// produce identical output.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
