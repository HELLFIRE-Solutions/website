/**
 * Languages of the public site.
 *
 * English is served at the root (/, /communicator), German under /de/
 * (/de/, /de/communicator). Both use the same views (src/views/) with the
 * dictionary of their language. /legal is German content and exists once.
 */
import { en, type Dict } from './en';
import { de } from './de';

export type Lang = 'en' | 'de';
export type { Dict };

export const languages: Lang[] = ['en', 'de'];
export const defaultLang: Lang = 'en';

const dictionaries: Record<Lang, Dict> = { en, de };

/**
 * Fails the build when a dictionary does not have exactly the keys of the English
 * one (lists must have the same length). `astro check` reports the same thing
 * through the `Dict` type; this makes `npm run build` fail too.
 */
function assertSameShape(ref: unknown, other: unknown, path: string): void {
  if (typeof ref === 'string') {
    if (typeof other !== 'string') throw new Error(`i18n: ${path} must be a string`);
    return;
  }
  if (Array.isArray(ref)) {
    if (!Array.isArray(other) || other.length !== ref.length) {
      throw new Error(`i18n: ${path} must be a list of ${ref.length} item(s)`);
    }
    ref.forEach((item, i) => assertSameShape(item, other[i], `${path}[${i}]`));
    return;
  }
  if (ref && typeof ref === 'object') {
    if (!other || typeof other !== 'object' || Array.isArray(other)) {
      throw new Error(`i18n: ${path} must be an object`);
    }
    const refKeys = Object.keys(ref);
    const otherKeys = Object.keys(other);
    for (const k of refKeys) {
      if (!(k in other)) throw new Error(`i18n: missing key ${path}.${k}`);
      assertSameShape((ref as Record<string, unknown>)[k], (other as Record<string, unknown>)[k], `${path}.${k}`);
    }
    for (const k of otherKeys) {
      if (!(k in ref)) throw new Error(`i18n: unknown key ${path}.${k} (not in en.ts)`);
    }
  }
}

for (const lang of languages) {
  if (lang !== 'en') assertSameShape(en, dictionaries[lang], lang);
}

/** The dictionary of a language. */
export const t = (lang: Lang): Dict => dictionaries[lang];

/**
 * Path of a page in a language. `path` is the English path: '/', '/#what',
 * '/communicator'. German pages live under /de/.
 */
export function localePath(lang: Lang, path: string): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

/** Both language versions of a page that exists in every language. */
export const alternatesOf = (path: string): Record<Lang, string> => ({
  en: localePath('en', path),
  de: localePath('de', path),
});
