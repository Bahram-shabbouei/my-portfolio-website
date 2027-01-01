// src/pages/PrivacyPage.tsx
import React from 'react';
import Section from '../components/Section';
import PrivacyTextDe from '../components/privacy/PrivacyTextDe';
import PrivacyTextEn from '../components/privacy/PrivacyTextEn';
import PrivacyTextFa from '../components/privacy/PrivacyTextFa';
import type { Localized } from '../i18n/languages';
import { useLanguage } from '../i18n/useLanguage';
import styles from './PrivacyPage.module.css';

const PRIVACY_TEXTS: Localized<React.FC> = { de: PrivacyTextDe, en: PrivacyTextEn, fa: PrivacyTextFa };

const PrivacyPage: React.FC = () => {
  const { language, t } = useLanguage();
  const PrivacyText = PRIVACY_TEXTS[language];

  return (
    <Section title={t.privacyTitle} id="datenschutz">
      <div className={styles.text}>
        <PrivacyText />
      </div>
    </Section>
  );
};

export default PrivacyPage;
