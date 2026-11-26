/**
 * WS2 — the three priced offers, and the only thing that differs between the three pages.
 *
 * **Croatian only, like /anketa.** The ads are Croatian and nobody describes their own
 * back-office problem in a second language.
 *
 * ⚠️ **The offer must be the ONLY variable.** All three pages render the same component with
 * the same layout, CTA and proof — so a difference in bookings is a difference in demand for
 * the offer, not in how well one page was written. Do not "improve" one page's structure.
 *
 * Chosen from measured demand, not intuition (WS1, 720 ads / 328 Croatian employers):
 *   orders_stock  69 employers · invoicing 65 · then a gap to 45
 * `data_entry` takes the third slot over `customer_comms` (also 45) because it is the most
 * automatable of the two and far easier to scope at a fixed price.
 *
 * ★ The wording is lifted from what employers actually write in their own job ads —
 * "unos podataka", "izdavanje računa i praćenje naplate", "obrada narudžbi". It is the
 * market's vocabulary, not ours.
 *
 * ⚠️ NOT used here, deliberately: "ručno". 720 ads and only 12 use it, all about manual
 * *labour* (packing, laminating). The /anketa headline uses it; the market does not.
 *
 * ★ REWRITTEN 2026-08-14 (ChatGPT, to Daniel's brief in `docs/BRIEF-COPY-ponuda.md`), while
 * the pages were already taking paid traffic. Two rules drove it:
 *   1. **"Fiksna cijena" no longer leads.** It was the eyebrow of all three pages and sat in
 *      every metaTitle and metaDescription. A term of trade is a reassurance, not a desire;
 *      it qualifies nobody and advertising a constraint commits us to it before scope is
 *      known. It now appears exactly once, last, in `trustNote`.
 *   2. **The fiscalization claim was wrong.** The page said "Fiskalizacija 2026."; mandatory
 *      B2B eRačun is **1.1.2027**. Corrected, not deleted.
 *
 * ⛔ **`heading` must match the dark footer line on that offer's shipped ad card**, because
 * the ad and the page are seen seconds apart. Currently:
 *   racuni       "Računi i naplata bez prepisivanja"
 *   narudzbe     "Narudžbe i zalihe bez prepisivanja"
 *   prepisivanje "Podaci između sustava bez prepisivanja"
 * The rewrite proposed "Komunikacija između sustava" for the third; it was changed back to
 * "Podaci" to match the card that is live. If a card is ever regenerated, change both.
 */

export interface Offer {
  /** URL slug under /ponuda/ */
  readonly slug: string;
  /** WS1 taxonomy slug — keeps campaign results countable against the survey. */
  readonly category: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly lead: string;
  /** The symptoms, in the employer's own words. Three, so the page stays one screen-ish. */
  readonly symptoms: readonly string[];
  /** What the sprint actually delivers. */
  readonly delivers: readonly string[];
  /** utm_content value, so the ad set and the page agree on which offer this is. */
  readonly utm: string;
}

export const OFFERS: readonly Offer[] = [
  {
    slug: "racuni",
    category: "invoicing",
    utm: "racuni",
    metaTitle: "Računi i praćenje naplate bez prepisivanja — Kyuro",
    metaDescription:
      "Podaci za račun već postoje. Sustav ih koristi za izradu računa i praćenje naplate bez ponovnog unosa. Blueprint €399 uračunava se u izradu.",
    eyebrow: "Još uvijek izdajete račune iz tablica?",
    heading: "Računi i naplata bez prepisivanja",
    lead:
      "Podaci za račun već postoje u mailu, tablici ili programu. Sustav ih koristi za izradu računa i praćenje naplate, bez ponovnog unosa.",
    symptoms: [
      "Podaci za račun prepisuju se iz e-pošte i tablica",
      "Naplata se provjerava odvojeno, a opomene kasne ili se zaborave",
      // ⚠️ Said "Fiskalizacija 2026." until 2026-08-14. Mandatory B2B eRačun is 1.1.2027;
      // the old line was premature by a year for half this page's audience.
      "Od 1.1.2027. obvezni B2B eRačun uvodi još jedan korak u proces",
    ],
    delivers: [
      "Računi se izrađuju iz podataka koje već imate — bez ponovnog unosa",
      "Naplata i podsjetnici na jednom mjestu",
      "Predaja, dokumentacija i 30 dana jamstva",
    ],
  },
  {
    slug: "narudzbe",
    category: "orders_stock",
    utm: "narudzbe",
    metaTitle: "Narudžbe i zalihe bez prepisivanja — Kyuro",
    metaDescription:
      "Narudžbe iz e-pošte i weba ulaze bez ponovnog unosa, a zalihe i statusi ostaju na jednom mjestu. Blueprint €399 uračunava se u izradu.",
    eyebrow: "Još uvijek prepisujete narudžbe u tablice?",
    heading: "Narudžbe i zalihe bez prepisivanja",
    lead:
      "Podaci o narudžbi već postoje u mailu, webu ili programu. Sustav ih prenosi tamo gdje trebaju biti, a zalihe i statusi ostaju na jednom mjestu.",
    symptoms: [
      "Narudžbe se prepisuju iz e-pošte u tablicu, pa u poslovni sustav",
      "Stanje zaliha razlikuje se između tablice i sustava",
      "Nabava kreće prekasno jer stvarno stanje nije vidljivo na vrijeme",
    ],
    delivers: [
      "Narudžbe iz povezanih izvora ulaze bez ponovnog unosa",
      "Zalihe i statusi vidljivi na jednom mjestu",
      "Predaja, dokumentacija i 30 dana jamstva",
    ],
  },
  {
    slug: "prepisivanje",
    category: "data_entry",
    utm: "prepisivanje",
    // ⛔ "Podaci", not "Komunikacija" — see the heading rule at the top of this file.
    metaTitle: "Podaci između sustava bez prepisivanja — Kyuro",
    metaDescription:
      "Podaci prelaze između povezanih sustava bez ponovnog unosa, uz provjeru i zapis promjena. Blueprint €399 uračunava se u izradu.",
    eyebrow: "Još uvijek prepisujete podatke iz jednog programa u drugi?",
    heading: "Podaci između sustava bez prepisivanja",
    lead:
      "Isti podaci već postoje u mailu, tablici ili programu. Sustavi se povezuju tako da podatak prelazi tamo gdje treba, bez ponovnog unosa.",
    symptoms: [
      "Podaci iz e-pošte i tablica ponovno se unose u poslovni program",
      "Iste brojke održavaju se na dva ili tri mjesta",
      "Greške u prijepisu otkriju se tek kad se podaci više ne poklapaju",
    ],
    delivers: [
      "Podaci prelaze između povezanih sustava, uz provjeru i zapis promjena",
      "Jedan izvor podataka umjesto paralelnih tablica",
      "Predaja, dokumentacija i 30 dana jamstva",
    ],
  },
];

