// src/components/PrivacyHint.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ContactForm.module.css';

const PrivacyHint: React.FC = () => (
  <p className={styles.privacyHint}>
    Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet. Mehr dazu in der{' '}
    <Link to="/datenschutz">Datenschutzerklärung</Link>.
  </p>
);

export default PrivacyHint;
