// src/services/contactApi.ts
import type { ContactData } from '../types/contact';

// Lokal läuft das Backend auf Port 3001, online kommt die Adresse aus VITE_API_URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Der schlafende Server braucht bis zu einer Minute zum Starten. Danach gilt die Anfrage als gescheitert.
const REQUEST_TIMEOUT_MS = 90_000;

/** Der Server hat geantwortet, die Anfrage aber nicht angenommen. */
export class ContactRequestError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Kontaktanfrage abgelehnt (Status ${status})`);
    this.status = status;
  }
}

/**
 * Weckt den kostenlosen Server, der bei Inaktivität schläft.
 * Ein Fehler ist hier unkritisch, er zeigt sich spätestens beim Absenden.
 */
export function wakeServer(): void {
  fetch(`${API_URL}/api/health`).catch(() => {});
}

/** Schickt die Nachricht ab und wirft einen Fehler, wenn sie nicht angenommen wurde. */
export async function sendContactMessage(data: ContactData): Promise<void> {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new ContactRequestError(response.status);
  }
}