/** Shared page furniture — identical on all three pages, on purpose. */
export const OFFER_COMMON = {
  symptomsTitle: "Zvuči poznato?",
  deliversTitle: "Što dobivate",
  // ⚠️ Was "Kako ide" (Daniel, 2026-08-14: "that's not Croatian").
  howTitle: "Kako?",
  /**
   * ⚠️ **First person PLURAL throughout**, restored 2026-08-14. The 08-14 rewrite switched
   * these four to singular ("Prolazim", "Izrađujem", "otklanjam") without being asked, which
   * left the offer pages as the only place on the site speaking as "I" — the rest of
   * kyuro.tech says "radimo" (15×), "otklanjamo" (4×), "gradimo" (2×). Daniel's own wording
   * for the Blueprint step is "we analyse", so plural it is.
   */
  steps: [
    {
      name: "Fit Call",
      desc: "Besplatan razgovor. Pokazat ćete nam kako posao danas izgleda, a mi ćemo Vam reći ima li smisla ići dalje.",
    },
    {
      /**
       * ⚠️ Rewritten 2026-08-14 to Daniel's spec. It previously described the Blueprint by
       * what happens to its PRICE — "cijeli iznos uračunava se u cijenu Sprinta" — which
       * says nothing about what the buyer receives for €399. A term of trade again standing
       * in for the thing itself. The credit against the Sprint is still true and still
       * stated in each page's metaDescription; it just no longer describes the deliverable.
       */
      name: "Blueprint — €399",
      desc: "Analiziramo cijeli Vaš proces, utvrđujemo gdje nastaju praznine i izrađujemo plan po mjeri — s točnim uputama kako ih premostiti. Dobivate provediv plan.",
    },
    {
      /**
       * ⚠️ Rewritten 2026-08-14, same defect as the Blueprint step and caught by Daniel the
       * same minute: "Izrađujemo ono što je dogovoreno. Opseg i cijena potvrđeni su pisanim
       * putem prije početka." describes the CONTRACT, not the thing being bought — a reader
       * finishes it knowing how we protect the scope and nothing about what arrives.
       * The written scope/price confirmation is still true; it lives in the Blueprint step,
       * which is what produces it, and in `trustNote`.
       * ⚠️ Was also named "Sprint — fiksna cijena"; terms of trade appear once, in trustNote.
       */
      name: "Sprint",
      desc: "Gradimo sustav iz plana i povezujemo ga s alatima koje već koristite. Testiramo ga na Vašim stvarnim podacima i predajemo ga u rad.",
    },
    {
      name: "Jamstvo 30 dana",
      desc: "Nakon isporuke 30 dana bez naknade otklanjamo nedostatke. Sustav i dokumentacija ostaju Vama.",
    },
  ],
  /**
   * ★ The comparison that matters, and the reason WS1 changed the pitch: every company in
   * that dataset had already decided how to fix this — by hiring someone. The alternative
   * to Kyuro is not "do nothing", it is a salary, every year.
   *
   * ⚠️ Framed as "before the next hire", never "replace your people". A Croatian SMB owner
   * reacts badly to being told to fire an administrator, and it is not what is on offer.
   */
  compareTitle: "Prije nego zaposlite još jednu osobu",
  compareBody:
    "Administrativni djelatnik košta oko 15.000 do 20.000 € godišnje sa svim doprinosima — i taj se trošak ponavlja svake godine. Sustav za jedan jasno definiran posao plaća se jednom i ostaje Vaš.",
  ctaTitle: "Provjerimo ima li smisla",
  // ⚠️ The button no longer opens a calendar — it goes to /razgovor, a form that can decline
  // to offer a slot. The copy says so rather than implying an instant booking.
  ctaBody:
    "Ispunite kratki upitnik. Ako ima smisla razgovarati dalje, dobit ćete poveznicu za izbor termina za razgovor od 30–45 minuta.",
  cta: "Ispunite kratki upitnik",
  trustNote: "Fiksna cijena · bez mjesečne naknade · jamstvo 30 dana",
} as const;
