/**
 * Copy and answer options for the discovery survey (/anketa).
 *
 * **Croatian only, on purpose — and therefore NOT part of src/i18n/.** Nobody describes
 * their own problem in a second language, and the ads that point here are Croatian. Putting
 * these strings in the bilingual `Copy` type would force an English translation that no page
 * would ever render, which is worse than absent: it would look maintained.
 *
 * ⚠️ **The `value` of every option is a contract with the API** (`app/routers/survey.py`).
 * The backend validates against exactly these slugs and rejects anything else, so a Croatian
 * label can be rewritten freely — but changing a `value` rewrites history, because answers
 * already stored keep the old slug.
 */

export interface Option {
  readonly value: string;
  readonly label: string;
}

/** Question 1 — the countable answer. Order matters: whatever is first reads as "this is
 *  what counts", so the two near-universal categories lead.
 *
 *  ⚠️ **Cut from twelve rows to six on 2026-08-13, and the reason is geometry, not taste.**
 *  Measured on the live page at the four commonest viewports in the campaign traffic: with
 *  the consent banner up — which is what every first-time visitor from an ad sees — twelve
 *  rows made the screen 1.6–2.2 screenfuls, and only 2–3 answers were both visible and
 *  tappable at the moment of landing. 8 of 89 visitors ticked anything. Six rows fit the
 *  first screen of a 360×800 phone with the banner up.
 *
 *  The six retired slugs — `orders_stock`, `reporting`, `web_content`, `prospecting`,
 *  `hr_records`, `compliance_paperwork` — are still ACCEPTED by the API and must stay in its
 *  allow-list: answers already stored may carry them, and restoring a row here must never
 *  need a backend deploy. What they described is not lost, it lands in `other` plus the free
 *  text of Q2, which is the screen built to hear it in the respondent's own words.
 *
 *  ⚠️ **The labels are short because a 320px phone wraps them to three lines otherwise**, and
 *  three-line rows put the last two answers under the pinned button — visible, and dead to a
 *  tap. Lengthening any label here is a layout change, not a copy change: re-run
 *  `deploy/smoke-mobile.py` before shipping one. Only `value` is a contract with the API;
 *  the Croatian text is free. */
export const MANUAL_WORK: readonly Option[] = [
  { value: "data_entry", label: "Prepisivanje podataka" },
  { value: "customer_comms", label: "Odgovaranje kupcima" },
  { value: "quotes_docs", label: "Ponude i ugovori" },
  { value: "invoicing", label: "Računi i naplata" },
  { value: "scheduling", label: "Termini i raspored" },
  { value: "other", label: "Nešto drugo" },
];

/** Question 3 — bands, not a number. Asking for an exact figure invites a made-up one. */
export const HOURS_PER_WEEK: readonly Option[] = [
  { value: "under_2", label: "Do 2 sata" },
  { value: "2_5", label: "2–5 sati" },
  { value: "5_10", label: "5–10 sati" },
  { value: "over_10", label: "Više od 10 sati" },
];

/** Question 4 — descriptive, not qualifying. Nobody has a reason to misreport this. */
export const INDUSTRY: readonly Option[] = [
  { value: "trgovina", label: "Trgovina" },
  { value: "ugostiteljstvo", label: "Ugostiteljstvo i turizam" },
  { value: "proizvodnja", label: "Proizvodnja" },
  { value: "gradevina", label: "Građevina" },
  { value: "usluge", label: "Usluge i obrti" },
  { value: "it_agencija", label: "IT i agencije" },
  { value: "zdravstvo", label: "Zdravstvo i njega" },
  { value: "transport_logistika", label: "Transport i logistika" },
  { value: "nekretnine", label: "Nekretnine" },
  { value: "auto", label: "Automobilska djelatnost" },
  { value: "ostalo", label: "Ostalo" },
];

/** Must match MIN_DESCRIPTION_CHARS in app/routers/survey.py. Checked client-side only to
 *  give a useful message — the server is the one that decides. */
export const MIN_DESCRIPTION_CHARS = 15;

