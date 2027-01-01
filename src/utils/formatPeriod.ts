// src/utils/formatPeriod.ts
import type { Language, Localized } from '../i18n/languages';
import type { Period } from '../types/timeline';

export const TODAY = 'today';

const TODAY_TEXT: Localized = { de: 'heute', en: 'present', fa: 'امروز' };
const SEPARATOR: Localized = { de: ' - ', en: ' - ', fa: ' تا ' };
const PERSIAN_MONTHS = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

const toPersianDigits = (text: string) => text.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

/** "07/2026" wird zu "ژوئیه ۲۰۲۶", eine Jahreszahl allein zu "۲۰۲۶". */
function toPersianDate(date: string): string {
  if (!date.includes('/')) return toPersianDigits(date);
  const [month, year] = date.split('/');
  return `${PERSIAN_MONTHS[Number(month) - 1]} ${toPersianDigits(year)}`;
}

function formatDate(date: string, language: Language): string {
  if (date === TODAY) return TODAY_TEXT[language];
  return language === 'fa' ? toPersianDate(date) : date;
}

export function formatPeriod({ from, to }: Period, language: Language): string {
  const dates = to ? [from, to] : [from];
  return dates.map((date) => formatDate(date, language)).join(SEPARATOR[language]);
}
