/**
 * Build check for the home-page products block (run from the astro:build:done hook).
 *
 * Reads the built dist/index.html and dist/llms.txt and throws, which fails
 * `npm run build`, when:
 *   - products_block is on and the block, its llms.txt section or its JSON-LD
 *     Product contains a banned word (prices, hosting, ...), including the
 *     optional local list in .private-banned-words (see below);
 *   - lamachine_link is off and any of them mentions lamachine.dev;
 *   - products_block is on and the block is missing, or it is off and any
 *     trace of it is still built.
 */
import { readFile } from 'node:fs/promises';

/** Always banned inside the products content. */
const BANNED = [
  { label: '€', re: /€/ },
  { label: 'EUR', re: /\bEUR\b/i },
  { label: '/month', re: /\/\s*month/i },
  { label: 'hosting', re: /hosting/i },
  { label: 'open source', re: /open[\s-]?source/i },
];

/** Banned only while the lamachine_link switch is off. */
const LINK_BANNED = { label: 'lamachine.dev', re: /lamachine\.dev/i };

/**
 * Optional extra banned words: `.private-banned-words` at the repo root, one per
 * line, matched case-insensitively. The file is git-ignored and never committed;
 * when it is missing (e.g. in CI) this part of the check is skipped.
 */
const LOCAL_LIST = new URL('../.private-banned-words', import.meta.url);

async function readLocalList() {
  try {
    const raw = await readFile(LOCAL_LIST, 'utf8');
    return raw
      .split(/\r?\n/)
      .map((w) => w.trim())
      .filter((w) => w && !w.startsWith('#'));
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

const escapeRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const BLOCK_MARK = 'data-products-block';
const LLMS_HEADING = '## Products';

/** The rendered <section data-products-block> ... </section>, or '' when absent. */
function extractBlock(html) {
  const at = html.indexOf(BLOCK_MARK);
  if (at === -1) return '';
  const start = html.lastIndexOf('<section', at);
  const end = html.indexOf('</section>', at);
  return html.slice(start, end + '</section>'.length);
}

/** The Organization JSON-LD `makesOffer` value, serialised, or '' when absent. */
function extractOffers(html) {
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  for (const m of html.matchAll(re)) {
    const data = JSON.parse(m[1]);
    if (data['@type'] === 'Organization' && data.makesOffer) return JSON.stringify(data.makesOffer);
  }
  return '';
}

/** The "## Products" section of llms.txt, or '' when absent. */
function extractLlms(llms) {
  const start = llms.indexOf(LLMS_HEADING);
  if (start === -1) return '';
  const next = llms.indexOf('\n## ', start + 1);
  return llms.slice(start, next === -1 ? llms.length : next);
}

export async function checkProducts({ distDir, publish, logger }) {
  const html = await readFile(`${distDir}/index.html`, 'utf8');
  const llms = await readFile(`${distDir}/llms.txt`, 'utf8');
  const parts = {
    'home-page block': extractBlock(html),
    'JSON-LD makesOffer': extractOffers(html),
    'llms.txt products section': extractLlms(llms),
  };
  const errors = [];

  if (!publish.products_block) {
    for (const [where, text] of Object.entries(parts)) {
      if (text) errors.push(`products_block is off, but the ${where} is still built`);
    }
  } else {
    for (const [where, text] of Object.entries(parts)) {
      if (!text) errors.push(`products_block is on, but the ${where} is missing`);
    }
    const banned = publish.lamachine_link ? BANNED : [...BANNED, LINK_BANNED];
    const local = await readLocalList();
    const localList = local ?? [];
    logger.info(
      local
        ? `local banned-word list: ${local.length} word(s) checked`
        : 'local banned-word list: .private-banned-words not found, skipped',
    );
    for (const [where, text] of Object.entries(parts)) {
      for (const { label, re } of banned) {
        if (re.test(text)) errors.push(`banned word "${label}" in the ${where}`);
      }
      localList.forEach((word, i) => {
        if (new RegExp(escapeRe(word), 'i').test(text)) {
          errors.push(`banned word #${i + 1} from the local list in the ${where}`);
        }
      });
    }
  }

  if (errors.length) {
    throw new Error(`Products block check FAILED:\n  - ${errors.join('\n  - ')}`);
  }
  logger.info(
    publish.products_block
      ? `products check passed: block, llms.txt and JSON-LD free of banned words (lamachine_link ${publish.lamachine_link ? 'on' : 'off'})`
      : 'products check passed: products_block off, nothing built',
  );
}
