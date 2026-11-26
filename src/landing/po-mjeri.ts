/**
 * /po-mjeri — the landing page for the general awareness / traffic campaign (kyuro#58).
 *
 * **Daniel, 2026-09-23:** the campaign advertises general custom work — an app, a dashboard,
 * an automation, running ads — and is deliberately broad. It is a traffic campaign, not a
 * leads one, so there is no form, no free gift and no single product on this page.
 *
 * ⛔ **No client names, anywhere on this page.** Only the demo system is shown, and its data is
 * invented (the demo itself says so in its top banner). The examples are captioned as a demo.
 *
 * Croatian only: the buyers are Croatian businesses, like /ponuda/* and /anketa.
 *
 * ⚠️ The copy is a draft for Daniel to rewrite in his own words — HR copy must be his
 * sentence, not ours. Every string the page shows lives here, so a rewrite touches one file.
 */

export interface Service {
  readonly name: string;
  readonly desc: string;
}

export interface Example {
  /** Basename in src/assets/po-mjeri/ */
  readonly image: "nadzorna" | "efin" | "portal";
  readonly kind: string;
  readonly caption: string;
  readonly alt: string;
}

export interface Step {
  readonly name: string;
  readonly desc: string;
}

export const PO_MJERI = {
  /** utm_campaign on every CTA, so a click from this page is attributable without the pixel. */
  utmCampaign: "po-mjeri",
  metaTitle: "Softver po mjeri Vašeg posla | Kyuro",
  metaDescription:
    "Aplikacije, nadzorne ploče, automatizacije i oglasi za tvrtke u Hrvatskoj. Krećemo od Vašeg posla, ne od gotovog paketa.",
  eyebrow: "Kyuro · softver po mjeri",
  heading: "Vi znate što Vas usporava. Mi to pretvorimo u alat.",
  lead: "Izrađujemo aplikacije, nadzorne ploče i automatizacije, a vodimo i oglase. Krećemo od toga kako Vaš posao stvarno radi, ne od gotovog paketa.",
  ctaCall: "Dogovorite razgovor",
  ctaWhatsapp: "Pišite na WhatsApp",
  trustNote: "Razgovor je besplatan i bez obveze.",

  servicesTitle: "Što izrađujemo",
  services: [
    {
      name: "Aplikacije",
      desc: "Alat za Vaš tim ili Vaše klijente: evidencije, portal, narudžbe, radni nalozi.",
    },
    {
      name: "Nadzorne ploče",
      desc: "Brojevi koje pratite na jednom ekranu, osvježeni sami od sebe.",
    },
    {
      name: "Automatizacije",
      desc: "Podaci sami prelaze iz programa u program, bez prepisivanja.",
    },
    {
      name: "Oglasi",
      desc: "Postavljamo i vodimo oglase na Facebooku i Instagramu i pratimo ih do upita.",
    },
  ] satisfies readonly Service[],

  examplesTitle: "Kako to izgleda",
  examplesNote: "Primjeri su iz našeg demo sustava za knjigovodstvene urede. Svi podaci su izmišljeni.",
  examples: [
    {
      image: "nadzorna",
      kind: "Nadzorna ploča",
      caption: "Što ured danas čeka: rokovi, računi i nalazi kontrole na jednom ekranu.",
      alt: "Nadzorna ploča demo sustava s brojem dokumenata za provjeru, računa za pregled, nalaza i rokova",
    },
    {
      image: "efin",
      kind: "Automatizacija",
      caption: "Bankovni izvod postaje datoteka za uvoz u knjigovodstveni program. Jedan klik umjesto prepisivanja stavki.",
      alt: "Prozor demo sustava koji iz bankovnog izvoda slaže datoteku za uvoz u knjigovodstveni program",
    },
    {
      image: "portal",
      kind: "Aplikacija",
      caption: "Klijentski portal: svaki klijent šalje i preuzima dokumente na svojoj poveznici.",
      alt: "Klijentski portal demo sustava s popisom dokumenata poslanih klijentima i primljenih od njih",
    },
  ] satisfies readonly Example[],

  howTitle: "Kako radimo",
  steps: [
    { name: "Razgovor", desc: "Opišete što Vas usporava. 30 minuta, bez pripreme." },
    { name: "Prijedlog", desc: "Dobijete skicu: što gradimo, kako izgleda i u kojim fazama." },
    { name: "Izrada", desc: "Gradimo po fazama, a nakon svake vidite što radi." },
  ] satisfies readonly Step[],

  endTitle: "Imate posao koji bi trebao raditi sam od sebe?",
  endBody: "Javite se i opišite ga u nekoliko rečenica.",
} as const;
