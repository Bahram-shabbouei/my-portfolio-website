// src/components/PrivacyHint.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import styles from './ContactForm.module.css';

const PrivacyHint: React.FC = () => {
  const { t, getPath } = useLanguage();
  return (
    <p className={styles.privacyHint}>
      {t.form.privacyBefore} <Link to={getPath('/datenschutz')}>{t.form.privacyLink}</Link>.
    </p>
  );
};

export default PrivacyHint;
