#!/usr/bin/env node
/**
 * Output check for the built site — run after `npm run build`, in CI and by hand:
 *
 *   node scripts/check-routes.mjs [dist]
 *
 * English is the root and Croatian lives under /hr/ (2026-10-20). Old Croatian-only and /en/
 * URLs only work through the nginx 301s, so a link the site itself prints to one of them is a
 * redirect at best and a 404 wherever the snippet is missing. This fails the build on:
 *   · the wrong layout (an en/ directory, a missing /hr/, the wrong <html lang>);
 *   · any href to /en/… or to a root Croatian-only path, or any internal href with no file;
 *   · an English "book a call" button that leads into the Croatian site;
 *   · hreflang / canonical / language-switch drift on a fixed sample of pages;
 *   · a sitemap that lists /en/, /hr/anketa/, a missing page, or no language alternates;
 *   · a price on an English page (€, EUR/euro, $ or £ amounts, JSON-LD offers, "Blueprint"),
 *     or a Cal.com link on a Croatian page.
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = process.argv[2] ?? "dist";
const ORIGIN = "https://kyuro.tech";

// Root paths that exist only under /hr/ now. Printing one is printing a redirect.
const CROATIAN_ONLY = ["anketa", "po-mjeri", "sidrena-cijena", "razgovor", "ponuda", "povezivanje"];
// No English price list (Daniel, 2026-10-20): /pricing is a 301 to the home FAQ.
const GONE_AT_ROOT = [...CROATIAN_ONLY, "pricing"];

// Pages that exist in both languages: neutral path → both must point at each other.
const PAIRED = ["/", "/about/", "/contact/", "/usluge/", "/work/", "/work/ad-attribution/", "/za/", "/platforme/", "/privacy/", "/terms/"];
// One-language pages: no hreflang, and the language switch goes to the other home. (The bare
// ad landings — anketa, po-mjeri, sidrena-cijena, ponuda — have no nav and so no switch.)
const UNPAIRED = [
  { page: "/hr/razgovor/", switchTo: "/" },
  { page: "/hr/povezivanje/", switchTo: "/" },
  { page: "/hr/povezivanje/eposlovanje-pantheon/", switchTo: "/" },
  { page: "/hr/pricing/", switchTo: "/" },
  { page: "/404.html", switchTo: "/hr/" },
];

const failures = [];
const fail = (message) => failures.push(message);

if (!existsSync(join(DIST, "index.html"))) {
  console.error(`check-routes: no build at ${DIST}/ — run npm run build first`);
  process.exit(2);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

/** "/about/" → dist/about/index.html, "/404.html" → dist/404.html. */
function fileFor(page) {
  return page.endsWith(".html") ? join(DIST, page) : join(DIST, page, "index.html");
}

function read(page) {
  const file = fileFor(page);
  if (!existsSync(file)) {
    fail(`${page}: not in the build`);
    return "";
  }
  return readFileSync(file, "utf8");
}

/** Does a site path resolve to a file nginx would serve (try_files $uri $uri/)? */
function resolves(sitePath) {
  const clean = decodeURIComponent(sitePath);
  const target = join(DIST, clean);
  if (clean.endsWith("/")) return existsSync(join(target, "index.html"));
  if (existsSync(target) && statSync(target).isFile()) return true;
  return existsSync(join(target, "index.html"));
}

// ── 1. layout ─────────────────────────────────────────────────────────────────────────────
if (existsSync(join(DIST, "en"))) fail("dist/en/ exists — English belongs at the root");
for (const name of GONE_AT_ROOT) {
  if (existsSync(join(DIST, name))) fail(`dist/${name}/ exists at the root — it belongs under /hr/ or nowhere`);
}
const langOf = (html) => (html.match(/<html\b[^>]*\blang="([^"]*)"/) ?? [])[1];
if (langOf(read("/")) !== "en") fail(`/: <html lang="${langOf(read("/"))}">, expected "en"`);
if (langOf(read("/hr/")) !== "hr-HR") fail(`/hr/: <html lang="${langOf(read("/hr/"))}">, expected "hr-HR"`);
if (langOf(read("/404.html")) !== "en") fail("/404.html is not English");

// ── 2. every href ─────────────────────────────────────────────────────────────────────────
const forbidden = new RegExp(`^/(?:en(?:/|$)|(?:${GONE_AT_ROOT.join("|")})(?:/|$))`);
let hrefCount = 0;
for (const file of htmlFiles(DIST)) {
  const page = `/${relative(DIST, file)}`;
  let html = readFileSync(file, "utf8");
  // The 404's canonical says /404/ — not a link anyone follows, and outside this check's job.
  if (page === "/404.html") html = html.replace(/<link rel="canonical"[^>]*>/, "");
  for (const [, raw] of html.matchAll(/\bhref="([^"]*)"/g)) {
    let href = raw.replaceAll("&amp;", "&");
    if (href.startsWith(ORIGIN)) href = href.slice(ORIGIN.length) || "/";
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const sitePath = href.split(/[?#]/)[0];
    hrefCount++;
    if (forbidden.test(sitePath)) fail(`${page}: links to ${href}, which only exists as a redirect now`);
    else if (!resolves(sitePath)) fail(`${page}: links to ${href}, which is not in the build`);
  }
  // English "book a call" buttons go to the English contact page, never the Croatian form
  // (callUrl in config.ts, Daniel 2026-10-20).
  if (!page.startsWith("/hr/")) {
    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*data-umami-event="cta-call"/g)) {
      if (href.startsWith("/hr/")) fail(`${page}: English call button leads to the Croatian ${href}`);
    }
  }
}

