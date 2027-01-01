// src/data/skills.ts
import type { LanguageSkill, SkillGroup } from '../types/skills';

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", skills: ["React", "TypeScript", "JavaScript", "HTML & CSS", "Vite"] },
  { name: "Backend & Datenbanken", skills: ["Node.js", "Express", "Python", "Flask", "MongoDB", "Cosmos DB"] },
  { name: "Cloud & Werkzeuge", skills: ["Azure", "Docker", "Git", "GitHub Actions"] },
  { name: "Weitere Kenntnisse", skills: ["AutoCAD Electrical", "MS Office", "PHP (Grundkenntnisse)", "Photoshop (Grundkenntnisse)"] },
];

export const languageSkills: LanguageSkill[] = [
  { name: "Deutsch", level: "B1/B2 (GER)" },
  { name: "Englisch", level: "Gut" },
  { name: "Türkisch", level: "Muttersprache" },
  { name: "Persisch", level: "Exzellente Kenntnisse" },
];
