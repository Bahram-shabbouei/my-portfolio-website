// src/utils/validateContact.ts
import type { ContactData, ContactErrors } from '../types/contact';

const MIN_MESSAGE_LENGTH = 10;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function getNameError(name: string): string | undefined {
  return name.trim() ? undefined : 'Name ist ein Pflichtfeld.';
}

function getEmailError(email: string): string | undefined {
  if (!email.trim()) return 'E-Mail ist ein Pflichtfeld.';
  if (!EMAIL_PATTERN.test(email)) return 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
  return undefined;
}

function getMessageError(message: string): string | undefined {
  const text = message.trim();
  if (!text) return 'Nachricht ist ein Pflichtfeld.';
  if (text.length < MIN_MESSAGE_LENGTH) {
    return `Die Nachricht muss mindestens ${MIN_MESSAGE_LENGTH} Zeichen lang sein.`;
  }
  return undefined;
}

/** Prüft die Eingaben. Ein leeres Ergebnis bedeutet: alles gültig. */
export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {
    name: getNameError(data.name),
    email: getEmailError(data.email),
    message: getMessageError(data.message),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, error]) => error));
}
