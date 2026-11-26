/**
 * Shared pieces for the copy round-trip (`npm run copy:export` / `copy:import`).
 *
 * The point of the round-trip: every word on kyuro.tech goes out into ONE file that a
 * person (or ChatGPT) can rewrite end to end, and comes back into the source files
 * without anyone re-typing it key by key.
 *
 * The safety rule that makes it safe: **import never regenerates a source file.** It
 * finds the exact old string in the file and swaps it for the new one, and refuses when
 * that old string is not found exactly once. So a mangled review file can leave entries
 * unapplied — it can never scramble hr.ts or rewrite a frontmatter block.
 */

import { readFileSync } from "node:fs";

/** The delimiter that separates entries. Deliberately loud so an editor won't eat it. */
export const KEY_LINE = /^=== ([^=]+?) ===$/;

/** The section header the exporter writes between files. Five hashes so a markdown
 *  body's own headings (one to three) can never be mistaken for one. */
export const SECTION_LINE = /^##### \S/;

/**
 * Keys whose values are machine contracts, not words, and must never reach the review
 * file. `value` is the survey slug the API validates against — a rewritten label is
 * free, a rewritten slug rewrites already-stored answers. The rest are ids, enums and
 * asset basenames that happen to be typed as strings.
 */
export const MACHINE_KEYS = new Set([
  "value",
  "key",
  "groupKey",
  "asset",
  "tone",
  "slug",
  "order",
  "featured",
  "stack",
  "time",
  "minutes",
]);

/** A string worth reviewing: has a letter, and isn't a bare token like "n8n" or "24/day". */
export function isProse(value) {
  return typeof value === "string" && /\p{L}/u.test(value) && value.trim().length > 1;
}

/**
 * Flatten a nested copy object into `path -> string` pairs, skipping machine keys.
 * Arrays are walked by index, so `pricingPage.plans.1.desc` is a stable address.
 */
export function flatten(node, prefix = "", out = new Map()) {
  if (Array.isArray(node)) {
    node.forEach((child, i) => flatten(child, prefix ? `${prefix}.${i}` : String(i), out));
    return out;
  }
  if (node && typeof node === "object") {
    for (const [key, child] of Object.entries(node)) {
      if (MACHINE_KEYS.has(key)) continue;
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
    return out;
  }
  if (isProse(node)) out.set(prefix, node);
  return out;
}

/**
 * The address of a markdown file's body. A `#` because frontmatter can legitimately
 * hold a field called `body` — `closing.body` on every platform page does — and a
 * `.body` suffix test would have mistaken that paragraph for the whole document and
 * overwritten the article with it.
 */
export const BODY_KEY = "#body";

/** Render entries as the review format. `sections` is [{ title, entries: Map }]. */
export function render(header, sections) {
  const parts = [header.trimEnd(), ""];
  for (const section of sections) {
    if (section.entries.size === 0) continue;
    // NB: no whitespace normalising anywhere below. A markdown body round-trips
    // through this file, and collapsing its blank lines would silently reflow the
    // article — the kind of edit nobody made and nobody reviews.
    parts.push("", `##### ${section.title}`, "");
    for (const [key, value] of section.entries) {
      parts.push(`=== ${key} ===`, value, "");
    }
  }
  return parts.join("\n") + "\n";
}

/**
 * Parse a review file back into `key -> string`. Text outside entries is ignored.
 *
 * A section header ends the entry above it as surely as the next key does — without
 * that, the last string of every section came back with "##### work/hr/foo.md" glued
 * to its tail, and every one of them looked like an edit the reviewer had made.
 */
export function parse(text) {
  const entries = new Map();
  let key = null;
  let buffer = [];
  const flush = () => {
    if (key !== null) entries.set(key, buffer.join("\n").trim());
    key = null;
    buffer = [];
  };
  for (const line of text.split(/\r?\n/)) {
    const match = KEY_LINE.exec(line.trim());
    if (match) {
      flush();
      key = match[1].trim();
    } else if (SECTION_LINE.test(line)) {
      flush();
    } else if (key !== null) {
      buffer.push(line);
    }
  }
  flush();
  return entries;
}

/**
 * Every way one string might be written in a source file, narrowest first.
 *
 * The narrow forms carry the field name (`bookCall: "…"`), which is what makes a
 * repeated string placeable at all: "Dogovorite razgovor" is the nav label AND a
 * button, so the bare text appears more than once and on its own would be ambiguous.
 */
function needles(key, oldValue, newValue) {
  const field = key.split(".").pop();
  const oldJson = JSON.stringify(oldValue);
  const newJson = JSON.stringify(newValue);
  return [
    [`${field}: ${oldJson}`, `${field}: ${newJson}`], // dictionary / frontmatter field
    [`- ${oldJson}`, `- ${newJson}`], // YAML list item
    [oldJson, newJson], // quoted, anywhere
    [oldValue, newValue], // unquoted YAML scalar
  ];
}

/** Every index at which `needle` occurs in `text`, in order. */
function occurrences(text, needle) {
  const found = [];
  for (let i = text.indexOf(needle); i !== -1; i = text.indexOf(needle, i + needle.length)) {
    found.push(i);
  }
  return found;
}

/**
 * Replace one exact string inside a source file's text.
 *
 * `ordinal` disambiguates repeats: the site says "Dogovorite besplatan razgovor" on six
 * buttons, so no needle can be unique, and treating that as unplaceable dropped the
 * site's primary call to action out of the review entirely. When the number of repeated
 * KEYS matches the number of occurrences in the file, the nth key is the nth occurrence
 * — the dictionaries are object literals, so flatten order is file order.
 *
 * Returns an error when the string cannot be placed. The caller reports it rather than
 * guessing: a wrong sentence in the right file is the hardest kind of edit to notice.
 */
export function replaceOnce(text, key, oldValue, newValue, ordinal = 0, total = 1) {
  for (const [needle, replacement] of needles(key, oldValue, newValue)) {
    const at = occurrences(text, needle);
    if (at.length === 0) continue;
    if (at.length === 1 && total === 1) {
      return { text: text.slice(0, at[0]) + replacement + text.slice(at[0] + needle.length) };
    }
    // Only trust position when the counts agree exactly. They disagree when the same
    // sentence also appears in a comment, and then an off-by-one would edit prose that
    // no key owns.
    if (at.length === total) {
      const i = at[ordinal];
      return { text: text.slice(0, i) + replacement + text.slice(i + needle.length) };
    }
  }
  return { error: text.includes(oldValue) ? "ambiguous" : "not found" };
}

/** Can this exact string be found in its file at all? Computed strings cannot. */
export function isPlaceable(text, key, value, ordinal = 0, total = 1) {
  return !replaceOnce(text, key, value, value, ordinal, total).error;
}

/** key -> {ordinal, total} for repeated values, so both halves count the same way. */
export function repeatIndex(entries) {
  const byValue = new Map();
  for (const [key, value] of entries) {
    const list = byValue.get(value) ?? [];
    list.push(key);
    byValue.set(value, list);
  }
  const index = new Map();
  for (const keys of byValue.values()) {
    keys.forEach((key, i) => index.set(key, { ordinal: i, total: keys.length }));
  }
  return index;
}

/** Split a markdown file into its frontmatter block and its body. */
export function splitFrontmatter(path) {
  const raw = readFileSync(path, "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { raw, frontmatter: "", body: raw, bodyOffset: 0 };
  return {
    raw,
    frontmatter: match[1],
    body: raw.slice(match[0].length),
    bodyOffset: match[0].length,
  };
}
