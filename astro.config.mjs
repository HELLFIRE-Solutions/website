import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rm, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { switchedPages, publish } from './src/config/site.ts';
import { laMachine } from './src/config/products.ts';
import { en } from './src/i18n/en.ts';
import { checkProducts } from './scripts/products-check.mjs';

// Pages switched off in src/config/site.ts (`publish`).
const disabledPaths = Object.entries(switchedPages)
  .filter(([, on]) => !on)
  .map(([path]) => path);

const isDisabled = (pathname) =>
  disabledPaths.some((p) => pathname === p || pathname === `${p}/` || pathname.startsWith(`${p}/`));

// llms.txt lines for switched pages; added to the "## Pages" section only when the page is on.
const llmsEntries = {
  '/partners':
    '- [Strategic Partners](https://hellfiresol.com/partners): how strategic-partner\n  admission works and who may apply.',
  '/treasury':
    '- [Treasury](https://hellfiresol.com/treasury): public treasury dashboard\n  (company-owned funds only).',
};

// llms.txt "## Products" section; inserted before "## What HELLFIRE does" when products_block is on.
const llmsProducts = [
  '## Products',
  '',
  `- **${laMachine.name}** (${en.products.laMachine.line}): ${en.products.description}` +
    (publish.lamachine_link ? ` Product site: ${laMachine.link.href}` : ''),
  '',
  '',
].join('\n');

/**
 * llms.txt describes two engagement paths (public/llms.txt). While products_block
 * is on, product development is the third: these replacements make it three.
 * Each `from` must be found, so an edit of llms.txt cannot silently skip one.
 */
const llmsThreePaths = [
  [
    '> ready-to-deploy AI modules and place verified AI engineers on contract, for\n> clients in Europe and the US.',
    '> ready-to-deploy AI modules, place verified AI engineers on contract, and build\n> complete products from our modules, for clients in Europe and the US.',
  ],
  [
    'positioning, the two engagement paths, the\n  module catalog,',
    'positioning, the three engagement paths, the\n  products, the module catalog,',
  ],
  ['Two engagement paths, most clients combine both:', 'Three engagement paths, which clients can combine:'],
  [
    '   as continuous presence behind an installed agent. Contract-based, not\n   hourly billing.\n',
    '   as continuous presence behind an installed agent. Contract-based, not\n   hourly billing.\n' +
      '3. **Product development** — proven modules assembled into one complete\n' +
      '   system for one industry and sold as a product: once, as the owner’s\n' +
      `   property. ${laMachine.name} is product 01 (see Products).\n`,
  ],
];

/**
 * Applies the publish switches to the build output: a switched-off page is
 * not shipped (its HTML is removed from dist/), and llms.txt lists exactly
 * the pages that are shipped. The sitemap is filtered below. The products
 * block (home pages in every language, llms.txt, JSON-LD) follows
 * `publish.products_block`.
 */
function publishSwitches() {
  return {
    name: 'hellfire-publish-switches',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        for (const p of disabledPaths) {
          await rm(new URL(`.${p}`, dir), { recursive: true, force: true });
          await rm(new URL(`.${p}.html`, dir), { force: true });
          logger.info(`switch off: ${p} not published`);
        }
        const llmsPath = `${distDir}/llms.txt`;
        let llms = await readFile(llmsPath, 'utf8');
        const enabled = Object.entries(switchedPages)
          .filter(([path, on]) => on && llmsEntries[path])
          .map(([path]) => llmsEntries[path]);
        if (enabled.length) {
          const start = llms.indexOf('## Pages');
          const next = llms.indexOf('\n## ', start + 1);
          const insertAt = next === -1 ? llms.length : next;
          llms = `${llms.slice(0, insertAt).trimEnd()}\n${enabled.join('\n')}\n${llms.slice(insertAt)}`;
        }
        if (publish.products_block) {
          for (const [from, to] of llmsThreePaths) {
            if (!llms.includes(from)) throw new Error(`llms.txt: text for the three-path wording not found: ${from}`);
            llms = llms.replace(from, to);
          }
          const at = llms.indexOf('## What HELLFIRE does');
          llms = at === -1 ? `${llms.trimEnd()}\n\n${llmsProducts}` : `${llms.slice(0, at)}${llmsProducts}${llms.slice(at)}`;
        }
        await writeFile(llmsPath, llms);
        // Fails the build when the products block holds a banned word (scripts/products-check.mjs).
        await checkProducts({ distDir, publish, logger });
      },
    },
  };
}

export default defineConfig({
  site: 'https://hellfiresol.com',
  output: 'static',
  integrations: [
    sitemap({ filter: (page) => !isDisabled(new URL(page).pathname) }),
    publishSwitches(),
  ],
});
