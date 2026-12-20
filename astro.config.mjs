import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rm, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { switchedPages, publish } from './src/config/site.ts';
import { laMachine, laMachineDescription } from './src/config/products.ts';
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
  `- **${laMachine.name}** (${laMachine.line}): ${laMachineDescription}` +
    (publish.lamachine_link ? ` Product site: ${laMachine.link.href}` : ''),
  '',
  '',
].join('\n');

/**
 * Applies the publish switches to the build output: a switched-off page is
 * not shipped (its HTML is removed from dist/), and llms.txt lists exactly
 * the pages that are shipped. The sitemap is filtered below. The products
 * block (home page, llms.txt, JSON-LD) follows `publish.products_block`.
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
