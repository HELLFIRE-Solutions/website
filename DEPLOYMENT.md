# Deployment

## Status: live

**https://hellfiresol.com** (and `www.`) is deployed and serving the built site.

## Stack

Static site built with [Astro](https://astro.build) (`output: 'static'`) — no server runtime needed at request time. `npm run build` produces plain HTML/CSS/JS in `dist/`.

## Before a deploy: site configuration

`src/config/site.ts` is the one file to check before every deploy:

- `legal` — company data for the Impressum. Empty fields render as a visible "noch nicht angegeben" marker on `/legal`. The values are read from `src/config/company.json`, which the **Update company data** workflow (`.github/workflows/company-data.yml`) writes from a form, commits to `main` and deploys — see [docs/COMPANY-DATA.md](./docs/COMPANY-DATA.md).
- `contact` — public channels (email, phone, booking link, Nostr, blog). An empty channel is not shown.
  **Booking link:** paste the booking page URL (e.g. the cal.com link) into `contact.bookingUrl`; every "Book a call" button in English and German then opens it in a new tab (empty = the contact button opens an email).
- `publish` — switches. A page whose switch is `false` is not shipped: the build removes it from `dist/`, the sitemap and `llms.txt`, and its links disappear from the header, footer and home page.
  `products_block` switches the home-page Products section (with its `llms.txt` entry and JSON-LD offer); `lamachine_link` switches the product-site link inside it. The build fails if the products block contains a banned word (`scripts/products-check.mjs`).

## Languages

English is served at `/` and `/communicator`, German at `/de/` and `/de/communicator`; `/legal` is German and exists once. Both languages render the same views (`src/views/`) with their dictionary: `src/i18n/en.ts` and `src/i18n/de.ts`. A key missing from the German dictionary fails `astro check` and the build. The products check runs on both home pages.

## Target

An nginx host in the EU, behind Cloudflare, with a TLS certificate (Let's Encrypt, auto-renewing) for `hellfiresol.com` and `www.hellfiresol.com` and an HTTP→HTTPS redirect. The deploy host and user come from the repo's GitHub Actions variables; the webroot is set in the deploy workflow. Server access details are not kept in this repository.

## CI/CD

`.github/workflows/deploy.yml` builds and rsyncs `dist/` to the host over SSH on every push to `main`, using organisation-level GitHub Actions settings:

- `secrets.HELLFIRE_DEPLOY_KEY` — private half of the deploy keypair
- `vars.HELLFIRE_DEPLOY_HOST` — the deploy host
- `vars.HELLFIRE_DEPLOY_USER` — the deploy user

A push to `main` therefore deploys to production. Work on a branch and merge only when the change should go live.

`deploy.yml` can also be called by another workflow (`workflow_call`, optional input `ref` = commit to deploy). `company-data.yml` uses this after it commits new company data, because a push made with the workflow's own `GITHUB_TOKEN` does not trigger `deploy.yml`.

## Manual deploy (if ever needed outside CI)

Build locally with `npm ci && npm run build`, then copy the contents of `dist/` to the webroot on the deploy host as the deploy user (same host, user and path as the workflow). Ask the server owner for access; it is not documented here.

## Rollback

Revert the commit on `main`; the push redeploys the previous state. The server keeps a backup of the pre-launch placeholder page; its location is known to the server owner.
