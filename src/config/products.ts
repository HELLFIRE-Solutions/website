/**
 * Products shown in the home-page "Products" section, in llms.txt and in the
 * Organization JSON-LD on /. Every string here is public copy.
 *
 * Shown only when `publish.products_block` is true (src/config/site.ts).
 * The link to the product site is shown only when `publish.lamachine_link` is true.
 *
 * The build checks the rendered block for words that must never appear in it
 * (prices, hosting, ...): see scripts/products-check.mjs.
 */
import { legal } from './site';

/** Company name, with the legal form once it is registered (from site.ts). */
export const makerName = legal.legalForm
  ? `${legal.companyName} ${legal.legalForm}`
  : legal.companyName;

export const productsSection = {
  label: 'PRODUCTS',
  title: 'What we build.',
  lead:
    'Complete systems that we build and sell as products. The module catalogue under ' +
    '“What we do” is the layer underneath: single agents and tools, used as building blocks.',
  modulesLink: 'SEE THE BUILDING BLOCKS',
};

export const laMachine = {
  tag: 'PRODUCT 01',
  name: 'La Machine',
  line: 'Web · App · Back Office · AI Agents',
  maker: `A product of ${makerName}.`,
  summary:
    'A ready system for small food businesses: their own ordering shop, a back office for ' +
    'orders, menu and prices, a kitchen board, and AI helpers.',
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
  link: { href: 'https://lamachine.dev', label: 'Visit lamachine.dev' },
};

/**
 * "How a product is built" strip inside the products block, plus the
 * "In development" tile (no product names, dates or promises).
 */
export const productBuild = {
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
  next: {
    name: 'In development',
    text: 'Further products are assembled from the same building blocks. Have a trade in mind?',
    cta: 'Tell us.',
  },
};

/**
 * Product development as the third way to work with us: the "What we do"
 * section (PATH 3), the hero link and the header nav link. All of it is shown
 * only when `publish.products_block` is true; with the switch off the page
 * keeps its two-path wording.
 */
export const productPath = {
  /** "What we do" title and lead while PATH 3 is shown. */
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
  /** Hero: secondary link to the products block, and the paths link with the new count. */
  heroProductsLink: 'SEE OUR PRODUCTS',
  heroPathsLink: 'SEE THE THREE PATHS',
  /** Header nav link to #products. */
  navLabel: 'Products',
};

/**
 * "Who it's for" segment S-04 on the home page. The tile itself is always
 * shown; only its link to #products follows `publish.products_block`.
 */
export const foodSegment = {
  num: 'S-04',
  name: 'Small food businesses',
  desc:
    'Restaurants, takeaways and cafés that want their own ordering, back office and kitchen ' +
    'board instead of a delivery platform.',
  link: `SEE ${laMachine.name.toUpperCase()}`,
};

/** One-paragraph description: used by llms.txt and the JSON-LD Product (name + description). */
export const laMachineDescription =
  `${laMachine.summary} Sold once, as the owner’s property: no subscription and no ` +
  `commission per order. A product of ${makerName}.`;
