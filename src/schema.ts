/**
 * Structured-data building blocks.
 *
 * Lives here rather than inside Schema.astro because an .astro component cannot export
 * constants for another module to import, and the page-specific nodes need to point at the
 * Organization by its @id instead of repeating it on every page.
 *
 * ⛔ THE RULE FOR EVERY NODE ADDED HERE: it must be true, and the page must visibly say it.
 * Structured data describing something a visitor cannot see is what earns a manual penalty,
 * and it is the same honesty rule the rest of this site follows. See Schema.astro for what
 * is deliberately not declared and why.
 */
import { SITE } from "./config";
import { HTML_LANG, type Lang } from "./i18n";

/** Stable identities. Page nodes reference these instead of restating the organisation. */
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export type SchemaNode = Record<string, unknown>;

export function organizationNode(): SchemaNode {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    // The Croatian OIB is the national tax identifier, already printed in the footer and on
    // both privacy pages. The VAT form is the country code followed by the number.
    vatID: `HR${SITE.oib}`,
    url: SITE.url,
    email: SITE.email,
    // Allowed under the rule at the top of this file because /contact/ and /en/contact/ print
    // the same number as a `tel:` link. E.164, which is the only form Google reads reliably.
    telephone: SITE.phone,
    logo: {
      "@type": "ImageObject",
      url: new URL(SITE.logo, SITE.url).href,
    },
    areaServed: { "@type": "Country", name: "Croatia" },
  };
}

export function websiteNode(lang: Lang): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": ORG_ID },
    inLanguage: HTML_LANG[lang],
  };
}

/**
 * An FAQ page. Google requires every question and answer to be visible on the page itself,
 * so this takes the same array the page renders rather than a separate copy of it — a
 * second list would drift the first time somebody edits only one of them.
 */
export function faqNode(items: ReadonlyArray<{ q: string; a: string }>): SchemaNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serviceNode(input: {
  name: string;
  description: string;
  url: string;
}): SchemaNode {
  return {
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Croatia" },
  };
}

/**
 * Breadcrumbs. Takes absolute or site-relative hrefs and resolves them, so callers can pass
 * the same `path()` output they already use for links.
 */
export function breadcrumbNode(
  crumbs: ReadonlyArray<{ name: string; href: string }>,
): SchemaNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.href, SITE.url).href,
    })),
  };
}
