/**
 * `npm run copy:import` — read the reviewed decks back into the source files.
 *
 * Dry run by default: it prints what would change and touches nothing. Pass `--apply`
 * to write. That order is deliberate — a copy pass is the one moment when every string
 * on the site is in play at once, and "show me first" costs one command.
 *
 *   npm run copy:import              # show the diff
 *   npm run copy:import -- --apply   # write it
 *   npm run copy:import -- --apply copy-review/hr-02.txt
 *
 * It never regenerates a file. Each change is an exact swap of the old string for the
 * new one, and anything it cannot place exactly once is reported and left alone — so a
 * half-returned or reformatted deck loses nothing but the entries it mangled.
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { BODY_KEY, parse, replaceOnce } from "./copy-lib.mjs";
import { ROOT, buildIndex } from "./copy-sources.mjs";

const OUT_DIR = join(ROOT, "copy-review");

function reviewFiles(args) {
  const named = args.filter((a) => !a.startsWith("--"));
  if (named.length > 0) return named;
  return readdirSync(OUT_DIR)
    .filter((f) => f.endsWith(".txt") && !f.includes("readonly"))
    .sort()
    .map((f) => join(OUT_DIR, f));
}

/**
 * Markdown bodies are not a quoted literal anywhere — swap everything after the
 * frontmatter.
 *
 * Takes the CURRENT text rather than re-reading the file: the same file's frontmatter
 * fields are usually edited first, and re-reading from disk silently discarded all of
 * them. Every case study lost its rewritten title, summary and stat labels that way,
 * and the run reported success.
 */
function replaceBody(current, newBody) {
  const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(current);
  if (!match) return { error: "no frontmatter" };
  return { text: current.slice(0, match[0].length) + newBody.trimEnd() + "\n" };
}

async function main() {
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  /**
   * Hold back keys whose source has moved on since the deck was exported. Without it a
   * reviewer's file, correct on the day it was made, quietly reverts every later fix —
   * which is how "Radi uzivo" nearly went back over a drawing that is not live footage.
   */
  const skip = args
    .filter((a) => a.startsWith("--skip="))
    .flatMap((a) => a.slice("--skip=".length).split(","))
    .filter(Boolean);
  const index = await buildIndex();

  const edits = new Map(); // file -> text
  const changed = [];
  const problems = [];
  let seen = 0;
  let identical = 0;
  let held = 0;

  for (const file of reviewFiles(args)) {
    for (const [key, value] of parse(readFileSync(file, "utf8"))) {
      seen += 1;
      if (skip.some((prefix) => key === prefix || key.startsWith(prefix + "."))) {
        held += 1;
        continue;
      }
      const source = index.get(key);
      if (!source) {
        problems.push([key, "unknown key — not in the site's copy"]);
        continue;
      }
      if (value === source.value) {
        identical += 1;
        continue;
      }
      if (value === "") {
        problems.push([key, "empty — refusing to blank a live string"]);
        continue;
      }

      const current = edits.get(source.file) ?? readFileSync(source.file, "utf8");
      const result = key.endsWith(BODY_KEY)
        ? replaceBody(current, value)
        : replaceOnce(current, key, source.value, value, source.ordinal, source.total);
      if (result.error) {
        problems.push([key, `${result.error} in ${relative(ROOT, source.file)}`]);
        continue;
      }
      edits.set(source.file, result.text);
      changed.push([key, source.value, value, source.file]);
    }
  }

  for (const [key, before, after] of changed) {
    console.log(`\n  ${key}`);
    console.log(`  - ${before}`);
    console.log(`  + ${after}`);
  }

  if (problems.length > 0) {
    console.log(`\n${"-".repeat(70)}\nNOT APPLIED (${problems.length}):`);
    for (const [key, why] of problems) console.log(`  ${key} — ${why}`);
  }

  console.log(
    `\n${"-".repeat(70)}\n${seen} entries read · ${identical} unchanged · ` +
      `${changed.length} rewritten · ${held} held back · ${problems.length} skipped`,
  );

  if (!apply) {
    console.log("\nDry run — nothing written. Re-run with --apply to write these.");
    return;
  }
  for (const [file, text] of edits) {
    writeFileSync(file, text);
    console.log(`wrote ${relative(ROOT, file)}`);
  }
  if (edits.size > 0) console.log("\nNow run `npm run build` — the i18n shape check runs there.");
}

await main();
