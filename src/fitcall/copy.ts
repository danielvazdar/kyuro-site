/**
 * Copy and answer options for the Fit Call request form (`/razgovor`).
 *
 * **Croatian only, on purpose — and therefore NOT part of src/i18n/**, for the same reason
 * `src/survey/copy.ts` is not: the Fit Call is conducted in Croatian (`docs/SALES/FIT_CALL.md`
 * §7), so an English translation would be a string no page ever renders — absent is honest,
 * maintained-looking-but-dead is not.
 *
 * ⚠️ **Every `value` below is a contract with `app/routers/fit_call.py`**, which validates them
 * as `Literal` types and refuses an unknown one with 422 rather than scoring it as zero. The
 * Croatian labels can be rewritten freely; the values cannot, because `app/services/bant.py`
 * scores them and past requests are stored under them.
 *
 * **Four of these questions are the gate.** Daniel, 2026-08-14: *"the BANT method. 4 qualifying
 * criteria: Budget, Authority, Need, Timing. At least 3/4 must be met."* Marked below.
 */

export interface Option {
  readonly value: string;
  readonly label: string;
}

/** **BUDGET.** Asked in bands, gently, on Daniel's instruction: *"ask gently. Set budget bands
 *  (better for analytics later)."*
 *
 *  ⚠️ This question is a **deliberate reversal** of `docs/SALES/FIT_CALL.md` §2, which said no
 *  budget question belongs on the form because it kills completion. He was shown that line and
 *  chose to override it; §2 has been amended rather than left contradicting this file.
 *
 *  Bands rather than free text, and the reason is not politeness — it is that a free-text budget
 *  field is already documented on a client's form as the thing that made its own answers
 *  unanalysable. Bands can be counted; sentences cannot.
 *
 *  The pass line is €1,000: the cheapest sprint Kyuro sells is €2,900 (`docs/SALES/PRICING.md`),
 *  so anything below cannot fund one. */
export const BUDGET_BANDS: readonly Option[] = [
  { value: "not_sure", label: "Još nismo o tome razmišljali" },
  { value: "under_1k", label: "Do 1.000 €" },
  { value: "1k_3k", label: "1.000 – 3.000 €" },
  { value: "3k_6k", label: "3.000 – 6.000 €" },
  { value: "over_6k", label: "Više od 6.000 €" },
];

/** **AUTHORITY.** §4.3 wants the decision-maker on the call, "or one named person who can be on
 *  the next one" — hence the second option, which passes. "Netko drugi" does not, not because
 *  such a deal cannot happen, but because it cannot be *decided* in a call, and the call is the
 *  scarce thing (roughly two a month). */
export const AUTHORITY: readonly Option[] = [
  { value: "i_decide", label: "Ja" },
  { value: "i_decide_with_one", label: "Ja i još jedna osoba koja se može uključiti u razgovor" },
  { value: "someone_else", label: "Netko drugi" },
  { value: "not_sure", label: "Još nije određeno" },
];

/** **NEED**, first half. Frequency is the repetition signal — the old §2 form used company size,
 *  which is a proxy for a proxy: a one-person obrt drowning in daily invoicing is a better client
 *  than a six-person firm with a monthly report. Weekly or more often passes. */
export const FREQUENCY: readonly Option[] = [
  { value: "daily", label: "Svaki dan" },
  { value: "several_weekly", label: "Nekoliko puta tjedno" },
  { value: "weekly", label: "Jednom tjedno" },
  { value: "monthly", label: "Jednom mjesečno" },
  { value: "rarely", label: "Rjeđe" },
];

/** **TIMING.** §4.6: a 90-day horizon. Anything beyond is not a no — it is a follow-up in six
 *  months, which is exactly why the unqualified path is called *postponed*. */
export const TIMELINE: readonly Option[] = [
  { value: "asap", label: "Što prije" },
  { value: "within_1_month", label: "Unutar mjesec dana" },
  { value: "within_3_months", label: "Unutar tri mjeseca" },
  { value: "within_6_months", label: "Unutar šest mjeseci" },
  { value: "just_exploring", label: "Zasad samo istražujem" },
];

/** Must match `MIN_WORKFLOW_CHARS` in `app/routers/fit_call.py` — the boundary below which the
 *  form is simply empty. ⚠️ It is NOT the bar Need is scored against (40 in `bant.py`); a person
 *  can submit 20 characters and be held for it, which is correct and explainable. */
export const MIN_WORKFLOW_CHARS = 15;

