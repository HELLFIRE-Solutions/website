# HELLFIRE AI Solutions — Website

Public HELLFIRE AI Solutions site: positioning, offer (turnkey modules / specialist on contract), client segments, CTA to contact a human (not a chatbot).

First testbed for the [UNI Tag](../uni-tag) module (llms.txt, structured data) — dogfooding GEO/AEO on our own site.

**Stack:** [Astro](https://astro.build), static generation (`output: 'static'`), no client-side framework — chat widget in vanilla JS.

**Status:** live — **https://hellfiresol.com**. Three pages done (Landing, Communicator, Legal), pixel-fidelity to the design handoff. `llms.txt` + schema.org (Organization JSON-LD) added. CI/CD (`.github/workflows/deploy.yml`) deploys `dist/` to the server on push to `main`. Details — [DEPLOYMENT.md](./DEPLOYMENT.md).

## Configuration

Company legal data, public contact channels and the page switches live in one file, `src/config/site.ts` (see [DEPLOYMENT.md](./DEPLOYMENT.md#before-a-deploy-site-configuration)). The company data itself is stored in `src/config/company.json` and can be updated from a GitHub Actions form, without editing code: [docs/COMPANY-DATA.md](./docs/COMPANY-DATA.md).

## Development

```
npm install
npm run dev      # http://localhost:4321
npm run build     # -> dist/
```

**License:** MIT.
