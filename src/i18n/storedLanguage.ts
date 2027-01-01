// src/i18n/storedLanguage.ts
import { DEFAULT_LANGUAGE, isLanguage, type Language } from './languages';

const STORAGE_KEY = 'language';

/** Merkt sich die gewählte Sprache. Ist der Speicher gesperrt, gilt sie nur für diesen Besuch. */
export function storeLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Ohne Speicher funktioniert die Seite genauso
  }
}

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** Öffnet die Startseite in der zuletzt gewählten Sprache. Links mit fester Sprache bleiben unverändert. */
export function openStoredLanguage(basePath: string): void {
  const language = readStoredLanguage();
  if (language === DEFAULT_LANGUAGE || window.location.pathname !== basePath) return;
  window.history.replaceState(null, '', `${basePath}${language}${window.location.hash}`);
}
