// src/components/Honeypot.tsx
import React from 'react';
import { useLanguage } from '../i18n/useLanguage';
import styles from './ContactForm.module.css';

interface HoneypotProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/** Für Menschen unsichtbares Feld. Einfache Bots füllen es aus, das Backend verwirft dann die Nachricht. */
const Honeypot: React.FC<HoneypotProps> = ({ value, onChange }) => {
  const { t } = useLanguage();

  return (
    <div className={styles.honeypot} aria-hidden="true">
      <label>
        {t.form.leaveEmpty}
        <input type="text" name="website" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
};

export default Honeypot;
