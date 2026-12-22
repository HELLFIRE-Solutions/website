/**
 * Site configuration — the one file to edit before a deploy.
 *
 * 1. `legal`   — company data for the Impressum and the Datenschutzerklärung,
 *                read from company.json (see below).
 *                Every field is empty until the company is registered. An empty
 *                required field renders as a visible "noch nicht angegeben"
 *                marker on /legal; nothing here is ever invented.
 * 2. `contact` — public contact channels. A channel with an empty value is not
 *                shown anywhere on the site.
 * 3. `publish` — switches. A page whose switch is `false` is not built: it is
 *                removed from dist/, from the sitemap, from llms.txt, and its
 *                links disappear from the header, footer and home page. The
 *                source files stay in src/pages/ unchanged.
 *
 * No secrets and no server data belong in this file: it is public.
 */

import company from './company.json';

/**
 * Company data for the Impressum and the Datenschutzerklärung.
 *
 * The values live in `company.json` next to this file so they can be updated
 * without editing code: the "Update company data" GitHub Actions workflow
 * (.github/workflows/company-data.yml, guide in docs/COMPANY-DATA.md) writes
 * that file from a form. Editing the JSON by hand works too.
 *
 * Fields (all strings; '' = not provided yet):
 * - companyName        Name as it will appear in the commercial register.
 * - legalForm          Legal form, e.g. "GmbH" or "UG (haftungsbeschränkt)".
 * - street, postcode, city, country
 * - managingDirector   Managing director(s), full name(s).
 * - email              Email address for the Impressum (must be a mailbox that is read).
 * - phone              Phone for the Impressum. Optional: shown only when filled in.
 * - registerCourt      Register court, e.g. "Amtsgericht Charlottenburg".
 * - registerNumber     Register number, e.g. "HRB 123456 B".
 * - vatId              VAT ID (USt-IdNr.), e.g. "DE123456789".
 * - responsibleName,
 *   responsibleAddress Person responsible for content under § 18 Abs. 2 MStV: name and address.
 * - lastReviewed       Date shown as "Stand" on the legal page (YYYY-MM-DD).
 */
export const legal: {
  companyName: string;
  legalForm: string;
  street: string;
  postcode: string;
  city: string;
  country: string;
  managingDirector: string;
  email: string;
  phone: string;
  registerCourt: string;
  registerNumber: string;
  vatId: string;
  responsibleName: string;
  responsibleAddress: string;
  lastReviewed: string;
} = { ...company };

export const contact = {
  /** Public contact email used across the site, the chat fallback and security.txt. */
  email: 'hello@hellfiresol.com',
  /** Public phone. Shown only when `publish.phone` is true AND this is filled in. */
  phone: '',
  /**
   * Booking page (e.g. a cal.com link). Set = every "Book a call" button (EN and DE)
   * opens it in a new tab and the contact button reads "BOOK A CALL".
   * Empty = the hero / Communicator buttons go to the contact section, whose button
   * opens an email ("BOOK A CALL BY EMAIL").
   */
  bookingUrl: '',
  /** Nostr profile URL. Empty = the Nostr link and tile are not shown. */
  nostrUrl: '',
  /** Blog URL. Empty = the blog tile is not shown. */
  blogUrl: '',
  github: 'https://github.com/HELLFIRE-Solutions',
};

export const publish = {
  /** /partners — strategic-partner / investor page and the home-page teaser (§03). */
  partners: false,
  /** /treasury — public treasury dashboard. */
  treasury: false,
  /** Phone tile on /communicator (also needs `contact.phone`). */
  phone: false,
  /**
   * "Products" section on the home page (La Machine), its entry in llms.txt and
   * the Product offer in the Organization JSON-LD on /. Off = none of them is built.
   */
  products_block: true,
  /**
   * "Visit lamachine.dev" link inside the products block (and in llms.txt).
   * Off = no link and no button at all.
   */
  lamachine_link: false,
};

export const site = {
  url: 'https://hellfiresol.com',
  name: 'HELLFIRE AI Solutions',
};

/** Pages controlled by a switch: route path -> switch value. Used by the build. */
export const switchedPages: Record<string, boolean> = {
  '/partners': publish.partners,
  '/treasury': publish.treasury,
};

/** Phone to display publicly, or '' when it must not be shown. */
export const publicPhone = publish.phone ? contact.phone.trim() : '';

/** The configured booking page, or '' when none is set. */
export const bookingUrl = contact.bookingUrl.trim();
export const bookingIsExternal = bookingUrl !== '';

/**
 * Attributes for a "Book a call" link: the booking page in a new tab when one is
 * configured, otherwise `fallback` (a section anchor or an email link) in the same tab.
 */
export function bookingLink(fallback: string): { href: string; target?: string; rel?: string } {
  return bookingIsExternal ? { href: bookingUrl, target: '_blank', rel: 'noopener' } : { href: fallback };
}

/** Email link with a subject line, used when no booking page is set. */
export const bookingMailto = (subject: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
