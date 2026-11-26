/**
 * The shape of every piece of copy on the site.
 *
 * Why this file exists: Croatian is the primary language and English is the variant
 * (Daniel, 2026-07-27 — the audience is 99% Croatian). If a Croatian string were
 * allowed to fall back to English, a Croatian visitor would silently get an English
 * page and nobody would ever see an error. So every key below is REQUIRED in both
 * languages: omit one and `astro check` / the build fails loudly.
 *
 * Editing copy: change `hr.ts` or `en.ts` only. No markup, no components.
 */

/** A service Kyuro performs with its own hands (OFFER.md §2, bucket 1). */
export interface ServiceItem {
  readonly name: string;
  readonly desc: string;
}

/** One rung of the sales ladder (OFFER.md §1). */
export interface Tier {
  readonly name: string;
  /**
   * Shown as-is, so it does not have to be a number — the sprint deliberately isn't one.
   * If a figure is ever put back, Croatian uses a dot as the thousands separator: €2.900.
   */
  readonly amount: string;
  readonly desc: string;
}

/** One step of the process narrative. */
export interface Step {
  readonly name: string;
  readonly desc: string;
}

/**
 * Fixed-length tuples, not plain arrays, on purpose: they force Croatian and English
 * to describe the SAME number of services, rungs and steps. An array would let one
 * language quietly carry a rung the other doesn't, and the ladder is the offer.
 * Changing a count is a deliberate act — update the tuple and both languages.
 */
export type Services = readonly [ServiceItem, ServiceItem, ServiceItem, ServiceItem];
export type Tiers = readonly [Tier, Tier, Tier, Tier];
export type Steps = readonly [Step, Step, Step, Step];

/** One plan card on the dedicated pricing page. */
export interface Plan {
  readonly name: string;
  readonly price: string;
  readonly priceNote: string;
  readonly desc: string;
  readonly features: readonly [string, string, string, string];
  readonly cta: string;
  readonly foot: string;
}

/** One cell of the pricing comparison table. */
export interface CompareCell {
  readonly text: string;
  readonly note: string;
  /** Colours the cell: "good" green, "bad" warm, "" neutral. */
  readonly tone: "good" | "bad" | "";
}

/** One message in a demo step's conversation panel. */
export interface DemoMsg {
  readonly from: "agent" | "user";
  readonly text: string;
  /** Optional attachment line under the bubble (e.g. the Blueprint document). */
  readonly note?: string;
}

/**
 * One step of the "how it starts" rail beside the chat window. The rail is a TAB
 * LIST: clicking a step swaps the window to that step's messages, so the same
 * conversation carries the visitor through the whole ladder.
 */
export interface DemoStep {
  readonly title: string;
  readonly desc: string;
  readonly messages: readonly DemoMsg[];
}

/** One scribbled task on the "before" card. */
export interface Note {
  readonly text: string;
  /** Renders the red URGENT flag. */
  readonly urgent?: boolean;
  /** Struck through — the thing that never actually got done. */
  readonly stale?: boolean;
}

/** One line of the "after" checklist. */
export interface Done {
  readonly text: string;
  /** false = still a human job, left deliberately unticked so the card isn't a fantasy. */
  readonly done: boolean;
}

