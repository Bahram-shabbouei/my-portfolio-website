// src/types/contact.ts

export interface ContactData {
  name: string;
  email: string;
  message: string;
  phone?: string;
  address?: string;
  website?: string; // Bot-Falle, siehe Honeypot.tsx
}

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export type SubmitStatus = { kind: 'success' } | { kind: 'error'; text: string } | null;
