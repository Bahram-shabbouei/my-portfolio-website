// src/pages/FullContactPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import FullContactForm from '../components/FullContactForm';
import Section from '../components/Section';
import styles from './FullContactPage.module.css';

const FullContactPage: React.FC = () => (
  <Section title="Detailliertes Kontaktformular" id="full-contact">
    <p className={styles.intro}>
      Beschreiben Sie hier Ihr Anliegen im Detail. Ich werde mich so schnell wie möglich bei Ihnen melden.
    </p>
    <div className={styles.formPanel}>
      <FullContactForm />
    </div>
    <div className={styles.back}>
      <Link to="/" className={styles.backLink}>← Zurück zur Hauptseite</Link>
    </div>
  </Section>
);

export default FullContactPage;
