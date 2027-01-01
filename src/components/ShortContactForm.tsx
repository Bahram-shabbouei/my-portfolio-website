// src/components/ShortContactForm.tsx
import React from 'react';
import { useContactForm } from '../hooks/useContactForm';
import ContactFormShell from './ContactFormShell';
import FormField from './FormField';

// Das kurze Formular hat kein Nachrichtenfeld, das Backend verlangt aber eine Nachricht
const INITIAL_DATA = { name: '', email: '', message: 'Kurze Anfrage via Portfolio-Seite.' };

const ShortContactForm: React.FC = () => {
  const form = useContactForm(INITIAL_DATA);
  const { formData, errors, handleChange } = form;

  return (
    <ContactFormShell
      form={form}
      submitLabel="Anfrage senden"
      successText="Vielen Dank, Ihre Anfrage wurde gesendet!"
      errorText="Senden fehlgeschlagen. Bitte versuchen Sie es erneut."
    >
      <FormField id="short-name" name="name" label="Name" value={formData.name} onChange={handleChange} error={errors.name} required />
      <FormField id="short-email" name="email" label="E-Mail" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
    </ContactFormShell>
  );
};

export default ShortContactForm;
