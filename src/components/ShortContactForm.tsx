// src/components/ShortContactForm.tsx
import React from 'react';
import { useContactForm } from '../hooks/useContactForm';
import { useLanguage } from '../i18n/useLanguage';
import ContactFormShell from './ContactFormShell';
import FormField from './FormField';

// Das kurze Formular hat kein Nachrichtenfeld, das Backend verlangt aber eine Nachricht
const INITIAL_DATA = { name: '', email: '', message: 'Kurze Anfrage via Portfolio-Seite.' };

const ShortContactForm: React.FC = () => {
  const form = useContactForm(INITIAL_DATA);
  const { t } = useLanguage();
  const { formData, errors, handleChange } = form;
  const getError = (field: keyof typeof errors) => errors[field] && t.inputErrors[errors[field]];

  return (
    <ContactFormShell
      form={form}
      submitLabel={t.form.sendShort}
      successText={t.form.sentShort}
    >
      <FormField id="short-name" name="name" label={t.form.name} value={formData.name} onChange={handleChange} error={getError('name')} required />
      <FormField id="short-email" name="email" label={t.form.email} type="email" value={formData.email} onChange={handleChange} error={getError('email')} required />
    </ContactFormShell>
  );
};

export default ShortContactForm;
