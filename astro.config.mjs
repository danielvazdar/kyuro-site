// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kyuro.tech",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      /**
       * The sitemap previously carried URLs and nothing else, so a crawler had no signal
       * about what had changed since it last looked.
       *
       * ⚠️ `lastmod` here is the BUILD time, which is a site-level approximation, not a
       * per-page truth: a page untouched for months still gets today's date on any deploy.
       * That is a real weakness — Google says it discounts lastmod it finds to be
       * inaccurate — and it is accepted only because this site is rebuilt when something
       * actually changes, never on a schedule. If deploys ever become frequent or
       * automated, this stops being approximately true and should be replaced with a
       * per-URL date derived from the last git commit touching that page's source, or
       * dropped again. Do not leave it as decoration.
       *
       * No `priority` and no `changefreq`. Google has said publicly it ignores both, and a
       * self-declared priority on a 32-page site claims a hierarchy nobody asked for.
       *
       * ⚠️ The two hreflang <link> tags in Base.astro remain the authority on language
       * pairing. `i18n` here adds the same information as xhtml:link alternates inside the
       * sitemap; the two must not disagree, so the locale keys below mirror HTML_LANG.
       */
      lastmod: new Date(),
      /**
       * Pages that exist but should not be found by search.
       *
       * `/hr/anketa/` — paused 2026-08-15 with the ad campaign that was its only traffic source
       * (€34.97, 359 link clicks, 0 answers from a stranger). The page and its API are kept
       * intact so it can be turned back on; it is only hidden. It also carries `noindex` in
       * Base.astro, and the two must agree: listing a URL in the sitemap while telling the
       * crawler not to index it is two opposite instructions in one deploy.
       *
       * ⚠️ Matching is on the pathname and `trailingSlash: "ignore"` means both forms can
       * appear, so compare against a stripped path rather than an exact string. A filter that
       * silently matches nothing looks exactly like a filter that works.
       */
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, "");
        return path !== "/hr/anketa";
      },
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", hr: "hr-HR" },
      },
    }),
  ],

  // English is the default and serves the root; Croatian lives under /hr/ (Daniel,
  // 2026-10-19). prefixDefaultLocale stays false — turning it on would move English to
  // /en/, where the 301s in deploy/nginx-kyuro.tech-redirects.conf now send people away.
  // Croatian-only ad landings (/hr/ponuda/*, /hr/razgovor/ …) keep their old URLs working
  // through the same 301s, query string included.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "hr"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