// ── 3. hreflang, canonical, language switch ───────────────────────────────────────────────
const canonicalOf = (html) => (html.match(/<link rel="canonical" href="([^"]*)"/) ?? [])[1];
const hreflangsOf = (html) =>
  Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const switchOf = (html) => (html.match(/<a href="([^"]*)"[^>]*data-umami-event="lang-switch"/) ?? [])[1];

for (const neutral of PAIRED) {
  const en = neutral;
  const hr = `/hr${neutral}`;
  const want = { en: `${ORIGIN}${en}`, "hr-HR": `${ORIGIN}${hr}`, "x-default": `${ORIGIN}${en}` };
  for (const [page, twin] of [[en, hr], [hr, en]]) {
    const html = read(page);
    if (!html) continue;
    if (canonicalOf(html) !== `${ORIGIN}${page}`) fail(`${page}: canonical ${canonicalOf(html)}, expected ${ORIGIN}${page}`);
    const got = hreflangsOf(html);
    for (const [code, href] of Object.entries(want)) {
      if (got[code] !== href) fail(`${page}: hreflang ${code} → ${got[code]}, expected ${href}`);
    }
    if (switchOf(html) !== twin) fail(`${page}: language switch → ${switchOf(html)}, expected ${twin}`);
  }
}
for (const { page, switchTo } of UNPAIRED) {
  const html = read(page);
  if (!html) continue;
  const got = Object.keys(hreflangsOf(html));
  if (got.length) fail(`${page}: one-language page carries hreflang ${got.join(", ")}`);
  if (switchOf(html) !== switchTo) fail(`${page}: language switch → ${switchOf(html)}, expected ${switchTo}`);
}
if (!/<meta name="robots" content="noindex/.test(read("/hr/anketa/"))) fail("/hr/anketa/: lost its noindex");

// ── 4. sitemap ────────────────────────────────────────────────────────────────────────────
const sitemap = existsSync(join(DIST, "sitemap-0.xml")) ? readFileSync(join(DIST, "sitemap-0.xml"), "utf8") : "";
if (!sitemap) fail("sitemap-0.xml is missing");
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].slice(ORIGIN.length) || "/");
for (const loc of locs) {
  if (/^\/en(?:\/|$)/.test(loc)) fail(`sitemap lists ${loc}`);
  if (/^\/hr\/anketa\/?$/.test(loc)) fail("sitemap lists /hr/anketa/, which is noindex");
  if (!resolves(loc)) fail(`sitemap lists ${loc}, which is not in the build`);
}
if (!locs.includes("/") || !locs.includes("/hr/")) fail("sitemap is missing / or /hr/");
if (!/<xhtml:link rel="alternate" hreflang="hr-HR" href="https:\/\/kyuro\.tech\/hr\/about\/"\/>/.test(sitemap)) {
  fail("sitemap has no xhtml:link language alternates (checked on /about/)");
}

// ── 5. no prices on English pages, no Cal.com on Croatian ones ────────────────────────────
// English sells on a free call, a written scope and a fixed price per project: no price list,
// no paid diagnosis (Daniel, 2026-10-20). The raw file is scanned, so <meta> and JSON-LD count.
// The bare word "price" is fine (customer workflows, the FAQ on why there is no price list).
const PRICE_PATTERNS = [
  /€|&euro;|&#8364;|&#x20ac;/gi,
  /\bEUR\b/g,
  /\beuros?\b/gi,
  /\b\d[\d.,]*\s?eur\b/gi,
  /[$£]\s?\d/g,
  /"(?:offers|priceSpecification|priceRange)"\s*:/g,
  /\bblueprint\b/gi,
];
// Croatian calls go through the /hr/razgovor qualification gate; only the backend hands out the
// booking link there. The English contact card may link to Cal.com (Daniel, 2026-10-20).
const BOOKING_LINK = /(?:https?:)?\/\/(?:[\w-]+\.)?cal\.(?:eu|com)\b/gi;
let pricePages = 0;
for (const file of htmlFiles(DIST)) {
  const page = `/${relative(DIST, file)}`;
  const html = readFileSync(file, "utf8");
  const snippet = (m) => JSON.stringify(html.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30));
  if (page.startsWith("/hr/")) {
    for (const m of html.matchAll(BOOKING_LINK)) fail(`${page}: Cal.com link on a Croatian page ${snippet(m)}`);
    continue;
  }
  pricePages++;
  for (const pattern of PRICE_PATTERNS) {
    for (const m of html.matchAll(pattern)) fail(`${page}: price on an English page ${snippet(m)}`);
  }
}

if (failures.length) {
  console.error(`check-routes: ${failures.length} problem(s)`);
  for (const f of failures) console.error(`  · ${f}`);
  process.exit(1);
}
console.log(
  `check-routes: layout, ${hrefCount} internal hrefs, ${PAIRED.length * 2 + UNPAIRED.length} language heads, ` +
    `${locs.length} sitemap URLs and no prices on ${pricePages} English pages OK`,
);
