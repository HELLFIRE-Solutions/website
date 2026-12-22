/**
 * Build check for the home-page products block (run from the astro:build:done hook).
 *
 * Reads every built home page (dist/index.html in English, dist/de/index.html
 * in German) and dist/llms.txt and throws, which fails `npm run build`, when:
 *   - products_block is on and the block, its llms.txt section, its JSON-LD
 *     Product or the product copy outside the block (elements marked
 *     data-products-extra: hero link, header nav link, "What we do" PATH 3)
 *     contains a banned word (prices, hosting, ...), including the
 *     optional local list in .private-banned-words (see below); the German
 *     page is also checked against German equivalents (BANNED_DE);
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

/**
 * Also banned in the German products content: German equivalents of the list
 * above. "Kein Abo" / "keine Provision" (the approved translation of "no
 * subscription / no commission per order") are deliberately not on it.
 */
const BANNED_DE = [
  { label: 'Preis', re: /preis/i },
  { label: 'Kosten', re: /kosten/i },
  { label: 'Gebühr', re: /geb(ü|ue)hr/i },
  { label: 'gratis', re: /gratis/i },
  { label: '/Monat', re: /\/\s*monat/i },
  { label: 'pro Monat', re: /pro\s+monat/i },
  { label: 'gehostet', re: /gehostet/i },
  { label: 'Rechenzentrum', re: /rechenzent/i },
];

/**
 * Approved German phrases that contain a word from BANNED_DE in a meaning that
 * is not a price: removed from the text before BANNED_DE is applied. Keep this
 * list short and exact.
 */
const APPROVED_DE = [
  // "a back office for orders, menu and prices" (what the owner manages, not what La Machine costs).
  'Speisekarte und Preise',
];

/** Home pages checked, one per language. */
const PAGES = [
  { lang: 'en', file: 'index.html' },
  { lang: 'de', file: 'de/index.html' },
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
const EXTRA_MARK = 'data-products-extra';
const LLMS_HEADING = '## Products';

/** The rendered <section data-products-block> ... </section>, or '' when absent. */
function extractBlock(html) {
  const at = html.indexOf(BLOCK_MARK);
  if (at === -1) return '';
  const start = html.lastIndexOf('<section', at);
  const end = html.indexOf('</section>', at);
  return html.slice(start, end + '</section>'.length);
}

/**
 * Every element marked data-products-extra (outside the block), joined, or ''
 * when there is none. Each element runs to its matching closing tag.
 */
function extractExtras(html) {
  const found = [];
  let at = html.indexOf(EXTRA_MARK);
  while (at !== -1) {
    const start = html.lastIndexOf('<', at);
    const tag = /^<([a-z0-9]+)/i.exec(html.slice(start))[1].toLowerCase();
    const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    re.lastIndex = start;
    let depth = 0;
    let end = html.length;
    for (let m = re.exec(html); m; m = re.exec(html)) {
      depth += m[1] ? -1 : 1;
      if (depth === 0) {
        end = m.index + m[0].length;
        break;
      }
    }
    found.push(html.slice(start, end));
    at = html.indexOf(EXTRA_MARK, end);
  }
  return found.join('\n');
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

/** The parts to check, as { where, lang, text }. */
async function collectParts(distDir) {
  const parts = [];
  for (const { lang, file } of PAGES) {
    const html = await readFile(`${distDir}/${file}`, 'utf8');
    parts.push(
      { where: `home-page block (${lang})`, lang, text: extractBlock(html) },
      { where: `product copy outside the block (${lang})`, lang, text: extractExtras(html) },
      { where: `JSON-LD makesOffer (${lang})`, lang, text: extractOffers(html) },
    );
  }
  const llms = await readFile(`${distDir}/llms.txt`, 'utf8');
  parts.push({ where: 'llms.txt products section', lang: 'en', text: extractLlms(llms) });
  return parts;
}

const stripApproved = (text) => APPROVED_DE.reduce((t, phrase) => t.split(phrase).join(''), text);

export async function checkProducts({ distDir, publish, logger }) {
  const parts = await collectParts(distDir);
  const errors = [];

  if (!publish.products_block) {
    for (const { where, text } of parts) {
      if (text) errors.push(`products_block is off, but the ${where} is still built`);
    }
  } else {
    for (const { where, text } of parts) {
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
    for (const { where, lang, text } of parts) {
      for (const { label, re } of banned) {
        if (re.test(text)) errors.push(`banned word "${label}" in the ${where}`);
      }
      if (lang === 'de') {
        const checked = stripApproved(text);
        for (const { label, re } of BANNED_DE) {
          if (re.test(checked)) errors.push(`banned word "${label}" in the ${where}`);
        }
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
      ? `products check passed (${PAGES.map((p) => p.lang).join(', ')}): block, extra product copy, llms.txt and JSON-LD free of banned words (lamachine_link ${publish.lamachine_link ? 'on' : 'off'})`
      : 'products check passed: products_block off, nothing built',
  );
}
