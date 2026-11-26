/**
 * Copy for the English home page (`/`) and the steps on the English about page.
 *
 * **English only, and therefore NOT part of src/i18n/**, for the same reason
 * `src/offers/copy.ts` and `src/survey/copy.ts` are not: the English home (2026-10) has its
 * own structure — five services, three audiences, four steps, an FAQ — and the Croatian home
 * at /hr/ is not being rewritten. Putting this in en.ts would break the shape check that keeps
 * the two dictionaries describing the same site, or force dead Croatian keys.
 *
 * ⛔ Every string below is verbatim from docs/COPY-EN-2026-10.md (it passed humanizer +
 * copycheck there). Edit the doc first, then this file — never the other way round. The two
 * video-control labels are the only strings not from the doc; they went through copy-pass
 * on their own.
 */

export interface Titled {
  readonly name: string;
  readonly desc: string;
}

export interface WorkItem extends Titled {
  /** Case-study slug under /work/. Absent = no public page to link to (Expono). */
  readonly slug?: string;
}

export const HOME_EN = {
  hero: {
    heading: "We build around your business",
    lede: "We build automation, AI workflows and custom software for businesses, founders and agencies, from the Monday report to a product you need built.",
    ctaPrimary: "Book a free call",
    ctaSecondary: "See our work",
    points: [
      "Fixed scope agreed before work starts.",
      "You own the code and documentation.",
      "Builds include a 30-day defect warranty.",
    ],
  },

  video: {
    pause: "Pause video",
    play: "Play video",
  },

  services: {
    head: "What we build",
    items: [
      {
        name: "Automation that runs unattended",
        desc: "We automate the Monday report, follow-ups and data transfers between your tools. We monitor the workflow so it stays quiet until something needs a person.",
      },
      {
        name: "Connections between your existing tools",
        desc: "We connect the tools you already pay for, including your CRM, calendar, forms, email and spreadsheets. Data moves through documented APIs, so an inquiry can reach the CRM without someone copying it over.",
      },
      {
        name: "AI inside your workflows",
        desc: "We build AI into the work itself: reading and sorting documents and emails, classifying incoming items, routing them and drafting replies for a person to approve.",
      },
      {
        name: "Custom software",
        desc: "We build internal tools, dashboards, web apps and MVPs. We agree on the scope before building, and you steer the work along the way.",
      },
      {
        name: "Ads connected to revenue",
        desc: "We connect ad accounts to your CRM so revenue can be traced back to the ad that brought the buyer. We read the account; you keep control of the budget.",
      },
    ] satisfies readonly Titled[],
    toolsLabel: "Tools we work with:",
    tools:
      "n8n, Make, Zapier, Airtable, HubSpot, Attio, Supabase, Python, REST APIs, Claude, ChatGPT, WhatsApp, Telegram, Brevo, Mailchimp, WordPress, Meta, Google.",
  },

  audiences: {
    head: "Who we work with",
    items: [
      {
        name: "Business owners",
        desc: "Your people still copy data between programs, chase follow-ups or assemble reports by hand. We start with one workflow and work out what software can take off their hands.",
      },
      {
        name: "Founders and startups",
        desc: "You need an MVP, a web app, an internal tool or an AI feature built. We turn the idea into a written scope and build with your input along the way.",
      },
      {
        name: "Agencies",
        desc: "You sell automation, AI or software to your clients and need a team to build it behind you. We scope the work with you and agree on the delivery before building.",
      },
    ] satisfies readonly Titled[],
  },

  work: {
    head: "See what we've built",
    intro:
      "Our work includes systems running unattended, a tool in pilot and a product we build and run ourselves.",
    items: [
      {
        name: "Ad attribution",
        slug: "ad-attribution",
        desc: "We connected inquiries to sales and found that the lowest-cost inquiry type had produced no sales in a year, so that channel was shut down.",
      },
      {
        name: "Semantic memory",
        slug: "semantic-memory",
        desc: "We made context from 14 projects searchable in under two seconds, using hardware we own without a third-party cloud.",
      },
      {
        name: "Autonomous newsroom",
        slug: "autonomous-newsroom",
        desc: "We built a system that tracks and filters sources and publishes 24 articles a day without routine editing, work a manual newsroom would need about a dozen people to handle.",
      },
      {
        name: "Capture management",
        slug: "capture-management",
        desc: "We moved sales that run for quarters across several partners out of email and spreadsheets into a deliberately narrow tool, currently in pilot.",
      },
      {
        name: "Vehicle pricing",
        slug: "vehicle-pricing",
        desc: "We automated tax and cost calculations across a vehicle catalog, with uncertain cases sent to manual review.",
      },
      {
        name: "Outbound engine",
        slug: "outbound-engine",
        desc: "We built an outbound engine sending to 24,000 contacts, with a complete record of what each contact was sent.",
      },
      {
        name: "Expono",
        desc: "We're building and running our own platform for expo and event organizers, covering registrations, exhibitors, floor plans and accreditation.",
      },
    ] satisfies readonly WorkItem[],
  },

  process: {
    head: "How we work",
    steps: [
      {
        name: "Talk through the work",
        desc: "We start with a free call about one workflow or product idea, and we say so if software isn't the answer.",
      },
      {
        name: "Agree on the scope",
        desc: "The scope goes in writing, with a fixed price agreed before work starts.",
      },
      {
        name: "Build with your input",
        desc: "You steer the build along the way, while it's still cheap to change course.",
      },
      {
        name: "Hand over the work",
        desc: "You own the code and documentation, and the build includes a 30-day warranty on defects.",
      },
    ] satisfies readonly Titled[],
  },

  faq: {
    head: "FAQ",
    items: [
      {
        q: "Why aren't prices listed on the site?",
        a: "We start with a free call about your workflow or product idea. Then we put the scope in writing and agree on a fixed price before work starts.",
      },
      { q: "Who owns the code?", a: "You own the code and documentation." },
      {
        q: "Can you build behind our agency under NDA or white-label?",
        a: "We build for agencies serving their own clients. NDA and white-label arrangements are agreed in the scope.",
      },
      {
        q: "Can you connect the tools we already use?",
        a: "We connect through documented APIs. If a job requires screen-scraping robots that click through other people's interfaces, we decline it.",
      },
      {
        q: "Do you manage our ad budget?",
        a: "We connect ad accounts to your CRM so you can trace revenue back to the ad. We read the account and never run your budget.",
      },
      {
        q: "What support is included, and what happens after the warranty?",
        a: "The build includes a 30-day warranty on defects. For support after that, we agree that in the scope.",
      },
    ],
  },

  ctaBand: {
    title: "Tell us what needs building",
    body: "Bring one workflow or product idea, and we'll use a free call to work out whether we can help.",
    cta: "Book a free call",
  },
} as const;
