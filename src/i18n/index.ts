import type { Copy } from "./types";
import { hr } from "./hr";
import { en } from "./en";

/**
 * Language plumbing for kyuro.tech.
 *
 * English is the default and lives at the root (`/`, `/work/...`); Croatian lives
 * under `/hr/`, unchanged from when it was the root (Daniel, 2026-10-19: Kyuro is a
 * general studio and sells in English first). Old Croatian and `/en/` URLs reach their
 * new home through the 301s in deploy/nginx-kyuro.tech-redirects.conf.
 */

export const DEFAULT_LANG = "en" as const;
export const LANGS = ["en", "hr"] as const;

export type Lang = (typeof LANGS)[number];

/** The `lang` attribute and hreflang code for each language. */
export const HTML_LANG: Readonly<Record<Lang, string>> = {
  hr: "hr-HR",
  en: "en",
};

const COPY: Readonly<Record<Lang, Copy>> = { hr, en };

/**
 * Collect every leaf path in a copy object, e.g. "home.pricing.tiers.0.amount".
 * Arrays are walked by index so a missing fourth pricing tier is a missing path.
 */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

/**
 * Fail the build if the two languages don't describe exactly the same site.
 *
 * The types in types.ts already say this, but this project has no typechecker in its
 * build (`astro build` strips types without checking them, and @astrojs/check is not
 * installed), so the type alone is a promise nothing enforces. A missing Croatian
 * string would otherwise render as `undefined` on a live page — or worse, an empty
 * heading nobody notices. This runs at build time, once, and stops the build instead.
 */
function assertSameShape(): void {
  const shapes = LANGS.map((lang) => ({ lang, paths: new Set(leafPaths(COPY[lang])) }));
  const [first, ...rest] = shapes;
  for (const other of rest) {
    const missing = [...first.paths].filter((p) => !other.paths.has(p));
    const extra = [...other.paths].filter((p) => !first.paths.has(p));
    if (missing.length || extra.length) {
      const detail = [
        missing.length ? `missing from ${other.lang}.ts: ${missing.join(", ")}` : "",
        extra.length ? `missing from ${first.lang}.ts: ${extra.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join(" | ");
      throw new Error(`i18n copy mismatch between ${first.lang}.ts and ${other.lang}.ts — ${detail}`);
    }
  }
}

assertSameShape();

function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/**
 * Which language a URL is asking for. `/hr/anything` is Croatian; everything else is
 * English, including `/`. Unknown prefixes are English rather than a 404, because a
 * mistyped locale should still show the default site.
 */
export function getLang(url: URL): Lang {
  const first = url.pathname.split("/").filter(Boolean)[0] ?? "";
  return isLang(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
}

/** The copy for a language. Typed so a missing key fails the build, never falls back silently. */
export function useCopy(lang: Lang): Copy {
  return COPY[lang];
}

const HTML_ESCAPES: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

/**
 * Render `*a word*` as italics, for use with `set:html`.
 *
 * The copy files hold no markup by rule — that rule is what lets anyone rewrite them
 * without being able to break the layout, and it is why the whole site's text can go
 * out to a reviewer as plain text. One asterisk pair is a marker, not markup: the
 * string stays readable and safe to edit, and only this function turns it into a tag.
 *
 * Everything is escaped BEFORE the marker is expanded, so a stray `<` in copy can never
 * become an element — the only tag this can ever emit is `<em>`.
 */
export function withEmphasis(text: string): string {
  return text
    .replace(/[&<>"]/g, (char) => HTML_ESCAPES[char] ?? char)
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/**
 * Turn a language-neutral path into a real one: `path("/work/", "hr")` → `/hr/work/`,
 * and the same call with "en" → `/work/`. Always pass paths through here rather than
 * hardcoding, or an English page will link back into the Croatian site.
 */
export function path(pathname: string, lang: Lang): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return lang === DEFAULT_LANG ? clean : `/${lang}${clean}`;
}

/** The same page in the other language — for the header's language switch. */
export function otherLang(lang: Lang): Lang {
  return lang === "hr" ? "en" : "hr";
}

/**
 * Every language version of one page, for `<link rel="alternate" hreflang>`. Search
 * engines need this to understand the two versions are the same page, not duplicates.
 */
export function alternates(pathname: string): ReadonlyArray<{ lang: Lang; href: string }> {
  const neutral = stripLang(pathname);
  return LANGS.map((lang) => ({ lang, href: path(neutral, lang) }));
}

/** Remove a leading `/hr` so a path can be re-localised. */
export function stripLang(pathname: string): string {
  for (const lang of LANGS) {
    if (lang === DEFAULT_LANG) continue;
    if (pathname === `/${lang}`) return "/";
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname;
}

/**
 * Case studies live in language folders — src/content/work/hr/… and /en/… — so the
 * collection ids arrive prefixed, e.g. "hr/autonomous-newsroom". These two helpers
 * are the only place that prefix is understood.
 *
 * Why folders rather than one set of files with a `lang` field: the English and
 * Croatian case studies are genuinely different documents, and keeping them apart
 * means a Croatian rewrite can never overwrite the English one.
 */
export function isEntryFor(id: string, lang: Lang): boolean {
  return id.startsWith(`${lang}/`);
}

/** "hr/autonomous-newsroom" → "autonomous-newsroom". The URL slug is language-neutral. */
export function entrySlug(id: string): string {
  const cut = id.indexOf("/");
  return cut === -1 ? id : id.slice(cut + 1);
}

export type { Copy } from "./types";
