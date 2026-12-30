// src/components/Honeypot.tsx
import React from 'react';
import styles from './ContactForm.module.css';

interface HoneypotProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/** Für Menschen unsichtbares Feld. Einfache Bots füllen es aus, das Backend verwirft dann die Nachricht. */
const Honeypot: React.FC<HoneypotProps> = ({ value, onChange }) => (
  <div className={styles.honeypot} aria-hidden="true">
    <label>
      Bitte leer lassen
      <input type="text" name="website" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

export default Honeypot;
