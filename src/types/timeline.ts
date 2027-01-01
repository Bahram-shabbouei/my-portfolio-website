// src/types/timeline.ts
import type { Localized } from '../i18n/languages';

/** Zeitraum mit Angaben wie "07/2026" oder "1999". Ohne Ende ist es ein einzelner Zeitpunkt. */
export interface Period {
  from: string;
  to?: string; // TODAY aus formatPeriod.ts bedeutet: dauert noch an
}

export interface TimelineEvent {
  id: number;
  period: Period;
  title: Localized;
  subtitle: Localized;
  description?: Localized;
}
