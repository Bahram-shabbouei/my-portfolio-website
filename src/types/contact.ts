// src/types/contact.ts
import type { Texts } from '../i18n/texts/de';

export interface ContactData {
  name: string;
  email: string;
  message: string;
  phone?: string;
  address?: string;
  website?: string; // Bot-Falle, siehe Honeypot.tsx
}

export type InputError = keyof Texts['inputErrors'];
export type SendError = keyof Texts['sendErrors'];

export type ContactErrors = Partial<Record<keyof ContactData, InputError>>;

export type SubmitStatus = { kind: 'success' } | { kind: 'error'; reason: SendError } | null;
