export const locales = ['kk', 'ru', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'kk';

interface LocaleInfo {
  /** Short label for the language switcher. */
  label: string;
  /** Full language name, in that language. */
  name: string;
  /** Value for og:locale. */
  ogLocale: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  kk: { label: 'Қаз', name: 'Қазақша', ogLocale: 'kk_KZ' },
  ru: { label: 'Рус', name: 'Русский', ogLocale: 'ru_RU' },
  en: { label: 'Eng', name: 'English', ogLocale: 'en_US' },
};
