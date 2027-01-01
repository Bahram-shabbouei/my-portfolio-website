// src/i18n/languages.ts
export const LANGUAGES = ['de', 'en', 'fa'] as const;
export type Language = (typeof LANGUAGES)[number];

/** Ein Inhalt in allen Sprachen. Fehlt eine Übersetzung, lässt sich die Seite nicht bauen. */
export type Localized<T = string> = Record<Language, T>;

export const DEFAULT_LANGUAGE: Language = 'de';
export const LANGUAGE_NAMES: Localized = { de: 'Deutsch', en: 'English', fa: 'فارسی' };
export const LANGUAGE_LABELS: Localized = { de: 'DE', en: 'EN', fa: 'فا' };
export const TEXT_DIRECTIONS: Localized<'ltr' | 'rtl'> = { de: 'ltr', en: 'ltr', fa: 'rtl' };

export const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

/** Für Namen und Begriffe, die in jeder Sprache gleich bleiben. */
export const sameInAll = (text: string): Localized => ({ de: text, en: text, fa: text });

/** Die Sprache steht am Anfang der Adresse, z.B. /en/kontakt. Ohne Angabe gilt Deutsch. */
export function getLanguage(pathname: string): Language {
  const firstPart = pathname.split('/')[1];
  return isLanguage(firstPart) ? firstPart : DEFAULT_LANGUAGE;
}

/** Gibt dieselbe Seite in einer anderen Sprache zurück: ('/en/kontakt', 'fa') wird zu '/fa/kontakt'. */
export function getLocalizedPath(pathname: string, language: Language): string {
  const parts = pathname.split('/').filter(Boolean);
  const page = isLanguage(parts[0]) ? parts.slice(1) : parts;
  const prefix = language === DEFAULT_LANGUAGE ? [] : [language];
  return `/${[...prefix, ...page].join('/')}`;
}
