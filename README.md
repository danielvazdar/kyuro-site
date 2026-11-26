# kyuro-site

Source of [kyuro.tech](https://kyuro.tech), the website of Kyuro, my studio in Croatia. It's a static site built with Astro, in English (at the root) and Croatian (under `/hr/`).

This is the `site/` folder of a private repo, copied with a fresh history. Internal briefs and copy drafts are left out.

## Run it

```sh
npm ci
npm run dev      # local preview
npm run build    # static site in dist/
```

## Checks

- `node scripts/check-routes.mjs` runs after a build. It fails on a wrong folder layout or `<html lang>`, internal links to pages that don't exist, missing language links between the English and Croatian pages, a broken sitemap, or a price on an English page.
- `node scripts/audit.mjs` runs `npm audit` on the production dependencies and fails on high or critical advisories. The only exceptions are entries in `audit-allowlist.json`, each with a reason and a date to check it again.
