/**
 * /sidrena-cijena — landing page for the cjenik / sidrena cijena lead campaign.
 *
 * Plan and every fact on this page: ~/PROJECT/KYURO/docs/SALES/CJENIK-SIDRENA-CIJENA.md.
 * The rule: from 17.11.2026 (NN 101/2026, postponed from 1.10. by NN 110/2026) every
 * retailer or service provider that sells to
 * consumers AND has a website publishes its price list on that site as CSV or XML, with the
 * sidrena cijena (the 10.09.2026 price) beside every current price.
 *
 * Two jobs: the thank-you destination for Meta Instant Form leads (`?izvor=forma` hides the
 * form, so one person never becomes two leads), and organic traffic on the phrase people
 * actually search. Croatian only. Unlinked from nav and footer, like /po-mjeri.
 *
 * ⛔ Every figure here comes from the plan's §1. No "usklađeno", no upper fine number, no
 * competitor or plugin names. The two prices (100 €, od 199 €) are Daniel's, 2026-09-24.
 * ⚠️ Copy is a draft for Daniel to rewrite in his own words; every string lives here.
 */

export type Branch = "obveznik" | "b2b" | "web" | "nije";

export interface Choice {
  readonly value: string;
  readonly label: string;
}

export interface Result {
  readonly branch: Branch;
  readonly title: string;
  readonly body: string;
  /** Which offer block the result points at, if any. */
  readonly cta?: { readonly label: string; readonly href: string };
}

export interface Faq {
  readonly q: string;
  readonly a: string;
}

