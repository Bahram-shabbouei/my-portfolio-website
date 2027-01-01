// src/components/LanguageSwitch.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LANGUAGES, LANGUAGE_LABELS, LANGUAGE_NAMES, getLocalizedPath } from '../i18n/languages';
import { storeLanguage } from '../i18n/storedLanguage';
import { useLanguage } from '../i18n/useLanguage';
import styles from './LanguageSwitch.module.css';

/** Wechselt die Sprache und bleibt dabei auf derselben Seite und an derselben Stelle. */
const LanguageSwitch: React.FC = () => {
  const { pathname } = useLocation();
  const { language: current, t } = useLanguage();

  return (
    <div role="group" aria-label={t.nav.chooseLanguage} className={styles.languages}>
      {LANGUAGES.map((language) => (
        <Link
          key={language}
          to={getLocalizedPath(pathname, language)}
          state={{ keepPosition: true }}
          lang={language}
          hrefLang={language}
          aria-label={LANGUAGE_NAMES[language]}
          aria-current={language === current ? 'true' : undefined}
          className={styles.language}
          onClick={() => storeLanguage(language)}
        >
          {LANGUAGE_LABELS[language]}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitch;
