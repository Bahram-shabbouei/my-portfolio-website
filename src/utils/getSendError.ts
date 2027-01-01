// src/utils/getSendError.ts
import { ContactRequestError } from '../services/contactApi';
import type { SendError } from '../types/contact';

const ERROR_BY_STATUS: Record<number, SendError> = {
  400: 'invalidInput',
  413: 'invalidInput',
  429: 'tooManyRequests',
};

/** Erkennt, warum das Senden gescheitert ist. Den passenden Hinweis dazu enthalten die Texte jeder Sprache. */
export function getSendError(error: unknown): SendError {
  if (error instanceof ContactRequestError) return ERROR_BY_STATUS[error.status] ?? 'unknown';
  // fetch meldet fehlende Verbindungen als TypeError und abgelaufene Anfragen als TimeoutError
  if (error instanceof TypeError) return 'noConnection';
  if (error instanceof Error && error.name === 'TimeoutError') return 'timeout';
  return 'unknown';
}
