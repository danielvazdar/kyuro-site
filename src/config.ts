import type { Lang } from "./i18n";

/**
 * Registered identity. Kept as separate constants rather than one printed string because
 * the two consumers need different shapes: the footer and the privacy pages print one
 * line, while structured data needs `legalName` and the OIB as distinct fields. `SITE.legal`
 * below is assembled from these, so a digit is still corrected in exactly one place.
 */
const LEGAL_NAME = "Kyuro, obrt za promidžbu i ostale usluge, vl. Daniel Vazdar";
const OIB = "65753088499";
const MB = "99323605";

/**
 * The business line. **One number, three representations, one constant** — the WhatsApp
 * deep link, the `tel:` href and the printed digits are all derived below, because the
 * previous arrangement (a hand-written `wa.me/…` literal) pointed at Daniel's PERSONAL number
 * and nothing on the site said so. A second literal is how the printed number and the link
 * end up pointing at two different phones.
 *
 * Croatian mobile numbers are fixed-length, so the display grouping is a slice rather than a
 * formatter: country code, operator prefix, subscriber number.
 */
const PHONE_E164 = "+385976124852";
const PHONE_DISPLAY = `${PHONE_E164.slice(0, 4)} ${PHONE_E164.slice(4, 6)} ${PHONE_E164.slice(6)}`;

// Site-wide constants. One place to swap contact details.
export const SITE = {
  name: "Kyuro",
  domain: "kyuro.tech",
  url: "https://kyuro.tech",
  title: "Kyuro | Automation, AI systems and custom software",
  description:
    "We build automation, AI systems and custom software for businesses, founders and agencies. Tell us about one workflow or product idea.",
  email: "hello@kyuro.tech",
  legalName: LEGAL_NAME,
  oib: OIB,
  legal: `${LEGAL_NAME} · OIB: ${OIB} · MB: ${MB}`,
  logo: "/brand/kyuro-logo.png",
  // The business line, in the three shapes the pages need. → PHONE_E164 above.
  phone: PHONE_E164,
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: `tel:${PHONE_E164}`,
  // DM channels — the low-commitment contact routes beside the call and the form.
  // WhatsApp points at the dedicated WhatsApp Business account on PHONE_E164, not at a
  // personal phone.
  whatsapp: `https://wa.me/${PHONE_E164.replace("+", "")}`,
  telegram: "https://t.me/danielvazdar",
};

/**
 * Where every "book a call" CTA points, per language. **Always go through `callUrl(lang)`** —
 * there is deliberately no single site-wide constant any more.
 *
 * Croatian: a PATH into `/hr/razgovor`, the BANT qualification form — **not** a Cal.com URL,
 * and it must never become one again.
 *
 * ⛔ The old `SITE.bookingUrl` held `https://cal.eu/kyuro/fit-call` until 2026-08-14, and it was
 * linked from twenty places: the site-wide nav and footer, the home page twice, /about, /pricing,
 * the capabilities / platforms / industries hubs, the work detail pages, the demo, the contact
 * page, and every paid `/ponuda/*` offer page. When Daniel put a qualification gate in front of
 * the call ("at least 3/4 must be met"), every one of those was a door around it.
 *
 * For Croatian the Cal.com URL lives ONLY in the backend (`CALCOM_BOOKING_URL`) and is handed
 * out, signed and prefilled, in the response to a qualifying submission. So a Croatian CTA
 * *cannot* bypass the gate by reaching for this table — there is nothing here to reach for.
 *
 * English: the contact page (form + WhatsApp/Telegram). The qualification form is Croatian and
 * an English visitor should never land on it (Daniel, 2026-10-20).
 *
 * ⛔ No cal.eu / cal.com URL on any /hr/ page: check-routes.mjs fails the build on one, and
 * deploy/smoke-mobile.py checks /hr/razgovor and /hr/sidrena-cijena. The only booking link in
 * site/src is EN_BOOKING_URL below, and only the English contact card uses it.
 */
const CALL_URL: Readonly<Record<Lang, string>> = {
  hr: "/hr/razgovor/",
  en: "/contact/",
};

export function callUrl(lang: Lang): string {
  return CALL_URL[lang];
}

/**
 * The public Cal.com booking page, for the call card on the ENGLISH contact page only
 * (Daniel, 2026-10-20: English visitors book a slot themselves, with no qualification form).
 * Never use it on a Croatian page or behind `callUrl("hr")`.
 */
export const EN_BOOKING_URL = "https://cal.eu/kyuro/fit-call";

/**
 * Meta advertising pixel. Empty means the consent banner, the pixel, the footer
 * "Cookie settings" control and the pixel section of the privacy policy all stay
 * off — the site ships with nothing to consent to and says so.
 *
 * Astro inlines PUBLIC_* vars at BUILD time, so setting this requires a rebuild
 * and redeploy, not just a server-side env change.
 */
export const META_PIXEL_ID: string = import.meta.env.PUBLIC_META_PIXEL_ID ?? "";
export const PIXEL_ENABLED: boolean = META_PIXEL_ID !== "";

/**
 * Google Ads tag (gtag.js) for the Search campaign's conversion measurement. Not a secret —
 * the ID ships in every page — so it defaults here; PUBLIC_GOOGLE_ADS_ID="" switches it off.
 * Consent-gated by the same banner as the pixel. Build-time, like the pixel.
 */
export const GOOGLE_ADS_ID: string = import.meta.env.PUBLIC_GOOGLE_ADS_ID ?? "AW-18510755844";
export const GOOGLE_ADS_ENABLED: boolean = GOOGLE_ADS_ID !== "";

/** Any consent-gated tracker on → the banner, the footer "Cookie settings" control and its privacy wording. */
export const CONSENT_ENABLED: boolean = PIXEL_ENABLED || GOOGLE_ADS_ENABLED;

/**
 * The funnel API that receives survey submissions. A different host to this site, so the
 * browser treats every request as cross-origin — the API must list this site in CORS_ORIGINS
 * or submissions fail with an error the visitor cannot do anything about.
 */
export const FUNNEL_API: string = import.meta.env.PUBLIC_FUNNEL_API ?? "https://webinar.kyuro.tech";

/**
 * Dates shown on /security. `/code-audit` (step 5) and `/pen-test` update these when a cycle
 * closes — ISO dates, or null while none has been completed. The page never shows a date that
 * isn't here, so this is the single place a security claim about timing can go stale.
 */
export const SECURITY_REVIEW: {
  readonly lastAudit: string | null;
  readonly lastPentest: string | null;
  readonly firstCyclePlanned: { readonly hr: string; readonly en: string };
} = {
  lastAudit: null,
  lastPentest: null,
  firstCyclePlanned: { hr: "listopadu 2026.", en: "October 2026" },
};

/** Where security reports go. A separate subject keeps them out of sales mail. */
export const SECURITY_CONTACT = {
  email: "hello@kyuro.tech",
  subject: "SIGURNOST",
  ackWorkingDays: 1,
} as const;
