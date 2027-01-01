// src/types/skills.ts

export interface SkillGroup {
  name: string;
  skills: string[];
}

// Typ für eine einzelne Sprache
export interface LanguageSkill {
  name: string;
  level: string; // z.B. "B1/B2 (GER)" oder "Muttersprache"
}