export interface Copy {
  /** Site-wide <title> and meta description defaults. */
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };

  readonly nav: {
    readonly services: string;
    readonly work: string;
    readonly pricing: string;
    readonly about: string;
    readonly industries: string;
    readonly platforms: string;
    readonly connections: string;
    readonly bookCall: string;
    /** aria-label for the mobile hamburger button. */
    readonly menu: string;
  };

  readonly footer: {
    readonly privacy: string;
    readonly security: string;
    readonly terms: string;
    readonly refunds: string;
    readonly cookieSettings: string;
    readonly rights: string;
    /** Column heading for the company links, and the two labels only the footer uses. */
    readonly company: string;
    readonly contact: string;
    readonly tagline: string;
  };

  /** Label for the link that switches to the OTHER language, written in that other language. */
  readonly languageSwitch: string;

  /**
   * The cookie banner. AZOP-facing legal text, and the first thing every visitor from an
   * ad reads — so it is translated, not machine-translated, and it must name Meta as the
   * processor (ARCHITECTURE §6.1).
   */
  readonly consent: {
    readonly title: string;
    readonly text: string;
    readonly privacyLink: string;
    readonly reject: string;
    readonly accept: string;
  };

  readonly home: {
    /** The hero's live feed: chores completing themselves, each stamped with the
     *  minutes it would have cost. The card's counter is derived as the SUM of the
     *  rows' minutes — never a separately-typed total that could drift out of sync. */
    readonly heroVisual: {
      readonly title: string;
      readonly caption: string;
      readonly savedLabel: string;
      readonly rows: readonly {
        readonly text: string;
        readonly minutes: number;
        readonly time: string;
      }[];
      readonly alt: string;
    };
    readonly hero: {
      /** Pill above the headline, with a live dot. */
      readonly badge: string;
      readonly eyebrow: string;
      /** The headline is split so the second half can be emphasised in markup. */
      readonly headingLead: string;
      readonly headingEm: string;
      readonly lede: string;
      readonly ctaPrimary: string;
      readonly ctaSecondary: string;
      /** Three short differentiators under the CTAs. Replaces the old system-name note,
       *  which listed Kyuro's internal systems in shorthand a stranger couldn't read. */
      readonly points: readonly [string, string, string];
    };
    readonly services: {
      readonly head: string;
      readonly kicker: string;
      readonly items: Services;
    };
    readonly work: {
      readonly head: string;
      readonly kicker: string;
      readonly readMore: string;
    };
    // home.pricing removed 2026-08-05: the homepage carries no prices; /pricing does.
    readonly process: {
      readonly head: string;
      readonly kicker: string;
      readonly intro: string;
      readonly steps: Steps;
    };
    readonly ctaBand: {
      readonly title: string;
      readonly body: string;
      readonly cta: string;
    };
    /** Homepage "for your industry" card grid, linking into /za/. */
    readonly industries: {
      readonly head: string;
      readonly kicker: string;
      readonly viewAll: string;
    };
  };

  /**
   * The "who pays for what" stack table (reference: ayautomate.com's "Inside the
   * stack", Daniel's pick 2026-08-05). Category names and cost badges live here
   * rather than in the content files so both languages stay in step; the tools
   * themselves come from the platforms collection, keyed by `groupKey`.
   */
  readonly stack: {
    readonly kicker: string;
    readonly headingLead: string;
    readonly headingEm: string;
    readonly intro: string;
    readonly categoryLabel: string;
    readonly viewAll: string;
    readonly groups: readonly {
      readonly key:
        | "hr"
        | "ads"
        | "automation"
        | "ai"
        | "crm"
        | "email"
        | "leads"
        | "data"
        | "web";
      readonly name: string;
    }[];
  };

  /**
   * "Built to ship" — the proof strip (reference: ayautomate.com, Daniel's pick
   * 2026-08-05: *"the three video boxes"*). Each slot names a system that is running
   * for a client right now and captions what it does.
   *
   * `asset` is a basename without extension, resolved against `public/proof/` at build
   * time. A slot whose file is missing is dropped, and the whole section disappears
   * when none are present — so this ships dark until Daniel has the recordings, rather
   * than putting three broken boxes on a page whose entire job is credibility.
   */
  readonly proof: {
    readonly kicker: string;
    readonly headingLead: string;
    readonly headingEm: string;
    readonly intro: string;
    /** Sits on each box. It is a claim of fact — only true while the system runs. */
    readonly liveBadge: string;
    readonly items: readonly {
      readonly asset: string;
      readonly label: string;
      readonly caption: string;
      /** Describes the recording for anyone who cannot see it. */
      readonly alt: string;
    }[];
  };

  /** Chrome shared by every capability page + the /usluge/ hub. */
  readonly capabilityPage: {
    readonly hubMetaTitle: string;
    readonly hubMetaDescription: string;
    readonly hubHeading: string;
    readonly hubIntro: string;
    readonly kicker: string;
    readonly includesHead: string;
    readonly includesKicker: string;
    readonly examplesHead: string;
    readonly processHead: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
    readonly backToAll: string;
  };

  /** Chrome shared by every platform page + the /platforme/ hub. */
  readonly platformPage: {
    readonly hubMetaTitle: string;
    readonly hubMetaDescription: string;
    readonly hubHeading: string;
    readonly hubIntro: string;
    readonly kicker: string;
    readonly buildsHead: string;
    readonly buildsKicker: string;
    readonly relatedHead: string;
    /** The gatekept trust block: HOW we connect is craft, not content. One block for the
     *  whole page — never per-platform mechanics (Daniel, 2026-08-05). */
    readonly accessHead: string;
    readonly accessBody: string;
    readonly ctaPrimary: string;
    readonly backToAll: string;
  };

  /** Chrome shared by every industry page + the /za/ hub; per-industry content lives
   *  in the industries content collection. */
  readonly industryPage: {
    readonly hubMetaTitle: string;
    readonly hubMetaDescription: string;
    readonly hubHeading: string;
    readonly hubIntro: string;
    readonly kicker: string;
    readonly painsHead: string;
    readonly deliverablesHead: string;
    readonly deliverablesKicker: string;
    readonly processHead: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
    readonly backToAll: string;
  };

  /**
   * Chrome for the /povezivanje/ family — one page per pair of programs, plus its hub.
   * Unlike the other hubs these pages get URLs of their own, because the whole reason a
   * pair exists is a search query naming a specific program.
   */
  readonly connectionPage: {
    readonly hubMetaTitle: string;
    readonly hubMetaDescription: string;
    readonly hubHeading: string;
    readonly hubIntro: string;
    readonly kicker: string;
    readonly groupLabel: string;
    readonly doorHead: string;
    readonly stepsHead: string;
    readonly boundaryHead: string;
    readonly prepareHead: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
    readonly backToAll: string;
    readonly viewAll: string;
  };

  /** The /work pages. The card link text is reused from home.work.readMore so the
   *  two places that say "read the case study" can never drift apart. */
  /** The 404 page. Reachable by any typo, so it must speak the site's language. */
  readonly notFound: {
    readonly metaTitle: string;
    readonly eyebrow: string;
    readonly heading: string;
    readonly body: string;
    readonly home: string;
    readonly work: string;
  };

  /**
   * The before/after section: the same Monday, twice. The left card is deliberately
   * disordered and the right is deliberately calm — the layout carries the argument, so
   * the copy does not have to explain it.
   */
  readonly beforeAfter: {
    readonly badge: string;
    readonly headingLead: string;
    readonly headingEm: string;
    readonly before: {
      readonly title: string;
      readonly intro: string;
      readonly notes: readonly Note[];
      readonly footer: string;
    };
    readonly after: {
      readonly title: string;
      readonly body: string;
      readonly listTitle: string;
      readonly items: readonly Done[];
      readonly footer: string;
    };
  };

  /**
   * The "how it starts" section, modelled closely on the reference Daniel picked
   * (automationagency.com's Concierge block): step rail on the left with the first step
   * highlighted, a chat window on the right showing the conversation that opens an
   * engagement. Deliberately BROAD — the user's message names several different chores,
   * because one specific workflow here would read as "that workflow is the product".
   */
  readonly demo: {
    readonly headingLead: string;
    readonly headingEm: string;
    readonly intro: string;
    /** The booking CTA under the step rail — the section's only way out. */
    readonly cta: string;
    readonly steps: readonly [DemoStep, DemoStep, DemoStep, DemoStep];
    readonly hint: {
      readonly title: string;
      readonly body: string;
    };
    /** Window chrome + who is speaking. The messages themselves live per-step,
     *  because the step rail switches between them. */
    readonly chat: {
      readonly windowTitle: string;
      readonly windowCaption: string;
      readonly agentName: string;
      readonly agentRole: string;
      readonly userName: string;
      readonly inputPlaceholder: string;
    };
  };

  /**
   * The dedicated pricing page (/pricing), modelled on the reference's structure but
   * not its tactics: no billing toggle (nothing is subscribed to), no countdown bonus
   * (fake urgency), and the sprint stays unpriced — "fiksna cijena" set by the
   * Blueprint is the offer, per the 2026-08-03 decision.
   */
  readonly pricingPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly headingLead: string;
    readonly headingEm: string;
    readonly intro: string;
    /** Ribbon on the featured (middle) card. */
    readonly ribbon: string;
    readonly plans: readonly [Plan, Plan, Plan];
    readonly compare: {
      readonly heading: string;
      readonly kicker: string;
      /** Column headers: Kyuro, DIY, hire, agency. */
      readonly cols: readonly [string, string, string, string];
      readonly rows: readonly [
        { readonly label: string; readonly cells: readonly [CompareCell, CompareCell, CompareCell, CompareCell] },
        { readonly label: string; readonly cells: readonly [CompareCell, CompareCell, CompareCell, CompareCell] },
        { readonly label: string; readonly cells: readonly [CompareCell, CompareCell, CompareCell, CompareCell] },
        { readonly label: string; readonly cells: readonly [CompareCell, CompareCell, CompareCell, CompareCell] },
      ];
    };
    readonly faq: {
      readonly heading: string;
      readonly items: readonly [
        { readonly q: string; readonly a: string },
        { readonly q: string; readonly a: string },
        { readonly q: string; readonly a: string },
        { readonly q: string; readonly a: string },
        { readonly q: string; readonly a: string },
      ];
    };
  };

  readonly workPage: {
    readonly index: {
      readonly metaTitle: string;
      readonly metaDescription: string;
      readonly eyebrow: string;
      readonly head: string;
      readonly lede: string;
    };
    readonly detail: {
      readonly next: string;
      readonly ctaTitle: string;
      readonly ctaBody: string;
      readonly ctaButton: string;
    };
  };
}
