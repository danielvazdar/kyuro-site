/**
 * Where the site's words live, in one place.
 *
 * Both halves of the round-trip read this: the exporter turns it into review files, the
 * importer uses it to find the file and the current value behind each key. Keeping it
 * here is the point — an index that existed twice would drift, and a drifted index means
 * the importer writing a new sentence into the wrong file.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import {
  BODY_KEY,
  flatten,
  isPlaceable,
  isProse,
  MACHINE_KEYS,
  repeatIndex,
  splitFrontmatter,
} from "./copy-lib.mjs";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const COLLECTIONS = ["work", "industries", "platforms", "capabilities"];

/** Load a TypeScript module — Node 22 strips the types, so there is no build step. */
async function loadTs(relative) {
  return import(new URL(`../${relative}`, import.meta.url).href);
}

/** Every markdown file of one collection and language, one section each. */
function collectionSections(collection, lang) {
  const dir = join(ROOT, "src", "content", collection, lang);
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const path = join(dir, file);
      const { frontmatter, body } = splitFrontmatter(path);
      const prefix = `content.${collection}.${lang}.${slug}`;
      const entries = flatten(load(frontmatter) ?? {}, prefix);
      if (isProse(body)) entries.set(prefix + BODY_KEY, body.trim());
      return { title: `${collection}/${lang}/${file}`, file: path, entries };
    });
}

/**
 * The review sections for one language, in reading order: the dictionary first (it is
 * most of the site), then the survey, then the content collections.
 */
export async function sectionsFor(lang) {
  const { hr } = await loadTs("src/i18n/hr.ts");
  const { en } = await loadTs("src/i18n/en.ts");
  const dictionary = lang === "hr" ? hr : en;

  const sections = [
    {
      title: `src/i18n/${lang}.ts`,
      file: join(ROOT, "src", "i18n", `${lang}.ts`),
      entries: flatten(dictionary, `i18n.${lang}`),
    },
  ];

  // The survey is Croatian only by design, so it never appears in the English deck.
  if (lang === "hr") {
    const survey = await loadTs("src/survey/copy.ts");
    const entries = new Map();
    for (const [name, value] of Object.entries(survey)) {
      if (MACHINE_KEYS.has(name) || typeof value === "number") continue;
      for (const [key, text] of flatten(value, `survey.${name}`)) entries.set(key, text);
    }
    sections.push({
      title: "src/survey/copy.ts — /anketa",
      file: join(ROOT, "src", "survey", "copy.ts"),
      entries,
    });
  }

  for (const collection of COLLECTIONS) sections.push(...collectionSections(collection, lang));
  return sections.map(dropUnplaceable);
}

/**
 * Drop strings that exist at runtime but not in the source text — `errorShortDescription`
 * is built from a template literal around MIN_DESCRIPTION_CHARS, so there is no sentence
 * in copy.ts to swap. Exporting one would invite an edit that silently never applies,
 * which is worse than not offering it: the reviewer would believe the site had changed.
 */
function dropUnplaceable(section) {
  const text = readFileSync(section.file, "utf8");
  const repeats = repeatIndex(section.entries);
  const entries = new Map();
  const skipped = [];
  for (const [key, value] of section.entries) {
    const { ordinal, total } = repeats.get(key) ?? { ordinal: 0, total: 1 };
    if (key.endsWith(BODY_KEY) || isPlaceable(text, key, value, ordinal, total)) {
      entries.set(key, value);
    } else {
      skipped.push(key);
    }
  }
  return { ...section, entries, repeats, skipped };
}

/** key -> { file, value, ordinal, total } across both languages. The importer's table. */
export async function buildIndex() {
  const index = new Map();
  for (const lang of ["hr", "en"]) {
    for (const section of await sectionsFor(lang)) {
      for (const [key, value] of section.entries) {
        const { ordinal, total } = section.repeats?.get(key) ?? { ordinal: 0, total: 1 };
        index.set(key, { file: section.file, value, ordinal, total });
      }
    }
  }
  return index;
}

/** Everything the export could not offer for review, so it is never silently absent. */
export async function unplaceable(lang) {
  return (await sectionsFor(lang)).flatMap((s) => s.skipped ?? []);
}
