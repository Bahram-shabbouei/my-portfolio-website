// src/components/FullContactForm.tsx
import React from 'react';
import { useContactForm } from '../hooks/useContactForm';
import ContactFormShell from './ContactFormShell';
import FormField from './FormField';

const INITIAL_DATA = { name: '', email: '', phone: '', address: '', message: '' };
const MESSAGE_ROWS = 5;

const FullContactForm: React.FC = () => {
  const form = useContactForm(INITIAL_DATA);
  const { formData, errors, handleChange } = form;

  return (
    <ContactFormShell
      form={form}
      submitLabel="Nachricht senden"
      successText="Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet und wird bearbeitet."
      errorText="Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut."
    >
      <FormField id="name" name="name" label="Name" value={formData.name} onChange={handleChange} error={errors.name} required />
      <FormField id="email" name="email" label="E-Mail" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
      <FormField id="phone" name="phone" label="Telefon (Optional)" type="tel" value={formData.phone ?? ''} onChange={handleChange} />
      <FormField id="address" name="address" label="Adresse (Optional)" value={formData.address ?? ''} onChange={handleChange} />
      <FormField id="message" name="message" label="Nachricht" rows={MESSAGE_ROWS} value={formData.message} onChange={handleChange} error={errors.message} required />
    </ContactFormShell>
  );
};

export default FullContactForm;
