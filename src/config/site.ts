/**
 * Site configuration — the one file to edit before a deploy.
 *
 * 1. `legal`   — company data for the Impressum and the Datenschutzerklärung.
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

export const legal = {
  /** Name as it will appear in the commercial register. */
  companyName: 'HELLFIRE AI Solutions',
  /** Legal form, e.g. "GmbH" or "UG (haftungsbeschränkt)". */
  legalForm: '',
  street: '',
  postcode: '',
  city: '',
  country: 'Deutschland',
  /** Managing director(s), full name(s). */
  managingDirector: '',
  /** Email address for the Impressum (must be a mailbox that is read). */
  email: '',
  /** Phone for the Impressum. Optional: shown only when filled in. */
  phone: '',
  /** Register court, e.g. "Amtsgericht Charlottenburg". */
  registerCourt: '',
  /** Register number, e.g. "HRB 123456 B". */
  registerNumber: '',
  /** VAT ID (USt-IdNr.), e.g. "DE123456789". */
  vatId: '',
  /** Person responsible for content under § 18 Abs. 2 MStV: name and address. */
  responsibleName: '',
  responsibleAddress: '',
  /** Date shown as "Stand" on the legal page. */
  lastReviewed: '2026-12-20',
};

export const contact = {
  /** Public contact email used across the site, the chat fallback and security.txt. */
  email: 'hello@hellfire.ai',
  /** Public phone. Shown only when `publish.phone` is true AND this is filled in. */
  phone: '',
  /** Booking page (e.g. a personal cal.com link). Empty = "Book a call" opens an email. */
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

/** Booking target: the configured booking page, or an email with a subject line. */
export const bookingHref =
  contact.bookingUrl.trim() ||
  `mailto:${contact.email}?subject=${encodeURIComponent('Call request')}`;
export const bookingIsExternal = contact.bookingUrl.trim() !== '';
