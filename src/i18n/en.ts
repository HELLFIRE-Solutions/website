/**
 * English copy of the public pages (/, /communicator), the header, the footer
 * and the chat. Every user-visible string of those pages lives here or in
 * de.ts; the markup in src/views/ and src/components/ is shared by both languages.
 *
 * This file defines the shape of a dictionary (`Dict`). de.ts must have exactly
 * the same keys: `astro check` reports a missing or extra key, and the build
 * fails on one too (see src/i18n/index.ts).
 */
import { contact } from '../config/site';
import { laMachine, makerName } from '../config/products';

const productSummary =
  'A ready system for small food businesses: their own ordering shop, a back office for ' +
  'orders, menu and prices, a kitchen board, and AI helpers.';

export const en = {
  meta: {
    ogLocale: 'en_US',
    /** Organization JSON-LD (every page). */
    orgSlogan: 'We install an AI department into your business.',
    orgDescription:
      'Fast, trusted AI-agent implementation for mid-market business: ready-to-deploy AI modules and AI-engineering outstaffing.',
  },

  header: {
    products: 'Products',
    what: 'What we do',
    trust: 'Trust',
    contacts: 'Contacts',
    message: 'Message us',
    back: 'Back to site',
    /** Accessible name of the EN | DE switch. */
    language: 'Language',
    /** Link titles of the switch on a page that exists in one language only (e.g. /legal). */
    homeEn: 'English home page',
    homeDe: 'German home page',
  },

  footer: {
    tagline: 'Fast, trusted AI-agent implementation for mid-market business.',
    site: 'SITE',
    connect: 'CONNECT',
    legal: 'LEGAL',
    products: 'Products',
    what: 'What we do',
    partnership: 'Partnership',
    who: "Who it's for",
    contact: 'Contact',
    partners: 'Strategic Partners',
    treasury: 'Treasury',
  },

  chat: {
    name: 'HELLFIRE AGENT',
    status: 'GOES TO OUR INBOX — READ BY A PERSON',
    close: 'Close chat',
    placeholder: 'Ask about modules, pricing, timelines…',
    send: 'SEND',
    typing: 'TYPING…',
    greeting:
      'Hi — this chat goes straight to the HELLFIRE inbox. Ask about the modules, contract specialists, or how an engagement starts, and add your email if you want a written answer. A person reads every message; the instant reply is only an automatic acknowledgement.',
    offline: `I couldn't reach our inbox just now — please email ${contact.email} directly and a person will answer.`,
  },

  booking: {
    /** Button label when a booking page is set (and the hero button label). */
    book: 'BOOK A CALL',
    /** Contact-section button label while no booking page is set: it opens an email. */
    bookByEmail: 'BOOK A CALL BY EMAIL',
    /** Subject line of that email. */
    mailSubject: 'Call request',
  },

  home: {
    title: 'HELLFIRE AI Solutions — AI-agent implementation for mid-market business',
    /** Meta description while the products block (PATH 3) is shown. */
    description:
      'Fast, trusted AI-agent implementation for mid-market business, based in Germany: ready-to-deploy AI modules, AI-engineering outstaffing and product development.',
    /** Meta description while products_block is off. */
    descriptionTwoPaths:
      'Fast, trusted AI-agent implementation for mid-market business, based in Germany: ready-to-deploy AI modules and AI-engineering outstaffing.',
    hero: {
      eyebrow: 'AI INFRASTRUCTURE, NOT EXPERIMENTS',
      title: 'We install an AI department into your business.',
      lead:
        'Agents that handle your email, sales, and documents. Engineers who set them up and stay on your team. More revenue, less overhead — with someone accountable for both.',
      twoPathsLink: 'SEE THE TWO PATHS',
    },
    gap: {
      label: 'THE GAP',
      withoutTag: 'WITHOUT IMPLEMENTATION',
      withoutTitle: '"We want AI" stays a slide.',
      withoutText:
        'Pilots that never ship. Toy SaaS products serious companies reject. Enterprise consulting priced for the Fortune 500. The mid-market is left without a real fit.',
      withTag: 'WITH HELLFIRE',
      withTitle: 'An agent running inside your process.',
      withText:
        "Value appears the moment it's live. You get an accountable party who owns the outcome — not a subscription. Model choice is an implementation detail, not an ideology.",
    },
    what: {
      label: 'WHAT WE DO',
      twoTitle: 'Two ways to work with us.',
      twoLead:
        'We install a ready-made AI agent into your business — or place our AI engineers on your team. You can combine both.',
      path1Tag: 'PATH 1',
      path1Title: 'Ready-to-deploy AI solutions',
      viewGithub: 'VIEW ON GITHUB',
      modules: {
        'office-agent': { name: 'Office agent', desc: 'Email, document workflows, internal knowledge base.' },
        'gtm-agent': { name: 'Sales / GTM agent', desc: 'Lead qualification, outbound, sales support.' },
        'rag-01': { name: 'RAG kit', desc: "Search and answers grounded in the company's private data." },
        'uni-tag': { name: 'Agentic-Web Tag', desc: 'Makes your site and catalog visible to other AI agents.' },
        'mcp-dev': { name: 'MCP server', desc: 'Connects your systems into agentic infrastructure.' },
        'inhouse-llm': { name: 'In-house LLM', desc: 'A closed model inside the company — for sensitive data.' },
        custom: { name: 'Custom architecture', desc: 'Anything beyond the standard catalog — built to order.' },
      },
      /** Status of M-06 per its repo (README: "WIP — not started"), so it is not presented as ready. */
      plannedStatus: 'Planned — not built yet',
      nextName: 'In development',
      nextText: "New modules ship as they prove themselves in real deployments. Need something that isn't here yet?",
      tellUs: 'Tell us.',
      path2Tag: 'PATH 2',
      path2Title: 'AI-engineering outstaffing',
      path2Lead:
        'HELLFIRE is a dedicated outstaffing system for AI engineers, architects, and implementation specialists — each verified through public proof of work. Not hourly billing: a "hire a team member" format with a transparent contract and no hidden markups. Our team stays with you, permanently, in whatever form fits:',
      path2Cells: [
        { label: '01 — ON-SITE', desc: 'A specialist embedded in your office, working as part of your team.' },
        { label: '02 — REMOTE', desc: 'The same engagement, without geographic limits — minimum, part-time, or full-time.' },
        { label: '03 — VIA OUR AI AGENT', desc: 'Continuous presence through the agent we install — with the team behind it on the line.' },
      ],
    },
    trust: {
      label: 'STRATEGIC PARTNERS',
      title: 'Backed by more than capital.',
      text:
        "We don't seek passive investors. We seek strategic partners who contribute capital alongside real expertise — in engineering, product, AI, Bitcoin, distribution, legal, finance, partnerships, or business development.",
      note: 'We describe the full process separately — how admission works, and what participation requires.',
      link: 'HOW PARTNERSHIP WORKS',
    },
    who: {
      label: "WHO IT'S FOR",
      title: 'First wave.',
      segments: {
        retail: {
          name: 'E-commerce / retail',
          desc: "Mid-sized businesses that haven't implemented AI yet — and already feel the pressure from competitors who have.",
        },
        travel: {
          name: 'Tour operators & travel',
          desc: 'Small and mid-sized agencies that need a client-facing booking agent without third-party platforms.',
        },
        compliance: {
          name: 'Compliance-first companies',
          desc: "Where GDPR / AI Act compliance isn't a nice-to-have but a requirement of any vendor.",
        },
      },
      regionEuTitle: 'EUROPE — DE',
      regionEuText: 'We work across Europe, with Germany as our base.',
      regionUsTitle: 'US',
      regionUsText: 'Remote engagements, no geographic limits.',
    },
    contact: {
      label: 'CONTACT',
      title: 'The outcome has a name and a face. Meet them.',
      lead:
        'When we reach out, that outreach is already an example of what we install. See it working before you commit to anything.',
      logoAlt: 'HELLFIRE AI Solutions',
    },
    schema: {
      serviceType: 'AI agent implementation',
      catalogName: 'HELLFIRE AI modules',
    },
  },

  /** Products block, PATH 3 and the S-04 segment; shown only while publish.products_block is true. */
  products: {
    section: {
      label: 'PRODUCTS',
      title: 'What we build.',
      lead:
        'Complete systems that we build and sell as products. The module catalogue under ' +
        '“What we do” is the layer underneath: single agents and tools, used as building blocks.',
      modulesLink: 'SEE THE BUILDING BLOCKS',
    },
    laMachine: {
      tag: 'PRODUCT 01',
      line: 'Web · App · Back Office · AI Agents',
      maker: `A product of ${makerName}.`,
      summary: productSummary,
      points: [
        {
          label: 'OWNERSHIP',
          text: 'Sold once, as the owner’s property. No subscription and no commission per order.',
        },
        { label: 'DATA', text: 'The guest database stays in the owner’s own account.' },
        { label: 'MARKET', text: 'Germany first.' },
      ],
      agentsLabel: 'AI AGENTS',
      agents: [
        { name: 'Daily briefing', text: 'a short overview, each morning.' },
        { name: 'Monthly accounting summary', text: 'prepared for the tax adviser.' },
      ],
      stackLabel: 'STACK',
      stack: 'Next.js/React, Postgres on Supabase, a Python agent layer on Claude.',
      linkLabel: 'Visit lamachine.dev',
    },
    /** One-paragraph description: used by llms.txt and the JSON-LD Product (name + description). */
    description:
      `${productSummary} Sold once, as the owner’s property: no subscription and no ` +
      `commission per order. A product of ${makerName}.`,
    /** "How a product is built" strip, plus the "In development" tile (no product names, dates or promises). */
    build: {
      label: 'HOW A PRODUCT IS BUILT',
      steps: [
        {
          num: 'STEP 01',
          name: 'Building blocks',
          text: 'We start from modules in our catalogue: single agents and tools.',
        },
        {
          num: 'STEP 02',
          name: 'One system',
          text: 'They are assembled and tested together as one system for one trade.',
        },
        {
          num: 'STEP 03',
          name: 'Handover',
          text: 'The finished system is handed over as the owner’s property.',
        },
      ],
      nextName: 'In development',
      nextText: 'Further products are assembled from the same building blocks. Have a trade in mind?',
      nextCta: 'Tell us.',
    },
    /**
     * Product development as the third way to work with us: "What we do" (PATH 3),
     * the hero links and the header nav link. With the switch off the page keeps
     * its two-path wording.
     */
    path: {
      whatTitle: 'Three ways to work with us.',
      whatLead:
        'We install a ready-made AI agent into your business, place our AI engineers on your ' +
        'team, or build a complete product for your industry from our modules. You can combine them.',
      tag: 'PATH 3',
      title: 'Product development',
      lead:
        'We assemble our proven modules into one complete system for one industry and sell it ' +
        'as a product: once, as the owner’s property. ' +
        `${laMachine.name} is product 01.`,
      flow: ['Modules', 'One complete system for one industry', 'Sold once, as the owner’s property'],
      link: 'SEE OUR PRODUCTS',
      heroProductsLink: 'SEE OUR PRODUCTS',
      heroPathsLink: 'SEE THE THREE PATHS',
    },
    /** "Who it's for" S-04. The tile is always shown; only its link to #products follows the switch. */
    foodSegment: {
      name: 'Small food businesses',
      desc:
        'Restaurants, takeaways and cafés that want their own ordering, back office and kitchen ' +
        'board instead of a delivery platform.',
      link: `SEE ${laMachine.name.toUpperCase()}`,
    },
  },

  communicator: {
    title: 'Communicator — HELLFIRE AI Solutions',
    description: 'Every channel, one wall. Reach HELLFIRE AI Solutions by chat, email or GitHub.',
    heading: 'Communicator.',
    eyebrow: 'EVERY CHANNEL — ONE WALL',
    chatName: 'AGENT — WRITE HERE',
    emailLabel: 'EMAIL',
    emailSub: 'Answer within one business day.',
    callLabel: 'CALL',
    nostrLabel: 'NOSTR',
    nostrTitle: 'Our Nostr page',
    nostrSub: 'Decentralized channel.',
    blogLabel: 'BLOG',
    blogTitle: 'Read our communication',
    blogSub: 'Deployments, engineering notes, field lessons.',
    githubLabel: 'GITHUB',
    meetLabel: 'MEET',
    meetTitle: 'Book a call',
    hudLabel: 'THIS SITE',
    hudRows: ['REGION — EU-CENTRAL', 'TRACKING — NONE', 'FONTS — SELF-HOSTED'],
    auditLabel: 'COMPLIANCE — WHERE WE STAND',
    badges: ['GDPR-FIRST DESIGN', 'NO ANALYTICS · NO COOKIES', 'CHAT STORED IN THE EU'],
    badgesMuted: ['EU AI ACT — IN PREPARATION', 'NO CERTIFICATIONS CLAIMED YET'],
    statusChat: 'CHAT — OUR OWN INBOX, NO AI MODEL',
    statusTeam: 'TEAM — BERLIN · LA',
    statusResponse: 'RESPONSE < 24H',
  },
};

/** Shape every language dictionary must have. */
export type Dict = typeof en;
