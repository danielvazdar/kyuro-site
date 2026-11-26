#!/usr/bin/env node
/**
 * Proves the 2026-10 language flip moved pages without rewording them.
 *
 *   node scripts/compare-hr-text.mjs <dist-before> <dist-after> [--exclude en/about/,en/contact/]
 *
 * Every `index.html` in the pre-change build is matched to its new home — Croatian `x` → `hr/x`,
 * English `en/x` → `x` — and the visible text of the two `<body>`s is compared after tags,
 * scripts and styles are stripped and whitespace is collapsed. Any page that differs, or that
 * has no counterpart in the new build, is printed and the exit code is 1.
 *
 * Ignored on purpose, because the feature changes them and nothing else:
 *   · the language-switch link (it now shows on one-language pages, linking to the other home);
 *   · on English pages, links to /pricing (no English price list — Daniel, 2026-10-20) and the
 *     footer tagline (rewritten site-wide in the new English copy).
 * Pages rewritten on purpose are passed with --exclude, as before-paths (e.g. `en/about/`).
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const LANG_SWITCH = /<a\b[^>]*data-umami-event="lang-switch"[^>]*>[\s\S]*?<\/a>/g;
const PRICING_LINK = /<li\b[^>]*><a\b[^>]*href="(?:\/en)?\/pricing\/?"[^>]*>[\s\S]*?<\/a><\/li>/g;
const FOOTER_TAGLINE = /<p\b[^>]*class="footer-tagline"[^>]*>[\s\S]*?<\/p>/g;

function usage(message) {
  console.error(`compare-hr-text: ${message}`);
  console.error("usage: node scripts/compare-hr-text.mjs <dist-before> <dist-after> [--exclude a/,b/]");
  process.exit(2);
}

function parseArgs(argv) {
  const positional = [];
  let exclude = new Set();
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--exclude") {
      const list = argv[++i];
      if (!list) usage("--exclude needs a comma-separated list");
      exclude = new Set(list.split(",").map((p) => p.trim().replace(/^\/+/, "")).filter(Boolean));
    } else {
      positional.push(argv[i]);
    }
  }
  if (positional.length !== 2) usage("expected two directories");
  for (const dir of positional) if (!existsSync(dir)) usage(`no such directory: ${dir}`);
  return { before: positional[0], after: positional[1], exclude };
}

/** Every index.html under `root`, as a site path relative to it: "", "about/", "en/work/x/". */
function pagesIn(root) {
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name === "index.html") out.push(relative(root, dir) ? `${relative(root, dir)}/` : "");
    }
  };
  walk(root);
  return out.sort();
}

/** Where a pre-change page lives now, and whether it is an English page. */
function newHome(oldPath) {
  if (oldPath === "en/") return { path: "", english: true };
  if (oldPath.startsWith("en/")) return { path: oldPath.slice(3), english: true };
  return { path: `hr/${oldPath}`, english: false };
}

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };

function visibleText(html, english) {
  const body = (html.match(/<body\b[^>]*>([\s\S]*)<\/body>/) ?? [, html])[1];
  let text = body.replace(LANG_SWITCH, "");
  if (english) text = text.replace(PRICING_LINK, "").replace(FOOTER_TAGLINE, "");
  return text
    .replace(/<script\b[\s\S]*?<\/script>/g, " ")
    .replace(/<style\b[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (e) => ENTITIES[e])
    .replace(/\s+/g, " ")
    .trim();
}

/** The first point two texts part ways, with a little context, so a failure says where. */
function firstDifference(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const from = Math.max(0, i - 40);
  return `before: …${a.slice(from, i + 60)}…\n    after:  …${b.slice(from, i + 60)}…`;
}

const { before, after, exclude } = parseArgs(process.argv.slice(2));
const pages = pagesIn(before).filter((p) => !exclude.has(p));
const failures = [];

for (const oldPath of pages) {
  const { path: newPath, english } = newHome(oldPath);
  const newFile = join(after, newPath, "index.html");
  if (!existsSync(newFile)) {
    failures.push(`/${oldPath} → /${newPath}: missing in the new build`);
    continue;
  }
  const a = visibleText(readFileSync(join(before, oldPath, "index.html"), "utf8"), english);
  const b = visibleText(readFileSync(newFile, "utf8"), english);
  if (a !== b) failures.push(`/${oldPath} → /${newPath}: text differs\n    ${firstDifference(a, b)}`);
}

if (failures.length) {
  console.error(`compare-hr-text: ${failures.length} of ${pages.length} pages differ`);
  for (const f of failures) console.error(`  · ${f}`);
  process.exit(1);
}
console.log(`compare-hr-text: ${pages.length} pages identical in text (${exclude.size} excluded)`);
