// src/utils/validateContact.ts
import type { ContactData, ContactErrors } from '../types/contact';

const MIN_MESSAGE_LENGTH = 10;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
// Muss zur Prüfung im Backend (validation.ts) passen.
// Buchstaben aller Sprachen (auch persisch mit Halbabstand), dazu Zeichen wie in "O'Neil", "Müller-Lüdenscheidt" oder "Meyer & Co."
const NAME_PATTERN = /^[\p{L}\p{M}\p{N}\u200c .,'’&()-]+$/u;
const TWO_LETTERS = /\p{L}.*\p{L}/u;

function getNameError(name: string): string | undefined {
  const text = name.trim();
  if (!text) return 'Name ist ein Pflichtfeld.';
  if (!NAME_PATTERN.test(text) || !TWO_LETTERS.test(text)) return 'Bitte geben Sie einen gültigen Namen ohne Sonderzeichen ein.';
  return undefined;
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
