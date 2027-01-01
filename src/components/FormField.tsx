// src/components/FormField.tsx
import React from 'react';
import styles from './ContactForm.module.css';

interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: 'text' | 'email' | 'tel';
  error?: string;
  required?: boolean;
  rows?: number; // mit Angabe der Zeilen wird ein mehrzeiliges Feld angezeigt
}

/** Beschriftetes Eingabefeld mit Fehlermeldung, auch für Screenreader verknüpft. */
const FormField: React.FC<FormFieldProps> = ({ id, label, error, type = 'text', rows, ...field }) => {
  const errorId = `${id}-error`;
  const shared = {
    ...field,
    id,
    className: `${styles.input} ${rows ? styles.textarea : ''} ${error ? styles.inputError : ''}`,
    dir: type === 'text' ? undefined : 'ltr', // E-Mail und Telefon auch im Persischen von links nach rechts
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  };

  return (
    <div className={styles.formGroup}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {rows ? <textarea {...shared} rows={rows} /> : <input {...shared} type={type} />}
      {error && <p id={errorId} className={styles.errorMessage}>{error}</p>}
    </div>
  );
};

export default FormField;
