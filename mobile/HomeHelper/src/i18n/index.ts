import en from './en';
import ta from './ta';

const DICTIONARIES = { en, ta };

export type SupportedLanguage = keyof typeof DICTIONARIES;

export type TranslationKey = keyof typeof en;

export const SUPPORTED_LANGUAGES: { code: SupportedLanguage; labelKey: string }[] = [
  { code: 'en', labelKey: 'settings.english' },
  { code: 'ta', labelKey: 'settings.tamil' },
];

/**
 * Tiny translator. `translate('reminders.dueIn', 'ta', {days: 3})`
 * Falls back to English, then to the key itself, so a missing string is
 * visible in development instead of rendering as a blank.
 */
export function translate(
  key: TranslationKey,
  language: SupportedLanguage = 'en',
  params?: Record<string, string | number>
): string {
  const dictionary = DICTIONARIES[language] || DICTIONARIES.en;
  let value: string = dictionary[key] ?? DICTIONARIES.en[key] ?? key;

  if (params) {
    Object.entries(params).forEach(([name, replacement]) => {
      value = value.replace(new RegExp(`{{${name}}}`, 'g'), String(replacement));
    });
  }
  return value;
}