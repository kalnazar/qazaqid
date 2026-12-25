import { withBase } from '@/utils/url';

import { defaultLocale, type Locale } from './config';
import { en } from './en';
import { kk } from './kk';
import { ru } from './ru';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = { kk, ru, en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}

/** Home page path for a locale: the default locale lives at the site root. */
export function localeHomePath(locale: Locale): string {
  return withBase(locale === defaultLocale ? '/' : `/${locale}/`);
}

export { defaultLocale, localeInfo, locales, type Locale } from './config';
export type { Dictionary } from './types';
