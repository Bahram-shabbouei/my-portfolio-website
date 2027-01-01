// src/hooks/useContactForm.ts
import { useEffect, useState } from 'react';
import { sendContactMessage, wakeServer } from '../services/contactApi';
import type { ContactData, ContactErrors, SubmitStatus } from '../types/contact';
import { getContactErrorText } from '../utils/contactErrorText';
import { validateContact } from '../utils/validateContact';

// So lange dauert eine normale Antwort höchstens. Danach startet der Server vermutlich gerade.
const SLOW_AFTER_MS = 4000;

/** Verwaltet den Zustand eines Kontaktformulars: Eingaben, Fehler und Versand. */
export function useContactForm(initialData: ContactData) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(null);

  // Beim Öffnen der Seite wecken, damit der Server bereit ist, wenn das Formular ausgefüllt wurde
  useEffect(wakeServer, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const send = async () => {
    setIsSubmitting(true);
    const slowTimer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);

    try {
      await sendContactMessage(formData);
      setSubmitStatus({ kind: 'success' });
      setFormData(initialData);
    } catch (error) {
      console.error('Fehler beim Senden des Formulars:', error);
      setSubmitStatus({ kind: 'error', text: getContactErrorText(error) });
    } finally {
      clearTimeout(slowTimer);
      setIsSlow(false);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus(null);

    const newErrors = validateContact(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    await send();
  };

  return { formData, errors, isSubmitting, isSlow, submitStatus, handleChange, handleSubmit };
}
