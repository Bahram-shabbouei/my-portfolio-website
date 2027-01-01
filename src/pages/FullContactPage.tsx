// src/pages/FullContactPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import FullContactForm from '../components/FullContactForm';
import Section from '../components/Section';
import { useLanguage } from '../i18n/useLanguage';
import styles from './FullContactPage.module.css';

const FullContactPage: React.FC = () => {
  const { t, getPath } = useLanguage();

  return (
    <Section title={t.contact.pageTitle} id="full-contact">
      <p className={styles.intro}>
        {t.contact.pageIntro}
      </p>
      <div className={styles.formPanel}>
        <FullContactForm />
      </div>
      <div className={styles.back}>
        <Link to={getPath('/')} className={styles.backLink}>{t.contact.back}</Link>
      </div>
    </Section>
  );
};

export default FullContactPage;
