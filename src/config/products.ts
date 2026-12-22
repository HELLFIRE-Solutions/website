/**
 * Product facts that do not depend on the language: names and the product-site URL.
 *
 * The public copy of the products block (home-page "Products" section, PATH 3,
 * the S-04 segment, llms.txt and the JSON-LD Product) lives in the language
 * dictionaries: `products` in src/i18n/en.ts and src/i18n/de.ts.
 *
 * Shown only when `publish.products_block` is true (src/config/site.ts).
 * The link to the product site is shown only when `publish.lamachine_link` is true.
 *
 * The build checks the rendered block in every language for words that must
 * never appear in it (prices, hosting, ...): see scripts/products-check.mjs.
 */
import { legal } from './site';

/** Company name, with the legal form once it is registered (from site.ts). */
export const makerName = legal.legalForm
  ? `${legal.companyName} ${legal.legalForm}`
  : legal.companyName;

export const laMachine = {
  name: 'La Machine',
  link: { href: 'https://lamachine.dev' },
};
