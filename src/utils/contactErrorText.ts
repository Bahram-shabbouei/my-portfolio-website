// src/utils/contactErrorText.ts
import { ContactRequestError } from '../services/contactApi';

const TEXT = {
  tooManyRequests: 'Es sind gerade zu viele Anfragen eingegangen. Bitte versuchen Sie es in etwa 15 Minuten erneut.',
  invalidInput: 'Der Server konnte Ihre Angaben nicht annehmen. Bitte prüfen Sie Ihre Eingaben.',
  noConnection: 'Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
  timeout: 'Der Server antwortet gerade nicht. Bitte versuchen Sie es in ein paar Minuten erneut.',
  unknown: 'Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut.',
};

const TEXT_BY_STATUS: Record<number, string> = {
  400: TEXT.invalidInput,
  413: TEXT.invalidInput,
  429: TEXT.tooManyRequests,
};

/** Übersetzt einen Fehler beim Senden in einen Hinweis, der dem Besucher weiterhilft. */
export function getContactErrorText(error: unknown): string {
  if (error instanceof ContactRequestError) return TEXT_BY_STATUS[error.status] ?? TEXT.unknown;
  // fetch meldet fehlende Verbindungen als TypeError und abgelaufene Anfragen als TimeoutError
  if (error instanceof TypeError) return TEXT.noConnection;
  if (error instanceof Error && error.name === 'TimeoutError') return TEXT.timeout;
  return TEXT.unknown;
}
