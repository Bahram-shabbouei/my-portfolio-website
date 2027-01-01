// src/i18n/useLanguage.ts
import { useLocation } from 'react-router-dom';
import { getLanguage, getLocalizedPath } from './languages';
import { texts } from './texts';

/** Sprache der aktuellen Adresse, die passenden Texte und Pfade in dieser Sprache. */
export function useLanguage() {
  const language = getLanguage(useLocation().pathname);
  return {
    language,
    t: texts[language],
    getPath: (path: string) => getLocalizedPath(path, language),
  };
}
