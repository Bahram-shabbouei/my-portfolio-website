// src/data/skills.ts
import { sameInAll } from '../i18n/languages';
import type { LanguageSkill, SkillGroup } from '../types/skills';

export const skillGroups: SkillGroup[] = [
  {
    name: { de: 'Frontend', en: 'Frontend', fa: 'فرانت‌اند' },
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Vite'].map(sameInAll),
  },
  {
    name: { de: 'Backend & Datenbanken', en: 'Backend & databases', fa: 'بک‌اند و پایگاه داده' },
    skills: ['Node.js', 'Express', 'Python', 'Flask', 'MongoDB', 'Cosmos DB'].map(sameInAll),
  },
  {
    name: { de: 'Cloud & Werkzeuge', en: 'Cloud & tools', fa: 'فضای ابری و ابزارها' },
    skills: ['Azure', 'Docker', 'Git', 'GitHub Actions'].map(sameInAll),
  },
  {
    name: { de: 'Weitere Kenntnisse', en: 'Other skills', fa: 'مهارت‌های دیگر' },
    skills: [
      sameInAll('AutoCAD Electrical'),
      sameInAll('MS Office'),
      { de: 'PHP (Grundkenntnisse)', en: 'PHP (basic)', fa: 'PHP (مقدماتی)' },
      { de: 'Photoshop (Grundkenntnisse)', en: 'Photoshop (basic)', fa: 'Photoshop (مقدماتی)' },
    ],
  },
];

// \u200e hält das Pluszeichen in persischem Text rechts neben "B2"
export const languageSkills: LanguageSkill[] = [
  { name: { de: 'Deutsch', en: 'German', fa: 'آلمانی' }, level: { de: 'B2+ (GER)', en: 'B2+ (CEFR)', fa: 'B2+\u200e' } },
  { name: { de: 'Englisch', en: 'English', fa: 'انگلیسی' }, level: { de: 'Gut', en: 'Good', fa: 'خوب' } },
  { name: { de: 'Türkisch', en: 'Turkish', fa: 'ترکی' }, level: { de: 'Muttersprache', en: 'Native', fa: 'زبان مادری' } },
  { name: { de: 'Persisch', en: 'Persian', fa: 'فارسی' }, level: { de: 'Exzellente Kenntnisse', en: 'Excellent', fa: 'عالی' } },
];
