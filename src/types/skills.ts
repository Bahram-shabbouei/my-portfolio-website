// src/types/skills.ts
import type { Localized } from '../i18n/languages';

export interface SkillGroup {
  name: Localized;
  skills: Localized[];
}

// Typ für eine einzelne Sprache
export interface LanguageSkill {
  name: Localized;
  level: Localized; // z.B. "B1/B2 (GER)" oder "Muttersprache"
}
