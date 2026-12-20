export const locales = ['ru', 'kk'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

interface LocaleInfo {
  /** Short label for the language switcher. */
  label: string;
  /** Full language name, in that language. */
  name: string;
  /** Value for og:locale. */
  ogLocale: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  ru: { label: 'Рус', name: 'Русский', ogLocale: 'ru_RU' },
  kk: { label: 'Қаз', name: 'Қазақша', ogLocale: 'kk_KZ' },
};
