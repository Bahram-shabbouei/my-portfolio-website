// src/components/ContactFormShell.tsx
import React from 'react';
import type { useContactForm } from '../hooks/useContactForm';
import type { SubmitStatus } from '../types/contact';
import Honeypot from './Honeypot';
import PrivacyHint from './PrivacyHint';
import styles from './ContactForm.module.css';

interface StatusMessageProps {
  status: SubmitStatus;
  successText: string;
  errorText: string;
}

const StatusMessage: React.FC<StatusMessageProps> = ({ status, successText, errorText }) => {
  if (!status) return null;

  const isSuccess = status === 'success';
  return (
    <div role={isSuccess ? 'status' : 'alert'} className={`${styles.statusMessage} ${isSuccess ? styles.success : styles.error}`}>
      {isSuccess ? successText : errorText}
    </div>
  );
};

interface ContactFormShellProps {
  form: ReturnType<typeof useContactForm>;
  submitLabel: string;
  successText: string;
  errorText: string;
  children: React.ReactNode;
}

/** Gemeinsamer Rahmen beider Kontaktformulare. Die Eingabefelder kommen als children. */
const ContactFormShell: React.FC<ContactFormShellProps> = ({ form, submitLabel, successText, errorText, children }) => (
  <form onSubmit={form.handleSubmit} noValidate className={styles.form}>
    <StatusMessage status={form.submitStatus} successText={successText} errorText={errorText} />
    {children}
    <Honeypot value={form.formData.website ?? ''} onChange={form.handleChange} />
    <button type="submit" className={styles.submitButton} disabled={form.isSubmitting}>
      {form.isSubmitting ? 'Wird gesendet...' : submitLabel}
    </button>
    {form.isSlow && (
      <p className={styles.waitHint} role="status">
        Der Server wird gestartet. Das kann bis zu einer Minute dauern, bitte lassen Sie die Seite geöffnet.
      </p>
    )}
    <PrivacyHint />
  </form>
);

export default ContactFormShell;
