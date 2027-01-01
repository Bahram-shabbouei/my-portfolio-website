// src/components/ContactFormShell.tsx
import React from 'react';
import type { useContactForm } from '../hooks/useContactForm';
import { useLanguage } from '../i18n/useLanguage';
import type { SubmitStatus } from '../types/contact';
import Honeypot from './Honeypot';
import PrivacyHint from './PrivacyHint';
import styles from './ContactForm.module.css';

interface StatusMessageProps {
  status: SubmitStatus;
  successText: string;
}

const StatusMessage: React.FC<StatusMessageProps> = ({ status, successText }) => {
  const { t } = useLanguage();
  if (!status) return null;

  const isSuccess = status.kind === 'success';
  return (
    <div role={isSuccess ? 'status' : 'alert'} className={`${styles.statusMessage} ${isSuccess ? styles.success : styles.error}`}>
      {isSuccess ? successText : t.sendErrors[status.reason]}
    </div>
  );
};

interface ContactFormShellProps {
  form: ReturnType<typeof useContactForm>;
  submitLabel: string;
  successText: string;
  children: React.ReactNode;
}

/** Gemeinsamer Rahmen beider Kontaktformulare. Die Eingabefelder kommen als children. */
const ContactFormShell: React.FC<ContactFormShellProps> = ({ form, submitLabel, successText, children }) => {
  const { t } = useLanguage();

  return (
    <form onSubmit={form.handleSubmit} noValidate className={styles.form}>
      <StatusMessage status={form.submitStatus} successText={successText} />
      {children}
      <Honeypot value={form.formData.website ?? ''} onChange={form.handleChange} />
      <button type="submit" className={styles.submitButton} disabled={form.isSubmitting}>
        {form.isSubmitting ? t.form.sending : submitLabel}
      </button>
      {form.isSlow && (
        <p className={styles.waitHint} role="status">
          {t.form.slow}
        </p>
      )}
      <PrivacyHint />
    </form>
  );
};

export default ContactFormShell;
