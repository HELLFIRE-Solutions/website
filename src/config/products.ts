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

/** One-paragraph description: used by llms.txt and the JSON-LD Product (name + description). */
export const laMachineDescription =
  `${laMachine.summary} Sold once, as the owner’s property: no subscription and no ` +
  `commission per order. A product of ${makerName}.`;