export const SURVEY_COPY = {
  // 45 characters — Google truncates a title around 60, and the trailing
  // "| Kyuro" pushed it to 67 for no gain (search results show the site name
  // separately). The question itself is the part worth keeping whole.
  metaTitle: "Anketa: što se u Vašoj tvrtki još radi ručno?",
  // 135 characters. Deliberately does NOT count the questions. It was four plus an optional
  // email screen and is now simply four, but a number here is a commitment stated before
  // anyone has done anything — the thing the intro screen was deleted for. "Oko dvije
  // minute" is true, and it describes the cost rather than the length.
  metaDescription:
    "Što se u hrvatskim tvrtkama još radi ručno? Kratka anketa o zadacima koji se ponavljaju i vremenu koje uzimaju. Traje oko dvije minute.",

  // ── screen 1 = the first question. There is no separate intro screen. ──────────
  //
  // Deleted 2026-08-12 (Daniel's call, from the funnel): 79 people reached the old intro
  // screen and 8 pressed "Krenite". A screen whose only job is to ask for a commitment,
  // before the visitor has been given anything to do, cost nine out of ten of them. The
  // heading is the question the ad asked, so the click and the page now say the same
  // thing and the first tap is an answer rather than a promise to answer.
  //
  // What is NOT on this screen, on purpose: who Kyuro is, why the research exists, what
  // we build. None of it helps anyone make the next tap.
  eyebrow: "Anketa · oko 2 minute",
  heading: "Što se kod Vas još radi ručno?",
  q1Hint: "Označite sve što vrijedi za Vas.",
  // ⚠️ `rewardNote` — "Na kraju Vam možemo poslati pregled rezultata. E-adresa nije
  // obavezna." — was DELETED here on 2026-08-14, with the fifth screen it was advertising.
  // It had already been demoted below the answers for being one more thing to read before
  // acting; once the address is asked for after the answer is stored there is nothing left
  // for it to promise, and it was costing rows of a screen where measured space is the
  // difference between six answers being tappable on arrival and three.

  q2: "Kako izgleda zadatak koji Vam najviše smeta?",
  q2Hint: "Dovoljna je jedna ili dvije rečenice. Opišite što radite i što se ponavlja.",
  q2Placeholder: "Primjer: svako jutro ručno prepisujemo narudžbe iz e-pošte u tablicu, a zatim u drugi program.",

  q3: "Koliko Vam taj zadatak otprilike uzme vremena tjedno?",
  q4: "Čime se bavi Vaša tvrtka?",
  q4OtherLabel: "Upišite djelatnost",

  // ── the address, asked for AFTER the answer is stored (2026-08-14) ────────────
  //
  // This used to be a fifth screen: e-adresa, privola, and the button that sent the whole
  // survey. In four days of paid traffic exactly one real person reached it — Umami session
  // e638c0a2, thirteen seconds through the four questions — and left on it. It was the same
  // shape as the intro screen deleted two days earlier: a screen that asks for a commitment
  // and gives nothing back, except this one stood where the only completion would have been.
  //
  // Now the survey sends itself on the last question and this block lives on the thank-you
  // screen, after the answer is safely journalled. The most it can cost is an address.
  emailLabel: "E-adresa",

  contactHeading: "Želite li vidjeti rezultate?",
  contactHint: "Ostavite e-adresu i poslat ćemo Vam pregled odgovora kad istraživanje završi.",
  contactSubmit: "Pošaljite mi rezultate",
  contactSubmitting: "Šaljem…",
  // The only place a respondent learns a confirmation link is waiting — nothing is sent until
  // they click it (confirmed opt-in, 2026-08-10), so a shorter "poslat ćemo Vam rezultate"
  // would promise something the backend deliberately does not do. Do not shorten this back.
  contactThanks:
    "Poslali smo Vam poruku s poveznicom za potvrdu. Tek nakon što potvrdite e-adresu možemo Vam poslati rezultate ankete i povremene Kyurove sadržaje.",

  consentLabel: "Želim e-poštom primiti rezultate ankete i povremene Kyurove sadržaje o poslovnim sustavima i automatizaciji.",
  privacyNote: "Odgovore koristimo za ovo istraživanje. E-adresu koristimo samo u svrhe na koje ste pristali. Više u",
  privacyLinkText: "izjavi o privatnosti",

  submit: "Pošaljite odgovore",
  submitting: "Šaljem…",

  // One-question-per-screen navigation (Typeform-style rebuild, Daniel 2026-08-03).
  // `start: "Krenite"` lived here until the intro screen was deleted — see the block at
  // the top of this object before reintroducing a screen that needs it.
  next: "Dalje",
  back: "Natrag",
  enterHint: "ili pritisnite Enter ↵",
  newlineHint: "Shift ⇧ + Enter ↵ za novi red",
  /** aria-label for the progress bar; {n} and {total} replaced at runtime. */
  progressOf: "Pitanje {n} od {total}",

  thanksHeading: "Hvala na odgovoru.",
  // Short on purpose, and it states the one thing that is already true: the answer is in.
  // It no longer mentions a confirmation mail, because at this moment none has been sent —
  // the address has not been asked for yet. `contactThanks` says that, after it is.
  thanksBody: "Vaš je odgovor zabilježen.",
  thanksBack: "Natrag na naslovnicu",

  errorGeneric: "Nešto je pošlo po zlu. Pokušajte ponovno za koji trenutak.",
  errorNoSelection: "Označite barem jednu stavku.",
  errorNoChoice: "Odaberite jednu opciju.",
  errorEmail: "Provjerite e-adresu.",
  // The one consent in this funnel that is required rather than recorded: sending the results
  // is the only thing the address is for, so an address without the tick is a retention duty
  // with no use on the other side of it. Mirrors the API's own refusal.
  errorNoConsent: "Označite privolu kako bismo Vam smjeli poslati rezultate.",
  errorShortDescription: `Napišite barem ${MIN_DESCRIPTION_CHARS} znakova. Jedna rečenica je dovoljna.`,
} as const;
