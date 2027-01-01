// src/components/FullContactForm.tsx
import React from 'react';
import { useContactForm } from '../hooks/useContactForm';
import { useLanguage } from '../i18n/useLanguage';
import ContactFormShell from './ContactFormShell';
import FormField from './FormField';

const INITIAL_DATA = { name: '', email: '', phone: '', address: '', message: '' };
const MESSAGE_ROWS = 5;

const FullContactForm: React.FC = () => {
  const form = useContactForm(INITIAL_DATA);
  const { t } = useLanguage();
  const { formData, errors, handleChange } = form;
  const getError = (field: keyof typeof errors) => errors[field] && t.inputErrors[errors[field]];

  return (
    <ContactFormShell
      form={form}
      submitLabel={t.form.sendFull}
      successText={t.form.sentFull}
    >
      <FormField id="name" name="name" label={t.form.name} value={formData.name} onChange={handleChange} error={getError('name')} required />
      <FormField id="email" name="email" label={t.form.email} type="email" value={formData.email} onChange={handleChange} error={getError('email')} required />
      <FormField id="phone" name="phone" label={t.form.phone} type="tel" value={formData.phone ?? ''} onChange={handleChange} />
      <FormField id="address" name="address" label={t.form.address} value={formData.address ?? ''} onChange={handleChange} />
      <FormField id="message" name="message" label={t.form.message} rows={MESSAGE_ROWS} value={formData.message} onChange={handleChange} error={getError('message')} required />
    </ContactFormShell>
  );
};

export default FullContactForm;