export const SIDRENA = {
  utmCampaign: "sidrena-cijena",
  metaTitle: "Cjenik na web stranici od 17. studenoga: sidrena cijena, CSV i XML | Kyuro",
  metaDescription:
    "Tko od 17.11.2026. mora objaviti cjenik u CSV ili XML formatu, što datoteka mora sadržavati i kako to postaviti. Provjerite odnosi li se obveza na Vas.",
  eyebrow: "Od 17. studenoga 2026.",
  heading: "Moram li i ja objaviti cjenik na web stranici?",
  lead: "Od 17. studenoga svaki obrt i tvrtka koja naplaćuje građanima i ima web stranicu mora na njoj objaviti cjenik u CSV ili XML datoteci, uz svaku cijenu i sidrenu cijenu. Dva pitanja i znate vrijedi li to za Vas.",

  // ── the self-check ────────────────────────────────────────────────────────────────
  checkTitle: "Odnosi li se obveza na Vas?",
  q1: "Imate li web stranicu?",
  q1Choices: [
    { value: "has_site", label: "Da, imam" },
    { value: "planning_site", label: "Nemam, ali razmišljam o tome" },
    { value: "no_site", label: "Nemam i ne treba mi" },
  ] satisfies readonly Choice[],
  q2: "Kome naplaćujete?",
  q2Choices: [
    { value: "consumers", label: "Građanima" },
    { value: "both", label: "I građanima i tvrtkama" },
    { value: "businesses", label: "Samo tvrtkama" },
  ] satisfies readonly Choice[],
  resultsNote: "Bez uključenog JavaScripta ovdje su sva četiri odgovora; pronađite svoj.",
  results: [
    {
      branch: "obveznik",
      title: "Obveza se odnosi na Vas.",
      body: "Imate web stranicu i naplaćujete građanima. Od 17. studenoga na stranici treba biti cjenik u CSV ili XML datoteci, sa sidrenom cijenom uz svaku cijenu. Što točno treba, piše ispod; ako želite da to postavimo mi, cijena je 100 €.",
      cta: { label: "Što točno treba", href: "#sto-treba" },
    },
    {
      branch: "b2b",
      title: "Obveza se ne odnosi na Vas.",
      body: "Odluka vrijedi za prodaju građanima. Tko naplaćuje samo tvrtkama nije obveznik, sve dok ne počne naplaćivati i građanima.",
    },
    {
      branch: "web",
      title: "Zasad ne, ali od dana kad stranica bude online, da.",
      body: "Obveza vrijedi samo za one koji imaju web stranicu. Ako je planirate, najjednostavnije je napraviti je s cjenikom od početka: jedna stranica s ponudom, cjenikom i kontaktom, s CSV i XML datotekom, od 199 €.",
      cta: { label: "Web stranica s cjenikom", href: "#ponuda" },
    },
    {
      branch: "nije",
      title: "Obveza se ne odnosi na Vas.",
      body: "Vrijedi samo za one koji imaju web stranicu. Profil na Facebooku ili Instagramu ne računa se kao web stranica. Ako stranicu jednom napravite, obveza počinje s danom objave.",
    },
  ] satisfies readonly Result[],

  // ── the rule ──────────────────────────────────────────────────────────────────────
  ruleTitle: "Što točno treba od 17. studenoga",
  ruleIntro: "Dvije odluke Vlade objavljene u NN 101/2026. Primjena je odgođena s 1. listopada na 17. studenoga 2026. (NN 110/2026); same obveze nisu promijenjene.",
  rules: [
    "Cjenik na web stranici u CSV ili XML datoteci, javno dostupan, bez prijave.",
    "Uz svaku cijenu i sidrena cijena: cijena koju je proizvod ili usluga imala 10. rujna 2026. Ona se ističe i u lokalu, na cjeniku, na stranici i u oglasima.",
    "Za usluge datoteka sadrži naziv, cijenu, sidrenu cijenu i poseban oblik prodaje. Za proizvode još šifru, marku, jedinicu mjere, cijenu po jedinici, barkod i dostupnost.",
    "Usluge: datoteka se ažurira na dan svake promjene cijene, do 8 ujutro. Proizvodi: svaki radni dan do 8 ujutro.",
    "Svaka objavljena verzija ostaje dostupna 30 dana.",
    "Nadzor provodi tržišna inspekcija Državnog inspektorata. Kazna za obrt počinje od 1.000 €.",
  ],
  ruleCaveat:
    "Ministarstvo još nije objavilo tehničke pojedinosti datoteke (raspored stupaca, XML shemu). Sve što postavimo sada uskladit ćemo s tim pojedinostima bez naplate, do 31. prosinca 2026. Ovo nije pravni savjet.",

  // ── the two services ──────────────────────────────────────────────────────────────
  offerTitle: "Ako želite da to napravimo mi",
  offerA: {
    name: "Cjenik postavljen",
    price: "100 €",
    items: [
      "Pošaljete nam cjenik u bilo kojem obliku: fotografija, PDF, Excel, Vaša stranica.",
      "Potvrdite cijene od 10. rujna; ništa ne pogađamo.",
      "U dva radna dana CSV i XML su na Vašoj stranici, s poveznicom u podnožju i arhivom od 30 dana.",
      "Na WordPressu dobijete dodatak preko kojeg dalje sami mijenjate cijene. Na drugim sustavima datoteke plus kratku uputu kako promijeniti cijenu.",
      "Jedno besplatno usklađivanje kad Ministarstvo objavi tehničke pojedinosti, do 31. 12. 2026.",
    ],
    excluded: "Nije uključeno: redovito mijenjanje cijena umjesto Vas. Cijene mijenjate sami, na način koji Vam postavimo.",
  },
  offerB: {
    name: "Web stranica s cjenikom",
    price: "od 199 €",
    items: [
      "Jedna stranica: ponuda, cjenik, kontakt.",
      "CSV i XML datoteka sa sidrenim cijenama ugrađena od prvog dana.",
      "Više od jedne stranice, narudžbe ili rezervacije: cijena po dogovoru.",
    ],
  },

  // ── the form ──────────────────────────────────────────────────────────────────────
  formTitle: "Javite se",
  formBody: "Napišite nam adresu stranice i kome naplaćujete. Odgovaramo u roku jednog radnog dana.",
  fromFormNote: "Vaš upit iz obrasca je zaprimljen. Javljamo se u roku jednog radnog dana.",
  lName: "Ime i prezime",
  lEmail: "E-pošta",
  lPhone: "Telefon (za WhatsApp)",
  lSite: "Adresa web stranice",
  sitePlaceholder: "www.vasa-stranica.hr ili „nemam“",
  lSells: "Kome naplaćujete?",
  lManual: "Osim cjenika, što još u poslu radite ručno, a mislite da ne biste trebali?",
  manualPlaceholder: "Nije obavezno. Npr. izdavanje ponuda, unos narudžbi, raspored radnika.",
  pick: "Odaberite",
  consent: "Želim povremeno primati Kyuro newsletter o automatizaciji u malim tvrtkama.",
  submit: "Pošaljite upit",
  submitting: "Šaljemo…",
  done: "Hvala. Javljamo se u roku jednog radnog dana.",
  generic: "Nešto nije prošlo. Pokušajte ponovno ili nam pišite na WhatsApp.",
  ctaWhatsapp: "Pišite na WhatsApp",

  // ── FAQ ───────────────────────────────────────────────────────────────────────────
  faqTitle: "Česta pitanja",
  faq: [
    {
      q: "Rok je odgođen, znači li to da ovo mogu zasad zaboraviti?",
      a: "Ne. Obveza nije ukinuta, nego odgođena i vrijedi od 17.11.2026., uz ista pravila i ista polja. Sidrena cijena i dalje se računa na 10.09.2026., pa je dobro sada zapisati tadašnje cijene dok su još jasne. Pred rokom svi traže isto.",
    },
    {
      q: "Radim samo s tvrtkama. Moram li objaviti cjenik?",
      a: "Ne. Odluka o objavi cjenika odnosi se na prodaju građanima. Ako počnete naplaćivati i građanima, obveza nastaje tada.",
    },
    {
      q: "Imam samo Facebook ili Instagram profil, ne web stranicu.",
      a: "Profil na društvenoj mreži ne računa se kao web stranica, pa obveza objave datoteke ne vrijedi. Sidrenu cijenu i dalje ističete tamo gdje ističete cijene.",
    },
    {
      q: "Što je sidrena cijena?",
      a: "Cijena koju je proizvod ili usluga imala 10. rujna 2026. Ističe se uz trenutnu cijenu. Za nešto što nudite tek od kasnijeg datuma, sidrena cijena je cijena s prvog dana.",
    },
    {
      q: "Cijene su mi se promijenile nakon 10. rujna. Što onda?",
      a: "Uz trenutnu cijenu ističete i onu od 10. rujna. Obje idu u datoteku.",
    },
    {
      q: "Iznajmljujem smještaj preko Bookinga. Vrijedi li i za mene?",
      a: "Cijene smještaja na platformama za rezervacije izuzete su iz isticanja sidrene cijene. Ako imate vlastitu web stranicu s cijenama, obveza objave cjenika vrijedi.",
    },
    {
      q: "Radim sezonski. Postoji li izuzeće?",
      a: "Ne. Odluka ne predviđa izuzeće za sezonske djelatnosti.",
    },
    {
      q: "Tko provjerava i koja je kazna?",
      a: "Tržišna inspekcija Državnog inspektorata. Prema Zakonu o iznimnim mjerama kontrole cijena kazna za obrt počinje od 1.000 €, za tvrtku od 3.000 €.",
    },
    {
      q: "Kako datoteka mora točno izgledati?",
      a: "Odluka propisuje koje podatke datoteka sadrži, ali tehničke pojedinosti (raspored stupaca, XML shemu) Ministarstvo još nije objavilo. Kad ih objavi, uskladit ćemo datoteke koje smo postavili bez naplate.",
    },
  ] satisfies readonly Faq[],

  sources: "Izvor: Narodne novine 101/2026, Odluka o objavi cjenika proizvoda i usluga i Odluka o isticanju dodatne cijene, obje kao mjere izravne kontrole cijena. Primjena odgođena na 17. studenoga 2026., Narodne novine 110/2026.",
} as const;
