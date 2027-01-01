// src/types/skills.ts

// Typ für einen einzelnen technischen Skill mit einem Level von 0-100
export interface SkillGroup {
  name: string;
  skills: string[];
}

// Typ für eine einzelne Sprache
export interface LanguageSkill {
  name: string;
  level: string; // z.B. "B1/B2 (GER)" oder "Muttersprache"
}