export const FITCALL_COPY = {
  metaTitle: "Dogovorite razgovor — Kyuro",
  metaDescription:
    "Kratki upitnik prije razgovora. Odgovorite na nekoliko pitanja o poslu koji Vam se ponavlja i, ako se poklapa, odmah birate termin.",

  // ── the framing, straight from FIT_CALL.md §3 row 1 ───────────────────────────
  // It says out loud that this is a filter and that a "no" is a possible outcome. That is the
  // honest version and it is also the one that makes the questions below feel reasonable
  // instead of nosy — nobody minds being asked about money by someone who has just said they
  // might turn the work down.
  // ⚠️ The call length is stated in four prospect-facing places — here, `okBody` below, the
  // `/ponuda/*` CTA in `src/offers/copy.ts`, and the release email in `core/app/emails.py`.
  // A qualified lead reads the popup and the email within a minute of each other, so two
  // different numbers is something one person sees. Change all four together.
  // Daniel moved it 25–30 → 30–45 on 2026-08-16.
  eyebrow: "Besplatan razgovor · 30–45 minuta",
  heading: "Prvo da vidimo poklapa li se.",
  intro:
    "Ovaj razgovor odlučuje ima li automatizacija smisla za Vaš posao. Ako nema, reći ćemo Vam to i predložiti što napraviti bez nas. Nekoliko pitanja prije toga — traje minutu.",

  lName: "Ime i prezime",
  lEmail: "E-adresa",
  lCompany: "Tvrtka ili obrt",

  // NEED, second half: the single highest-signal field on the form (§2).
  lWorkflow: "Koji se posao kod Vas najviše ponavlja i najviše troši vrijeme?",
  workflowHint:
    "Dvije rečenice su dovoljne. Opišite što se radi, tko to radi i što se od toga ponavlja.",
  workflowPlaceholder:
    "Primjer: svako jutro ručno prepisujemo narudžbe iz e-pošte u tablicu, a zatim u program za fakturiranje.",

  lFrequency: "Koliko se često taj posao ponavlja?",

  // Not scored. It is the first read on decline #7 — is any of this reachable at all — and
  // Daniel wants it in front of him before the call (§2).
  lTools: "Na čemu to danas radi?",
  toolsHint: "Npr. Excel, Gmail, Shopify, neki ERP — ili papir. Ako ne znate točno, ne smeta.",

  lAuthority: "Tko kod Vas donosi odluku o ovakvom ulaganju?",

  lTimeline: "Kada biste to htjeli riješiti?",

  // ⚠️ Reworded 2026-08-14 on Daniel's read of the live page: *"only the Budget question is
  // worded clumsy. Need to be a bit more direct with it."*
  //
  // It was "Koliko ste otprilike predvidjeli za rješavanje ovog problema?" over a two-clause
  // hint explaining that we ask so as not to waste their time. **The apology was the clumsy
  // part**, not the question: a paragraph of reassurance in front of a money question reads as
  // discomfort, and discomfort is what makes the question feel intrusive.
  //
  // "Ask gently" (his original instruction) and "be direct" are not in tension — gentle is the
  // *register*, and the honest short version is gentler than the hedged long one. "Uložiti"
  // rather than "potrošiti" is deliberate: the offer is a fixed-price build with the Blueprint
  // credited back, so investment is the accurate word, not softening.
  lBudget: "Koliko ste spremni uložiti?",
  budgetHint: "Okvirno je dovoljno.",

  pick: "Odaberite",
  consent: "Želim povremeno primati Kyurove sadržaje o poslovnim sustavima i automatizaciji.",
  privacyNote: "Odgovore koristimo samo za pripremu ovog razgovora. Više u",
  privacyLinkText: "izjavi o privatnosti",

  // ⚠️ NOT "Pošaljite i birajte termin", which is what shipped on 2026-08-14 and was a false
  // promise: only 3-of-4 BANT releases a booking link, and everyone else is held for review.
  // A button that promises the winning outcome to everyone who presses it is dishonest for
  // precisely the people already being told the least. Caught in ChatGPT's review, correctly.
  // The qualified panel still says "birajte termin" — by then the API really has released it.
  submit: "Pošaljite upit",
  submitting: "Šaljem…",

  // ── qualified ────────────────────────────────────────────────────────────────
  // Deliberately does not say "you qualified" or mention any criteria — being scored is not a
  // nice thing to be told, and the next action is the only thing that matters here.
  okHeading: "Poklapa se — birajte termin.",
  // Daniel, 2026-08-16: the "i vodi se na hrvatskom" clause is gone. The whole page, the ad
  // that brought them and the form they just filled in are Croatian — saying it again at the
  // booking step answers a question nobody arriving here has.
  okBody: "Odaberite termin koji Vam odgovara. Razgovor traje 30–45 minuta.",
  okCta: "Odaberite termin",

  // ── held ─────────────────────────────────────────────────────────────────────
  // ⚠️ Says NOTHING about which criteria were missed, and never says no. Daniel reviews these
  // himself ("will probably need my eyes first"), so this copy must not pre-empt him — and a
  // form that tells somebody their budget is too low is a worse first contact than a hold.
  // "Javit ćemo se" is a promise the review queue has to keep; the alert exists so it can.
  heldHeading: "Hvala — javljamo se.",
  heldBody:
    "Vaš je odgovor stigao. Pregledat ćemo ga osobno i javiti se u roku od dva radna dana s prijedlogom sljedećeg koraka — bilo da je to razgovor ili nešto što možete napraviti sami.",

  // ── the confirmation dialog ──────────────────────────────────────────────────
  // Both outcomes are announced in a modal, because the inline panel was landing below the
  // fold on a phone and reading as "nothing happened" (Daniel, 2026-08-16). `modalLabel` is
  // the dialog's accessible name and is never seen; it must stay generic, because the same
  // dialog carries the qualified panel and the held one, and a name that promised a booking
  // would be read aloud to somebody who is not getting one.
  modalLabel: "Potvrda upita",
  close: "Zatvori",

  errorGeneric: "Nešto je pošlo po zlu. Pokušajte ponovno za koji trenutak.",
  errorShortWorkflow: `Napišite barem ${MIN_WORKFLOW_CHARS} znakova — jedna rečenica je dovoljna.`,
} as const;
