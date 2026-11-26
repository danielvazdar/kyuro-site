import type { Copy } from "./types";
import { HOME_EN } from "../home-en/copy";

const STEPS_EN = HOME_EN.process.steps;

/**
 * English copy — the VARIANT language (Croatian is primary; see hr.ts).
 *
 * Every string here was lifted verbatim from the pages as they were deployed on
 * 2026-08-03 (commit 3d72256, the version reconciled with the decided offer), so
 * introducing i18n changed the mechanism and not a single English word.
 */
export const en: Copy = {
  meta: {
    title: "Kyuro | Automation, AI systems and custom software",
    description:
      "We build automation, AI systems and custom software for businesses, founders and agencies. Tell us about one workflow or product idea.",
  },

  nav: {
    services: "Services",
    work: "Work",
    pricing: "Pricing",
    about: "About",
    industries: "Industries",
    platforms: "Platforms",
    connections: "Connections",
    bookCall: "Book a call",
    contact: "Contact",
    menu: "Menu",
  },

  footer: {
    privacy: "Privacy",
    security: "Security",
    terms: "Terms",
    refunds: "Refunds",
    cookieSettings: "Cookie settings",
    rights: "© 2026 Kyuro. All rights reserved.",
    company: "Kyuro",
    contact: "Contact",
    tagline: "We build automation, AI systems and custom software.",
  },

  languageSwitch: "Hrvatski",

  consent: {
    title: "Cookies",
    // ⚖️ Legal text — see the note on the Croatian twin. Meta is a JOINT CONTROLLER with
    // us for pixel event data, not our processor.
    text: "We use the Meta advertising pixel and the Google Ads tag to measure our ads. Both stay off unless you accept — nothing is set before you choose. Site analytics are cookieless and run either way. If you accept, we and Meta Platforms Ireland Ltd. collect that visit data as joint controllers, and Google Ireland Limited receives it as an independent controller.",
    privacyLink: "Privacy",
    reject: "Reject",
    accept: "Accept",
  },

  home: {
    // See hr.ts — the counter is the sum of these rows, arithmetic not a claim.
    heroVisual: {
      title: "Your system",
      caption: "example",
      savedLabel: "Saved today",
      // Six rows, matching hr.ts — the copy files are shape-checked against each other
      // at build time, so the row count is not a per-language choice. The rest of the
      // English homepage still carries the old "systems that take over your chores"
      // message; it is translated after Daniel signs off on the Croatian.
      rows: [
        { text: "Bank statement prepared for import into the accounting program", minutes: 15, time: "07:58" },
        { text: "Web registration added to the participant list", minutes: 15, time: "08:04" },
        { text: "Sales program data prepared for accounting", minutes: 25, time: "08:19" },
        { text: "Registration data carried over to accreditation", minutes: 10, time: "08:36" },
        { text: "Form data written into the spreadsheet", minutes: 30, time: "08:52" },
        { text: "Ad enquiry added to the client record, with the campaign name", minutes: 20, time: "09:15" },
      ],
      alt: "Example of data moving between programs with an illustrative time estimate: a statement prepared for accounting, a registration added to the participant list, accreditation prepared, and the source of an enquiry recorded.",
    },

    hero: {
      badge: "Systems that run 24/7, on their own",
      eyebrow: "Kyuro — AI systems consultancy, Croatia",
      headingLead: "Software that works",
      headingEm: "while you don't.",
      lede: "We find the work your business still does by hand, take one workflow apart to see what it really costs, and build the fix for a price agreed before anything starts.",
      ctaPrimary: "Book a free Fit Call",
      ctaSecondary: "See the work",
      points: [
        "Price known before work starts",
        "No monthly retainer",
        "30-day warranty",
      ],
    },

    services: {
      head: "What we build",
      kicker: "what we do with our own hands",
      items: [
        {
          name: "Automations that run unattended",
          desc: "The report assembled by hand every Monday, the follow-up nobody sent, the data copied between two screens. Built to run on its own, monitored, and quiet until something genuinely needs you.",
        },
        {
          name: "Systems that finally talk to each other",
          desc: "The tools you already pay for, connected. Enquiries reach the CRM, the CRM reaches the calendar, and nothing depends on somebody remembering to paste it.",
        },
        {
          name: "Operational tools",
          desc: "Dashboards and small internal apps that remove one specific chore — scoped in days, used every morning.",
        },
        {
          name: "Ads, wired to what they actually produced",
          desc: "Reading your ad account to find what the spend really returned, and connecting your advertising to your CRM so revenue can be traced back to the ad that caused it. We read your account — we never take the keys to your budget.",
        },
      ],
    },

    work: {
      head: "Systems in production",
      kicker: "selected work",
      readMore: "read the case study →",
    },

    // Homepage pricing section REMOVED (Daniel, 2026-08-05): no prices on the homepage,
    // full pricing lives on /pricing (pricingPage below).
    process: {
      head: "How we work",
      kicker: "process",
      intro:
        "Kyuro comes from the Latin “*curo*” — to care for, to attend to. Which is why we never start with the build. Every engagement takes the same path: a conversation, a written plan at a fixed price, the build, and a warranty — so you know exactly what you get, and what it costs, before anything begins.",
      // English steps come from the English home (one story on /, /about/, /usluge/ and /za/);
      // spelled out as a tuple because Steps is a 4-tuple and HOME_EN's steps are an array.
      steps: [STEPS_EN[0], STEPS_EN[1], STEPS_EN[2], STEPS_EN[3]],
    },

    industries: {
      head: "Manual work looks different in every trade",
      kicker: "for your industry",
      viewAll: "All industries →",
    },

    ctaBand: {
      title: "Which task keeps repeating in your business?",
      body: "Describe one process your company still does by hand. We'll check whether it can be automated — and if a system isn't the right answer, we'll tell you that straight away too.",
      cta: "Book a free Fit Call",
    },
  },

  industryPage: {
    hubMetaTitle: "Automation across industries — Kyuro",
    hubMetaDescription:
      "Manual work looks different in retail, in hospitality and on a building site. Pick your industry and see what a system can take over.",
    hubHeading: "For your industry",
    hubIntro:
      "Manual work looks different in a shop than on a building site. Pick your industry and see what usually gets done by hand there — and which parts a system can take over.",
    kicker: "for your industry",
    painsHead: "Sound familiar?",
    deliverablesHead: "What the system takes over",
    deliverablesKicker: "concrete, task by task",
    processHead: "How we get there",
    ctaPrimary: "Book a free Fit Call",
    ctaSecondary: "See the work",
    backToAll: "← All industries",
  },


  connectionPage: {
    hubMetaTitle: "Connecting business programs — Synesis, Pantheon, ePoslovanje, FINA — Kyuro",
    hubMetaDescription:
      "Connections between the programs Croatian companies run: bank statements, web shops, e-invoices and client records. What each program supports and what Kyuro builds.",
    hubHeading: "Connections",
    hubIntro:
      "Each connection gets its own page because each program has its own documented way in. Every page states what the destination program actually supports, what we build, and where the line is.",
    kicker: "program to program",
    groupLabel: "Destination",
    doorHead: "What the program supports",
    stepsHead: "How it runs",
    boundaryHead: "What this does not do",
    prepareHead: "What to have ready",
    ctaPrimary: "Book a free call",
    ctaSecondary: "See examples",
    backToAll: "← All connections",
    viewAll: "All connections →",
  },

  stack: {
    kicker: "systems we work with",
    headingLead: "We connect to the systems",
    headingEm: "you already use.",
    intro:
      "These are the tools we work in every day. We do not ask you to replace what you already use — the first question is always whether the existing system can be connected.",
    categoryLabel: "Category",
    viewAll: "All platforms →",
    groups: [
      // Present so the two copy files keep the same shape; the group renders nothing in
      // English until the Croatian platform pages have English counterparts.
      { key: "hr", name: "Croatian business systems" },
      { key: "automation", name: "Automation" },
      { key: "ai", name: "Artificial intelligence" },
      { key: "ads", name: "Ads and messaging" },
      { key: "crm", name: "CRM and sales" },
      { key: "email", name: "E-mail" },
      { key: "leads", name: "Data collection" },
      { key: "data", name: "Data and documents" },
      { key: "web", name: "Web and custom code" },
    ],
  },

  proof: {
    kicker: "what actually runs",
    headingLead: "We measure success in",
    headingEm: "weeks, not slide decks.",
    intro:
      "This is not a list of what we could build. This is what it looks like when a process runs itself: it starts, works through its steps and reports back — with nobody pressing a button every morning.",
    // ⚖️ See the note on the Croatian twin: these boxes are drawings, so the badge says
    // so. It is the word that changes if a real recording ever lands in public/proof/.
    liveBadge: "illustration",
    items: [
      {
        asset: "n8n",
        label: "Automation",
        caption: "Processes running unattended, 24 hours a day",
        alt: "Illustration of an automation: steps running one after another, finishing on its own.",
      },
      {
        asset: "claude-code",
        label: "Building",
        caption: "An internal tool built in hours, not months",
        alt: "Illustration of a build: one command, a few processing steps, a finished report.",
      },
      {
        asset: "dashboard",
        label: "Dashboard",
        caption: "One screen for the numbers you check every day",
        alt: "Illustration of a dashboard: figures and a chart filling in by themselves.",
      },
    ],
  },

  capabilityPage: {
    hubMetaTitle: "Business process automation — Kyuro",
    hubMetaDescription:
      "Four things we do with our own hands: automating repetitive work, connecting tools, internal tools, and wiring ads to results.",
    hubHeading: "What we do",
    hubIntro:
      "We build software around the work you need done. That might mean connecting a form to your CRM, adding AI document sorting or building a web app from scratch. We start with one workflow or product idea and agree on a written scope before work begins.",
    kicker: "what we do",
    includesHead: "What's included",
    includesKicker: "concrete, not a feature list",
    examplesHead: "What it looks like in practice",
    processHead: "How we get there",
    ctaPrimary: "Book a free Fit Call",
    ctaSecondary: "See the work",
    backToAll: "← Everything we do",
  },

  platformPage: {
    hubMetaTitle: "Business automation tools — Kyuro",
    hubMetaDescription:
      "The tools Kyuro works with: Meta, Telegram, n8n, Make.com, Zapier, Claude, ChatGPT, Google, WordPress and custom code.",
    hubHeading: "The tools we work with",
    hubIntro:
      "We don't sell tools and we won't make you replace what you already use. This is what we work with every day — and what we actually build on each one.",
    kicker: "platforms and tools",
    buildsHead: "What we build on this",
    buildsKicker: "concrete, not a feature list",
    relatedHead: "Often paired with",
    accessHead: "How we connect",
    accessBody:
      "Securely, with your approval and under your oversight — your accounts stay yours, and nothing happens without agreement. Exactly how we do it is part of the craft: we walk through the details on a call, for your specific case.",
    ctaPrimary: "Book a free Fit Call",
    backToAll: "← All platforms",
  },

  notFound: {
    metaTitle: "Page not found — Kyuro",
    eyebrow: "404 — not found",
    heading: "This page doesn't exist.",
    body: "The address may have a typo, or the page moved. Everything we've shipped is reachable from the homepage.",
    home: "Back to the homepage",
    work: "See the work",
  },

  beforeAfter: {
    badge: "Imagine this",
    headingLead: "It's Monday morning.",
    headingEm: "Everything is already done.",
    before: {
      title: "Your Monday today",
      intro: "You open the laptop. It all lands at once:",
      notes: [
        { text: "Copy the orders into the spreadsheet" },
        { text: "Reply to Friday's enquiries", urgent: true },
        { text: "Send that quote ??" },
        { text: "Raise the invoices" },
        { text: "Chase the unpaid ones", stale: true },
        { text: "Update stock" },
        { text: "Build the report for the meeting" },
      ],
      footer: "The real work waits for \u201Ctomorrow\u201D again.",
    },
    after: {
      title: "Your Monday with us",
      body: "You open the laptop with a coffee. The weekend's enquiries already have answers, the quotes are drafted, and the report is waiting in your inbox. You spend the morning on the business instead of the paperwork \u2014 because the system worked while you didn't.",
      listTitle: "THIS WEEK — HANDLED:",
      items: [
        { text: "Enquiries from the site \u2014 answered in 4 seconds", done: true },
        { text: "Orders copied into the system", done: true },
        { text: "Quotes drafted from the template", done: true },
        { text: "Invoices raised and sent", done: true },
        { text: "Payment reminders sent", done: true },
        { text: "Call the two customers who want to meet", done: false },
      ],
      footer: "The only thing left for you",
    },
  },

  demo: {
    headingLead: "It all starts with",
    headingEm: "one conversation.",
    intro: "No deck, no commitment. Describe what's bothering you — in your own words — and we'll tell you whether it can be fixed, what that costs, and whether it's even worth it.",
    cta: "Book a free Fit Call",
    // See hr.ts — the rail is a tab list and each step carries its own slice of the
    // same conversation, from the first message to the delivered system.
    steps: [
      {
        title: "Describe the problem",
        desc: "Like a message to a colleague: what's done by hand, how often, and by whom.",
        messages: [
          {
            from: "agent",
            text: "Ready when you are — which job takes up most of your time?",
          },
          {
            from: "user",
            text: "Web enquiries go unanswered for days, I write quotes in the evening, and I retype the same data into two programs. Can that be sorted?",
          },
        ],
      },
      {
        title: "The diagnosis — Blueprint",
        desc: "We take that workflow apart end to end and specify the fix, with the price in writing.",
        messages: [
          {
            from: "agent",
            text: "We took all three apart. Most of the time goes on retyping data — that's the first thing we'd take over. The document has the scope, the fix and the build price.",
            note: "Blueprint — proposed solution",
          },
          {
            from: "user",
            text: "First time anyone has shown me in black and white where the time goes.",
          },
        ],
      },
      {
        title: "You approve",
        desc: "Nothing gets built until you approve the scope and the price.",
        messages: [
          {
            from: "agent",
            text: "The scope and price are in the document and they don't move mid-build. Until you say go, nothing gets built.",
          },
          {
            from: "user",
            text: "Scope approved. Let's go.",
          },
        ],
      },
      {
        title: "We build",
        desc: "The sprint: we build the system, test it and hand it over with a 30-day warranty.",
        messages: [
          {
            from: "agent",
            text: "The system is handed over and running. For the next 30 days we fix any defects free of charge.",
          },
          {
            from: "user",
            text: "Enquiries get an answer immediately now, and quotes go out the same day. I've got my evenings back.",
          },
        ],
      },
    ],
    hint: {
      title: "Not sure where to start?",
      body: "Just describe your working week. We'll find the task that's most worth automating together.",
    },
    chat: {
      windowTitle: "Conversation",
      windowCaption: "example conversation",
      agentName: "Kyuro",
      agentRole: "Kyuro",
      userName: "Marija",
      inputPlaceholder: "Describe what's bothering you…",
    },
  },

  pricingPage: {
    metaTitle: "Business automation pricing — Kyuro",
    metaDescription:
      "A free intro call, a €399 diagnosis credited in full against the build, and a sprint at a fixed price confirmed before work starts. No subscriptions.",
    headingLead: "A price without surprises.",
    headingEm: "And without subscriptions.",
    intro:
      "We don't sell packages or monthly plans. Every engagement takes the same path: a free call, a paid diagnosis, and a build priced in writing — before anything starts.",
    ribbon: "The first priced step",
    plans: [
      {
        name: "Fit Call",
        price: "free",
        priceNote: "30 minutes",
        desc: "A conversation about one concrete process — and an honest answer on whether it's worth continuing at all.",
        features: [
          "A 30-minute video call, no deck",
          "We walk through the process that bothers you",
          "An assessment of whether it's worth automating",
          "If software isn't the answer — you hear it right away",
        ],
        cta: "Book the call",
        foot: "No commitment of any kind",
      },
      {
        name: "Blueprint",
        price: "€399",
        priceNote: "one-time",
        desc: "The diagnosis. The process taken apart end to end, with the fix defined and the build priced.",
        features: [
          "The process analysed end to end",
          "A written proposal of the fix",
          "Exact scope and build price — in writing",
          "The full €399 comes off the Sprint",
        ],
        cta: "Start with a call",
        foot: "If you proceed to the build, the Blueprint cost you nothing",
      },
      {
        name: "Sprint",
        price: "fixed price",
        priceNote: "set by the Blueprint",
        desc: "The agreed system, built at a price confirmed in writing before work starts.",
        features: [
          "Exactly what the Blueprint defines gets built",
          "No hourly billing, no surprise line items",
          "Tested, documented, and handed over to you",
          "30-day warranty + 3 support tickets",
        ],
        cta: "It all starts with a call",
        foot: "30-day warranty on everything delivered",
      },
    ],
    compare: {
      heading: "How does this compare to the alternatives?",
      kicker: "an honest comparison",
      cols: ["Kyuro", "DIY with tools", "Hiring someone", "A classic agency"],
      rows: [
        {
          label: "Who does the work",
          cells: [
            { text: "The person who builds it", note: "no intermediaries", tone: "good" },
            { text: "You", note: "on top of the business you already run", tone: "" },
            { text: "A new employee", note: "who must be found and trained", tone: "" },
            { text: "The agency's team", note: "you pay their overhead too", tone: "" },
          ],
        },
        {
          label: "Price",
          cells: [
            { text: "Known before work starts", note: "in writing, from the Blueprint", tone: "good" },
            { text: "Subscriptions add up", note: "tool by tool, month by month", tone: "" },
            { text: "Salary and contributions", note: "before the first result", tone: "bad" },
            { text: "Hourly or retainer", note: "the bill grows with the project", tone: "bad" },
          ],
        },
        {
          label: "Monthly obligations",
          cells: [
            { text: "None", note: "no subscription, no retainer", tone: "good" },
            { text: "Monthly licences", note: "plus time you never see billed", tone: "" },
            { text: "A permanent commitment", note: "regardless of workload", tone: "bad" },
            { text: "A retainer", note: "often a condition of working", tone: "bad" },
          ],
        },
        {
          label: "After delivery",
          cells: [
            { text: "The system is yours", note: "documented, with a 30-day warranty", tone: "good" },
            { text: "Everything still depends on you", note: "", tone: "" },
            { text: "The knowledge leaves with the person", note: "if they leave", tone: "bad" },
            { text: "Dependence on the agency", note: "they hold the keys", tone: "bad" },
          ],
        },
      ],
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "Why is the diagnosis paid?",
          a: "Because the Blueprint is a concrete deliverable: the process analysed, the fix defined, the build priced — not a sales conversation. If you proceed to the build, the full €399 is credited, so the diagnosis cost you nothing.",
        },
        {
          q: "What if I don't want to continue after the Blueprint?",
          a: "The Blueprint is yours to keep. It's a usable document with a defined solution — you can act on it later, with us or with anyone else.",
        },
        {
          q: "Is there a subscription or monthly maintenance?",
          a: "No. We don't sell retainers or maintenance plans. The delivered system is yours, documented. Defects are fixed free for the first 30 days, and further work is agreed separately — again with the price up front.",
        },
        {
          q: "How long does it all take?",
          a: "It depends on the scope, so we don't promise timelines we haven't verified. You get the time frame in the Blueprint — in writing, before you decide on the build.",
        },
        {
          q: "What if something doesn't work after delivery?",
          a: "For the first 30 days every defect is fixed free, with no limit on reports. You also have 3 support tickets for questions that aren't defects.",
        },
      ],
    },
  },

  workPage: {
    index: {
      metaTitle: "Business process automation examples — Kyuro",
      metaDescription:
        "Case studies of systems Kyuro designed, built, and runs in production: automation, outbound, infrastructure, internal tools, and product.",
      eyebrow: "Selected work",
      head: "Systems in production",
      lede: "Not mockups — running systems. Each case study covers what we built, why it's shaped that way, and what it does every day.",
    },
    detail: {
      next: "next case study",
      ctaTitle: "Want something like this?",
      ctaBody: "Thirty minutes on what it should do and what it replaces. Free, no deck.",
      ctaButton: "Book a free Fit Call",
    },
  },
};
