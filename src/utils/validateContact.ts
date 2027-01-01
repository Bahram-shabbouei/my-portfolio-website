// src/utils/validateContact.ts
import type { ContactData, ContactErrors, InputError } from '../types/contact';

const MIN_MESSAGE_LENGTH = 10; // steht auch im Text messageTooShort jeder Sprache
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
// Muss zur Prüfung im Backend (validation.ts) passen.
// Buchstaben aller Sprachen (auch persisch mit Halbabstand), dazu Zeichen wie in "O'Neil", "Müller-Lüdenscheidt" oder "Meyer & Co."
const NAME_PATTERN = /^[\p{L}\p{M}\p{N}\u200c .,'’&()-]+$/u;
const TWO_LETTERS = /\p{L}.*\p{L}/u;

function getNameError(name: string): InputError | undefined {
  const text = name.trim();
  if (!text) return 'nameMissing';
  if (!NAME_PATTERN.test(text) || !TWO_LETTERS.test(text)) return 'nameInvalid';
  return undefined;
}

function getEmailError(email: string): InputError | undefined {
  if (!email.trim()) return 'emailMissing';
  if (!EMAIL_PATTERN.test(email)) return 'emailInvalid';
  return undefined;
}

function getMessageError(message: string): InputError | undefined {
  const text = message.trim();
  if (!text) return 'messageMissing';
  if (text.length < MIN_MESSAGE_LENGTH) return 'messageTooShort';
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
