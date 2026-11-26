import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    /**
     * Optional shorter title for the `<title>` tag ONLY — the visible H1 always uses
     * `title`. These headlines are deliberately long because they say what each system
     * does, which was the point of rewriting them; Google just cuts a title around 60
     * characters, so the two jobs stopped fitting in one string. Capped here rather than
     * trusted: a `metaTitle` over the limit would silently defeat its own purpose.
     */
    metaTitle: z.string().max(60).optional(),
    kicker: z.string(),
    summary: z.string(),
    year: z.string(),
    readTime: z.string(),
    order: z.number(),
    /**
     * Show on the HOME page grid. Defaults to true; set false for work that is real and
     * worth keeping at /work/ but off-message for a stranger arriving from an ad. The
     * children's story PWA is the case: genuine, but it makes a visitor who came for
     * business automation wonder what this company actually does.
     */
    featured: z.boolean().default(true),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    stack: z.array(z.string()),
  }),
});

/**
 * Industry pages (/za/<slug>, /en/for/<slug>) — modelled on the reference's /for/
 * template (automationagency.com, Daniel's pick 2026-08-05): pain-mirroring hero →
 * "Sound familiar?" ×3 → eight concrete deliverables → the ladder → CTA. What the
 * reference has and these deliberately DON'T: invented stats and testimonials we do
 * not have. Trust here is carried by the fixed price and the warranty instead.
 *
 * Same language convention as work/: content/industries/{hr,en}/<slug>.md, slug
 * language-neutral so the language switcher can pair pages.
 */
const industries = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/industries" }),
  schema: z.object({
    name: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    order: z.number(),
    hero: z.object({ headline: z.string(), sub: z.string() }),
    /**
     * Three blocks of pain, four since 2026-09-14: the positioning rewrite adds one
     * block per page about the SAME data being retyped between programs, which is what
     * Kyuro actually sells. The events page ships with three — it is a new door, not a
     * page being retrofitted — so the bound is a range, not a second fixed length.
     */
    pains: z
      .array(z.object({ lead: z.string(), items: z.array(z.string()).length(3) }))
      .min(3)
      .max(4),
    deliverables: z
      .array(z.object({ title: z.string(), desc: z.string() }))
      .length(8),
    closing: z.object({ title: z.string(), body: z.string() }),
  }),
});

/**
 * Platform pages (/platforme/<slug>) — the reference's /platforms/ family.
 *
 * ⚠️ EVERY PAGE HERE IS A PUBLIC COMMITMENT TO SUPPORT THAT PLATFORM, and the list is
 * Daniel's, not a copywriting exercise. These ten are his own list (2026-08-05):
 * Meta (Ads/FB/IG/WA) · Telegram · n8n · Make.com · Zapier · Claude · ChatGPT ·
 * Google (Sheets/Docs/Cloud) · Custom Code · WordPress. Adding one is one file; it is
 * still his call, gated on the supported-systems ONE RULE (docs/SALES/SPRINT.md §4):
 * documented connection instructions AND credentials the client can grant and revoke
 * separately from any person's login. Either false → out of scope.
 *
 * No invented experience stats (the reference's "800+ projects"). `access` states how
 * Kyuro connects to the thing, which is the honest version of the same trust slot.
 */
const platforms = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/platforms" }),
  schema: z.object({
    name: z.string(),
    /** Groups the hub's cards. Same string across languages pairs the sections. */
    group: z.string(),
    /**
     * The stack table's category. Adding a value here is only half the change — the
     * table renders from `stack.groups` in BOTH copy files, and a platform whose group
     * has no entry there is a page nobody can reach from the table.
     */
    groupKey: z.enum(["hr", "ads", "automation", "ai", "crm", "email", "leads", "data", "web"]),
    /** One short line for the stack table — shorter than hero.headline on purpose. */
    tagline: z.string().max(70),
    /**
     * Filename in src/logos/ (without .svg). Absent means the homepage wall draws a
     * monogram instead — some products have no freely reusable mark.
     */
    logo: z.string().optional(),
    /**
     * Is this an actual third-party product? The homepage wall exists to show WHO we
     * work with, so pages describing a capability rather than a product (custom code,
     * any documented API, deliverability, contact sourcing) stay out of it — a wall of
     * our own concepts proves nothing.
     */
    brand: z.boolean().default(true),
    metaTitle: z.string(),
    metaDescription: z.string(),
    order: z.number(),
    hero: z.object({ headline: z.string(), sub: z.string() }),
    builds: z.array(z.object({ title: z.string(), desc: z.string() })).length(5),
    closing: z.object({ title: z.string(), body: z.string() }),
  }),
});

/**
 * Capability pages (/usluge/<slug>) — the reference's /capabilities/ family, built
 * from the four service areas already on the homepage rather than invented. Each is
 * one thing Kyuro does with its own hands; the homepage keeps the summary and links
 * here for the detail.
 */
const capabilities = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/capabilities" }),
  schema: z.object({
    name: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    order: z.number(),
    /**
     * One line for the hub card. The page's own `hero.headline` is an H1 and reads
     * as one on a card, so each capability carries a short card line of its own.
     */
    tagline: z.string().max(80),
    hero: z.object({ headline: z.string(), sub: z.string() }),
    includes: z.array(z.object({ title: z.string(), desc: z.string() })).length(5),
    examples: z.array(z.string()).length(3),
    closing: z.object({ title: z.string(), body: z.string() }),
  }),
});

/**
 * Connection pages (/povezivanje/<from>-<to>) — one URL per pair of programs, added
 * 2026-09-14 for search.
 *
 * ⚠️ This deliberately reverses the 2026-08-05 collapse that turned 30 platform subpages
 * into one hub. Those pages died because they restated the hub with a product name swapped
 * in — nobody searched for them and nothing on them was worth finding. These are the
 * opposite case and must stay that way: the reason a pair earns a URL is that somebody
 * types "uvoz izvoda u Synesis" into Google, and the page answers it with what that
 * specific program actually supports.
 *
 * `door` is what stops this family becoming the thin-content template Google punishes:
 * every page states the real, researched import/export route of the DESTINATION program,
 * with named facts. If a new pair cannot fill `door.facts` with something specific and
 * true about that program, the pair does not get a page. That is the quality gate, and
 * it is not negotiable for the sake of a round number of pages.
 */
const connections = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/connections" }),
  schema: z.object({
    /** Full pair name, e.g. "Bankovni izvodi → Synesis". Used as the card and H1 subject. */
    name: z.string(),
    /** The two ends, for the hub's grouping and the breadcrumb. */
    from: z.string(),
    to: z.string(),
    /** Groups the hub's list — the destination program, usually. */
    groupKey: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    order: z.number(),
    hero: z.object({ headline: z.string(), sub: z.string() }),
    /**
     * What the destination program actually supports. The unique, researched part of
     * each page — and the honest boundary between "the program can" and "Kyuro built".
     */
    door: z.object({
      title: z.string(),
      body: z.string(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).min(2).max(4),
    }),
    /** How the connection runs, once built. Four steps, start to finish. */
    steps: z.array(z.object({ title: z.string(), desc: z.string() })).length(4),
    /** What this explicitly does NOT do. Every page carries one — a prepared file is
     *  not a completed import, and saying so is what keeps the family credible. */
    boundary: z.object({ title: z.string(), body: z.string() }),
    /** What to have ready for the Fit Call. Turns a reader into a qualified call. */
    prepare: z.array(z.string()).length(3),
    closing: z.object({ title: z.string(), body: z.string() }),
  }),
});

export const collections = { work, industries, platforms, capabilities, connections };
