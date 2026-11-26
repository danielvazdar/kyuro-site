import type { Copy } from "./types";

/**
 * Croatian copy — the PRIMARY language. This is what kyuro.tech serves at the root,
 * and what the Meta ads will point at (the audience is 99% Croatian).
 *
 * ⛔ WORDING IS DANIEL'S. What follows is a first draft written to match the decided
 * offer (docs/SALES/OFFER.md), not final copy. Rewrite freely — this file contains no
 * markup, so nothing here can break the site's layout.
 *
 * Two deliberate choices to accept or reject:
 *
 * 1. The headline is the tagline already published on the Kyuro Facebook cover —
 *    "Sustavi koji rade za Vas." — rather than a translation of the English
 *    "Software that works while you don't." Keeping one tagline across the Page and
 *    the site is worth more than a literal match with the English variant.
 *
 * 2. Formal "Vi" throughout, capitalised, matching the Facebook cover. Croatian B2B
 *    convention; switching to informal "ti" is a brand decision, not a grammar one.
 *
 * Product names ("Blueprint", "sprint") are kept as in OFFER.md. If you'd rather they
 * were fully Croatian for an SMB audience, that is a naming decision — say so and it
 * changes here and in the sales documents together.
 */
export const hr: Copy = {
  meta: {
    title: "Povezivanje poslovnih sustava — Kyuro",
    description:
      "Kyuro povezuje programe koje već koristite kako bi se podaci prenosili između njih. Jasan opseg, fiksna cijena, bez mjesečne naknade.",
  },

  nav: {
    services: "Što radimo",
    work: "Primjeri",
    pricing: "Cijene",
    about: "Kako radimo",
    industries: "Industrije",
    platforms: "Platforme",
    connections: "Povezivanja",
    bookCall: "Dogovorite razgovor",
    contact: "Kontakt",
    menu: "Izbornik",
  },

  footer: {
    privacy: "Privatnost",
    security: "Sigurnost",
    terms: "Uvjeti korištenja",
    refunds: "Povrat novca",
    cookieSettings: "Postavke kolačića",
    rights: "© 2026 Kyuro. Sva prava pridržana.",
    company: "Kyuro",
    contact: "Kontakt",
    tagline: "Povezujemo poslovne sustave kako se podaci ne bi unosili dvaput.",
  },

  languageSwitch: "English",

  consent: {
    title: "Kolačići",
    // ⚖️ Legal text — the role Meta plays is not a wording choice. Meta's own Business
    // Tools Terms make us and Meta JOINT CONTROLLERS for the collection of pixel event
    // data and its transmission to Meta; Meta is then an independent controller for its
    // own purposes. This banner used to say "izvršitelj obrade" (processor), which is
    // both wrong and a contradiction of /privacy, where all three roles are named.
    // Google Ads conversion measurement: Google is an INDEPENDENT controller (Google Ads
    // Controller-Controller Data Protection Terms). Text assumes both trackers are on.
    text: "Koristimo Metin oglasni piksel i Googleovu oznaku za oglase kako bismo provjerili koji naši oglasi dovode posjetitelje na stranicu. Oboje je isključeno dok ne prihvatite i prije Vašeg odabira ništa se ne postavlja. Analitika stranice ne koristi kolačiće i ostaje uključena neovisno o tom izboru. Ako prihvatite, podatke o posjetu obrađujemo zajedno s društvom Meta Platforms Ireland Ltd. kao zajednički voditelji obrade, a Google Ireland Limited ih prima kao samostalni voditelj obrade.",
    privacyLink: "Izjava o privatnosti",
    reject: "Odbij",
    accept: "Prihvati",
  },

  home: {
    // The feed the hero animates: chores completing themselves, each stamped with the
    // minutes it would have cost. The counter is the SUM of these rows — arithmetic the
    // visitor can check, not a claimed statistic. Times paint one morning, done by ten.
    heroVisual: {
      title: "Podaci između programa",
      caption: "Primjer uštede",
      savedLabel: "Danas ušteđeno",
      // Six rows since 2026-09-14, not eight: the feed now shows data MOVING between
      // programs, and only six of those are things Kyuro has actually built. The
      // minute/time pairs are the first six from the old list, unchanged — they paint
      // one imagined morning (115 min = 1 h 55 min) and are labelled "Primjer uštede"
      // precisely because they are not a measurement of anyone's saved time.
      rows: [
        { text: "Bankovni izvod pripremljen za uvoz u knjigovodstveni program", minutes: 15, time: "07:58" },
        { text: "Prijava s weba dodana na popis sudionika", minutes: 15, time: "08:04" },
        { text: "Podaci iz prodajnog programa pripremljeni za knjigovodstvo", minutes: 25, time: "08:19" },
        { text: "Podaci iz prijave preneseni na akreditaciju", minutes: 10, time: "08:36" },
        { text: "Podaci iz obrasca upisani u tablicu", minutes: 30, time: "08:52" },
        { text: "Upit s oglasa dodan u evidenciju klijenata, uz naziv kampanje", minutes: 20, time: "09:15" },
      ],
      alt: "Primjer prijenosa podataka između programa uz ilustrativnu procjenu uštede vremena: priprema izvoda za knjigovodstvo, unos prijave na popis sudionika, priprema akreditacije i bilježenje izvora upita.",
    },

    hero: {
      // The headline is the customer's own sentence, near-verbatim from fit calls
      // („prepisujemo iz jednog programa u drugi"), not a description of the service.
      // The badge deliberately does NOT restate it — it carries the differentiator
      // instead, which is the one thing a foreign connector tool cannot claim.
      badge: "Za hrvatske poslovne programe",
      eyebrow: "Kyuro — povezivanje poslovnih sustava",
      headingLead: "Dosta prepisivanja",
      headingEm: "iz programa u program.",
      lede: "Podatke već imate, ali ih u sljedeći program opet treba upisati. Iz prodaje u knjigovodstvo, iz prijave u popis sudionika ili iz obrasca u evidenciju klijenata. Povezujemo programe koje koristite kako bi se ti podaci prenosili bez ponovnog unosa.",
      ctaPrimary: "Dogovorite besplatan razgovor",
      ctaSecondary: "Pogledajte primjere",
      points: [
        "Cijena poznata prije početka",
        "Bez mjesečne naknade",
        "Jamstvo 30 dana",
      ],
    },

    services: {
      head: "Što povezujemo i izrađujemo",
      kicker: "što radimo",
      items: [
        {
          name: "Povezivanje poslovnih programa",
          desc: "Povezujemo prodaju, knjigovodstvo, obrasce i evidencije. Podaci iz jednog programa prenose se u drugi, bez ponovnog unosa.",
        },
        {
          name: "Hrvatski poslovni programi",
          desc: "Za hrvatske poslovne programe izrađujemo povezivanja koja nedostaju u gotovim stranim alatima. Synesis, Pantheon, ePoslovanje i FINA e-Račun povezujemo s ostatkom Vašeg poslovanja.",
        },
        {
          name: "Mali interni alati",
          desc: "Kad tablica više nije dovoljna, izrađujemo alat za konkretnu evidenciju, pregled ili provjeru. Povezujemo ga s podacima koje već imate.",
        },
        {
          name: "Oglasi povezani s prodajom",
          desc: "Povezujemo podatke iz oglasa s evidencijom upita i prodaje. Vidite odakle je upit stigao i što se s njim dogodilo. Za analizu koristimo pristup oglasnom računu samo za čitanje.",
        },
      ],
    },

    work: {
      head: "Sustavi koji već rade",
      kicker: "odabrani primjeri",
      readMore: "pogledajte cijeli primjer →",
    },

    // Homepage pricing section REMOVED (Daniel, 2026-08-05): no prices on the homepage,
    // full pricing lives on /pricing (pricingPage below).
    process: {
      head: "Od prvog razgovora do povezanih programa",
      kicker: "kako radimo",
      intro:
        "Počinjemo prijenosom podataka koji Vam oduzima vrijeme. U Blueprintu razrađujemo rješenje, a u Sprintu ga izrađujemo. Dobivate povezane programe, dokumentaciju i jamstvo.",
      steps: [
        {
          name: "Fit Call",
          desc: "Na besplatnom razgovoru prolazimo kroz Vaš način rada, programe koje koristite i podatke koje trebate prenijeti. Utvrđujemo ima li smisla krenuti u detaljnu razradu.",
        },
        {
          name: "Blueprint",
          desc: "Za €399 dobivate analizu procesa, prijedlog rješenja te definiran opseg i fiksnu cijenu Sprinta. Iznos Blueprinta uračunava se u cijenu Sprinta prema uvjetima ponude.",
        },
        {
          name: "Sprint",
          desc: "Izrađujemo rješenje iz Blueprinta. Opseg i fiksnu cijenu potvrđujemo pisanim putem prije početka.",
        },
        {
          name: "Jamstvo",
          desc: "Nakon isporuke 30 dana bez naknade otklanjamo nedostatke u isporučenom rješenju. Uključena su i tri zahtjeva za podršku. Sustav i dokumentacija ostaju Vama.",
        },
      ],
    },

    industries: {
      head: "Koji se programi trebaju povezati u Vašem poslu?",
      kicker: "za Vašu djelatnost",
      viewAll: "Sve djelatnosti →",
    },

    ctaBand: {
      title: "Iz kojeg programa u koji prepisujete podatke?",
      body: "Recite nam koje programe koristite i što između njih prenosite. Na besplatnom razgovoru prolazimo kroz Vaš način rada i izdvajamo prijenos od kojeg treba krenuti.",
      cta: "Dogovorite besplatan razgovor",
    },
  },

  industryPage: {
    hubMetaTitle: "Automatizacija za različite djelatnosti — Kyuro",
    hubMetaDescription:
      "Ručni zadaci nisu isti u trgovini, ugostiteljstvu i građevini. Odaberite svoju djelatnost i pogledajte što bi sustav mogao preuzeti.",
    hubHeading: "Za Vašu djelatnost",
    hubIntro:
      "U trgovini se prepisuju narudžbe, u ugostiteljstvu potvrđuju rezervacije, a na gradilištu ponude često čekaju večer. Odaberite svoju djelatnost i pogledajte koje bi zadatke sustav mogao preuzeti.",
    kicker: "za Vašu djelatnost",
    painsHead: "Zvuči poznato?",
    deliverablesHead: "Što sustav preuzima",
    deliverablesKicker: "zadatak po zadatak",
    processHead: "Kako dolazimo do toga",
    ctaPrimary: "Dogovorite besplatan razgovor",
    ctaSecondary: "Pogledajte primjere",
    backToAll: "← Sve djelatnosti",
  },


  connectionPage: {
    hubMetaTitle: "Povezivanje programa — Synesis, Pantheon, ePoslovanje, FINA — Kyuro",
    hubMetaDescription:
      "Pregled povezivanja između programa koje hrvatske tvrtke koriste: bankovni izvodi, web trgovina, e-Računi i evidencije. Što svaki program podržava i što Kyuro izrađuje.",
    hubHeading: "Povezivanja",
    hubIntro:
      "Svako povezivanje ima svoju stranicu jer svaki program ima svoja vrata. Na stranici piše što odredišni program stvarno podržava, što izrađujemo i gdje je granica.",
    kicker: "program s programom",
    groupLabel: "Odredište",
    doorHead: "Što program podržava",
    stepsHead: "Kako to radi",
    boundaryHead: "Što ovo ne radi",
    prepareHead: "Što pripremiti za razgovor",
    ctaPrimary: "Dogovorite besplatan razgovor",
    ctaSecondary: "Pogledajte primjere",
    backToAll: "← Sva povezivanja",
    viewAll: "Sva povezivanja →",
  },

  stack: {
    kicker: "programi i povezivanje",
    headingLead: "Krenimo od programa",
    headingEm: "koje već koristite.",
    intro:
      "Povezujemo programe koje već koristite, uključujući hrvatske sustave za koje strani alati nemaju gotovo povezivanje. Podatke prenosimo izravno ili pripremamo datoteke za uvoz, prema mogućnostima programa.",
    categoryLabel: "Kategorija",
    viewAll: "Sve platforme →",
    groups: [
      // First group since 2026-09-14: the Croatian business programs are the thing a
      // foreign connector tool does not cover, so they lead the table rather than sit
      // under it. A group with no platform entries is dropped by the hub, which is why
      // en.ts does not carry this one yet — the English pages come after Daniel signs
      // off on the Croatian.
      { key: "hr", name: "Hrvatski poslovni programi" },
      { key: "automation", name: "Automatizacija" },
      { key: "ai", name: "Umjetna inteligencija" },
      { key: "ads", name: "Oglasi i poruke" },
      { key: "crm", name: "CRM i prodaja" },
      { key: "email", name: "E-pošta" },
      { key: "leads", name: "Prikupljanje podataka" },
      { key: "data", name: "Podaci i dokumenti" },
      { key: "web", name: "Web i vlastiti kod" },
    ],
  },

  proof: {
    kicker: "stvarni sustavi",
    headingLead: "Sustavi u upotrebi",
    headingEm: "svakoga dana.",
    intro:
      "Ovo nije popis mogućnosti. Ovdje možete vidjeti sustave koji pokreću dogovorene korake, bilježe što su napravili i uključuju čovjeka samo kada je potrebna odluka.",
    // ⚖️ Says "prikaz", not "radi uživo". The boxes are drawings, not snimke — the same
    // honesty device as the hero mockup's "primjer" caption. If a real recording ever
    // lands in public/proof/, this word is what changes with it.
    liveBadge: "prikaz",
    items: [
      {
        asset: "n8n",
        label: "Automatizacija",
        caption: "Proces se pokreće prema rasporedu i bilježi svaki korak",
        alt: "Prikaz automatizacije: dogovoreni koraci izvršavaju se jedan za drugim, a rezultat se bilježi.",
      },
      {
        asset: "claude-code",
        label: "Izrada",
        caption: "Izrada je vidljiva korak po korak",
        alt: "Prikaz izrade: jedna naredba, nekoliko koraka obrade i gotov izvještaj.",
      },
      {
        asset: "dashboard",
        label: "Nadzorna ploča",
        caption: "Stanje i ključne brojke u jednom pregledu",
        alt: "Prikaz nadzorne ploče s ključnim brojkama i grafom koji se osvježava novim podacima.",
      },
    ],
  },

  capabilityPage: {
    hubMetaTitle: "Automatizacija poslovnih procesa — Kyuro",
    hubMetaDescription:
      "Četiri područja u kojima Kyuro izrađuje sustave: ponavljajući zadaci, povezivanje alata, mali interni alati i povezivanje oglasa s prodajnim rezultatima.",
    hubHeading: "Što radimo",
    hubIntro:
      "Usredotočeni smo na četiri vrste posla: ponavljajuće zadatke, povezivanje postojećih alata, male interne alate i povezivanje oglasa s prodajnim rezultatima.",
    kicker: "što radimo",
    includesHead: "Što je uključeno",
    includesKicker: "što konkretno dobivate",
    examplesHead: "Kako to izgleda u praksi",
    processHead: "Kako dolazimo do toga",
    ctaPrimary: "Dogovorite besplatan razgovor",
    ctaSecondary: "Pogledajte primjere",
    backToAll: "← Sve što radimo",
  },

  platformPage: {
    hubMetaTitle: "Alati za automatizaciju poslovanja — Kyuro",
    hubMetaDescription:
      "Alati s kojima Kyuro radi: Meta, Telegram, n8n, Make.com, Zapier, Claude, ChatGPT, Google, WordPress i vlastiti kod.",
    hubHeading: "Alati s kojima radimo",
    hubIntro:
      "Ne prodajemo alate i ne tražimo da mijenjate ono što već koristite bez razloga. Najprije gledamo može li se postojeći način rada povezati i pojednostaviti.",
    kicker: "platforme i alati",
    buildsHead: "Što na tome izrađujemo",
    buildsKicker: "primjeri konkretnih zadataka",
    relatedHead: "Često ide zajedno s",
    accessHead: "Kako se povezujemo",
    accessBody:
      "Sigurno, uz Vaše odobrenje i pod Vašim nadzorom — Vaši računi ostaju Vaši i ništa ne radimo bez dogovora. Kako to točno izvodimo dio je našeg zanata: detalje prolazimo na razgovoru, za Vaš konkretan slučaj.",
    ctaPrimary: "Dogovorite besplatan razgovor",
    backToAll: "← Sve platforme",
  },

  // ⚠️ These five strings are mine, not ChatGPT's — the /work page copy was not in the
  // batch that was rewritten. Worth a pass with the rest of the Croatian.
  notFound: {
    metaTitle: "Stranica nije pronađena — Kyuro",
    eyebrow: "404 — nije pronađeno",
    heading: "Ova stranica ne postoji.",
    body: "Možda je u adresi pogreška ili je stranica premještena. Sve što smo objavili dostupno je s naslovnice.",
    home: "Natrag na naslovnicu",
    work: "Pogledajte primjere",
  },

  // The same Monday, twice. Tasks are drawn from the survey's categories on purpose —
  // whatever people actually tick at /anketa should end up shaping these lines.
  beforeAfter: {
    badge: "Prije i poslije",
    headingLead: "Ponedjeljak ujutro.",
    headingEm: "Zadaci su već gotovi.",
    before: {
      title: "Vaš ponedjeljak danas",
      intro: "Radni tjedan počinje popisom zaostataka:",
      notes: [
        { text: "Prepisati narudžbe u tablicu" },
        { text: "Odgovoriti na upite od petka", urgent: true },
        { text: "Dovršiti i poslati ponudu" },
        { text: "Izdati račune" },
        { text: "Podsjetiti na neplaćeno", stale: true },
        { text: "Ažurirati zalihe" },
        { text: "Napraviti izvještaj za sastanak" },
      ],
      footer: "Važniji zadaci ponovno čekaju kasnije.",
    },
    after: {
      title: "Ponedjeljak nakon izrade",
      body: "Upiti pristigli tijekom vikenda već su evidentirani, ponude su pripremljene iz postojećih podataka, a izvještaj je spreman za pregled. Umjesto prepisivanja i provjeravanja, jutro počinje odlukama i razgovorima s kupcima.",
      listTitle: "Već spremno za Vas:",
      items: [
        { text: "Upiti s weba — zaprimljeni i razvrstani", done: true },
        { text: "Narudžbe prenesene u sustav", done: true },
        { text: "Ponude pripremljene iz predloška", done: true },
        { text: "Računi izdani i poslani", done: true },
        { text: "Podsjetnici za naplatu poslani", done: true },
        { text: "Nazvati dva kupca koja traže dogovor", done: false },
      ],
      footer: "Za Vas ostaju odluke i razgovori s kupcima.",
    },
  },

  // Modelled on the reference layout: step rail + chat window. The user's message names
  // SEVERAL chores on purpose — one workflow here would read as "that is the product".
  demo: {
    headingLead: "Kako izgleda",
    headingEm: "suradnja.",
    intro: "Od prvog razgovora do gotovog sustava svaki korak ima jasnu svrhu. Najprije provjeravamo problem, zatim definiramo rješenje, a tek nakon toga počinje izrada.",
    cta: "Dogovorite besplatan razgovor",
    // Rail = tab list. Svaki korak ima svoj dio razgovora, pa jedan te isti prozor
    // vodi posjetitelja kroz cijeli put — od prve poruke do predanog sustava.
    steps: [
      {
        title: "Fit Call",
        desc: "U 30 minuta prolazimo jedan zadatak koji se ponavlja: koliko često nastaje, tko ga danas obavlja i gdje najviše zapinje.",
        messages: [
          {
            from: "agent",
            text: "Krenimo od jednog zadatka. Što Vam svaki tjedan uzima najviše vremena?",
          },
          {
            from: "user",
            text: "Upiti s weba ostaju bez odgovora danima, ponude pišem navečer, a podatke prepisujem u dva programa. Može li se to srediti?",
          },
        ],
      },
      {
        title: "Blueprint",
        desc: "U Blueprintu prolazimo cijeli proces, određujemo što sustav treba raditi i zapisujemo opseg te fiksnu cijenu izrade.",
        messages: [
          {
            from: "agent",
            text: "Prošli smo cijeli proces. Najviše vremena odlazi na prepisivanje podataka, pa bi sustav prvo trebao preuzeti taj korak. U Blueprintu su opisani rješenje, opseg i cijena Sprinta.",
            note: "Blueprint — prijedlog rješenja",
          },
          {
            from: "user",
            text: "Jasno. Sada znam što sustav preuzima, a što ostaje na nama.",
          },
        ],
      },
      {
        title: "Sprint",
        desc: "Nakon što pisanim putem potvrdite opseg i cijenu, izrađujemo i testiramo dogovoreni sustav.",
        messages: [
          {
            from: "agent",
            text: "Opseg i fiksna cijena navedeni su u Blueprintu. Kada ih potvrdite, možemo započeti Sprint.",
          },
          {
            from: "user",
            text: "Potvrđujem opseg. Možemo krenuti.",
          },
        ],
      },
      {
        title: "Jamstvo",
        desc: "Nakon predaje dobivate 30 dana otklanjanja nedostataka i tri zahtjeva za podršku.",
        messages: [
          {
            from: "agent",
            text: "Sustav je predan i dokumentiran. Idućih 30 dana sve nedostatke ispravljamo bez naplate.",
          },
          {
            from: "user",
            text: "Sustav radi prema dogovorenom, a dokumentaciju smo preuzeli.",
          },
        ],
      },
    ],
    hint: {
      title: "Ne znate odakle početi?",
      body: "Navedite što se kod Vas najčešće prepisuje, provjerava ili čeka. Na Fit Callu izdvojit ćemo jedan zadatak koji ima najviše smisla riješiti sustavom.",
    },
    chat: {
      windowTitle: "Razgovor",
      windowCaption: "primjer razgovora",
      agentName: "Kyuro",
      agentRole: "Kyuro",
      userName: "Marija",
      inputPlaceholder: "Opišite što Vas muči…",
    },
  },

  // Dedicated pricing page. Style from the reference; substance from OFFER.md — every
  // claim here (crediting, warranty, no retainer) is checkable against the sales docs.
  pricingPage: {
    metaTitle: "Cijene automatizacije poslovanja — Kyuro",
    metaDescription:
      "Fit Call je besplatan, Blueprint stoji €399, a Sprint ima fiksnu cijenu dogovorenu prije početka. Nema obvezne mjesečne naknade.",
    headingLead: "Cijena bez iznenađenja.",
    headingEm: "I bez pretplate.",
    intro:
      "Svaka izrada prolazi istim putem: besplatan Fit Call, Blueprint za €399, Sprint po unaprijed dogovorenoj fiksnoj cijeni i jamstvo nakon isporuke. Kyuro ne naplaćuje mjesečno održavanje.",
    ribbon: "Prije izrade",
    plans: [
      {
        name: "Fit Call",
        price: "besplatno",
        priceNote: "30 minuta",
        desc: "Na Fit Callu razgovaramo o jednom konkretnom procesu i iskreno Vam kažemo ima li ga smisla rješavati softverom.",
        features: [
          "Fit Call od 30 minuta, bez prezentacije",
          "Prolazimo kroz jedan proces koji Vam uzima vrijeme",
          "Procjena ima li ga smisla rješavati softverom",
          "Ako softver nije rješenje — čut ćete to odmah",
        ],
        cta: "Dogovorite razgovor",
        foot: "Bez ikakve obveze",
      },
      {
        name: "Blueprint",
        price: "€399",
        priceNote: "jednokratno",
        desc: "Blueprint je dijagnoza jednog procesa od početka do kraja. Dobivate definirano rješenje, jasan opseg i fiksnu cijenu Sprinta.",
        features: [
          "Analiza procesa od početka do kraja",
          "Jasan pisani prijedlog rješenja",
          "Jasno određen opseg i fiksna cijena Sprinta",
          "Cijeli iznos od €399 odbija se od cijene Sprinta",
        ],
        cta: "Počnite s razgovorom",
        foot: "Cijeli iznos Blueprinta odbija se od cijene Sprinta",
      },
      {
        name: "Sprint",
        price: "fiksna cijena",
        priceNote: "prema Blueprintu",
        desc: "Sprint je izrada dogovorenog sustava po fiksnoj cijeni potvrđenoj pisanim putem prije početka.",
        features: [
          "Izrada prema opsegu iz Blueprinta",
          "Bez naplate po satu; promjene izvan opsega dogovaraju se zasebno",
          "Testirano, dokumentirano i predano Vama",
          "Jamstvo 30 dana + 3 zahtjeva za podršku",
        ],
        cta: "Sve počinje razgovorom",
        foot: "Jamstvo 30 dana na sve isporučeno",
      },
    ],
    compare: {
      heading: "Kada koja opcija ima smisla?",
      kicker: "nije svaki problem za Kyuro",
      cols: ["Kyuro", "Samostalno, uz alate", "Nova osoba u timu", "Klasična agencija"],
      rows: [
        {
          label: "Tko izvodi",
          cells: [
            { text: "Osoba koja vodi i analizu i izradu", note: "bez predaje između prodaje i izvedbe", tone: "good" },
            { text: "Vi ili netko iz Vašeg tima", note: "dobar izbor za jednostavne zadatke i dostupno interno znanje", tone: "" },
            { text: "Zaposlenik unutar tvrtke", note: "ima smisla kada postoji stalan opseg posla", tone: "" },
            { text: "Specijalizirani tim", note: "prikladno za veće projekte i širi opseg", tone: "" },
          ],
        },
        {
          label: "Cijena",
          cells: [
            { text: "Fiksna cijena poznata prije izrade", note: "definirana u Blueprintu", tone: "good" },
            { text: "Trošak alata i internog vremena", note: "teže ga je procijeniti unaprijed", tone: "" },
            { text: "Redovan trošak zaposlenja", note: "opravdan kada posao postoji dugoročno", tone: "" },
            { text: "Projektna cijena ili satnica", note: "ovisi o ugovoru i veličini tima", tone: "" },
          ],
        },
        {
          label: "Mjesečne obveze",
          cells: [
            { text: "Nema obvezne mjesečne naknade", note: "nakon predaje sustav ostaje Vama", tone: "good" },
            { text: "Održavanje preuzima Vaš tim", note: "potrebno je zadržati interno znanje", tone: "" },
            { text: "Stalna odgovornost unutar tima", note: "prednost ako se sustav često mijenja", tone: "" },
            { text: "Ovisi o modelu suradnje", note: "može uključivati podršku i održavanje", tone: "" },
          ],
        },
        {
          label: "Nakon isporuke",
          cells: [
            { text: "Sustav, pristupi i dokumentacija ostaju Vama", note: "uz jamstvo od 30 dana", tone: "good" },
            { text: "Znanje ostaje unutar Vašeg tima", note: "ako je dokumentirano", tone: "" },
            { text: "Znanje ostaje u tvrtki", note: "dok postoji odgovorna osoba i prijenos znanja", tone: "" },
            { text: "Ovisi o ugovoru i načinu predaje", note: "vlasništvo i pristupe treba unaprijed dogovoriti", tone: "" },
          ],
        },
      ],
    },
    faq: {
      heading: "Česta pitanja",
      items: [
        {
          q: "Zašto se dijagnoza naplaćuje?",
          a: "Blueprint nije prodajna prezentacija, nego konkretan dokument: analiza procesa, definirano rješenje, opseg i fiksna cijena Sprinta. Ako nastavite s izradom, cijeli iznos od €399 odbija se od cijene Sprinta.",
        },
        {
          q: "Što ako nakon Blueprinta ne želim nastaviti?",
          a: "Blueprint ostaje Vaš. To je upotrebljiv dokument s definiranim rješenjem — možete ga realizirati kasnije, s nama ili s bilo kim drugim.",
        },
        {
          q: "Postoji li pretplata ili mjesečno održavanje?",
          a: "Kyuro ne naplaćuje mjesečno održavanje ni pretplatu. Tijekom prvih 30 dana otklanjamo nedostatke, a kasnije izmjene ili proširenja dogovaraju se zasebno.",
        },
        {
          q: "Koliko sve skupa traje?",
          a: "Ovisi o opsegu, pa ne obećavamo rokove koje nismo provjerili. Vremenski okvir dobivate u Blueprintu — u pisanom obliku, prije nego što odlučite o izradi.",
        },
        {
          q: "Što ako se nakon isporuke pojavi nedostatak?",
          a: "Tijekom prvih 30 dana bez naplate otklanjamo sve nedostatke, bez ograničenja broja prijava. Uz to dobivate tri zahtjeva za podršku za pitanja koja nisu nedostaci.",
        },
      ],
    },
  },

  workPage: {
    index: {
      metaTitle: "Primjeri automatizacije poslovnih procesa — Kyuro",
      metaDescription:
        "Primjeri sustava koje je Kyuro osmislio i izradio: automatizacije, prodajni procesi, interna infrastruktura, alati i proizvodi.",
      eyebrow: "Odabrani primjeri",
      head: "Sustavi koji već rade",
      lede: "Ovo nisu koncepti ni makete, nego sustavi koji se stvarno koriste. Svaki primjer pokazuje koji je zadatak trebalo riješiti, kako je sustav postavljen i što se promijenilo nakon izrade.",
    },
    detail: {
      next: "sljedeći primjer",
      ctaTitle: "Imate sličan zadatak?",
      ctaBody: "Trideset minuta o jednom procesu: što se danas radi ručno i može li ga sustav preuzeti. Besplatno, bez prezentacije.",
      ctaButton: "Dogovorite besplatan razgovor",
    },
  },
};
