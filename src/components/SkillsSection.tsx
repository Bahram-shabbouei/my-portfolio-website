// src/components/SkillsSection.tsx
import React from 'react';
import TagList from './TagList';
import styles from './SkillsSection.module.css';
import type { SkillGroup, LanguageSkill } from '../types/skills';

const skillGroups: SkillGroup[] = [
  { name: "Frontend", skills: ["React", "TypeScript", "JavaScript", "HTML & CSS", "Vite"] },
  { name: "Backend & Datenbanken", skills: ["Node.js", "Express", "Python", "Flask", "MongoDB", "Cosmos DB"] },
  { name: "Cloud & Werkzeuge", skills: ["Azure", "Docker", "Git", "GitHub Actions"] },
  { name: "Weitere Kenntnisse", skills: ["AutoCAD Electrical", "MS Office", "PHP (Grundkenntnisse)", "Photoshop (Grundkenntnisse)"] },
];

const languageSkills: LanguageSkill[] = [
  { name: "Deutsch", level: "B1/B2 (GER)" },
  { name: "Englisch", level: "Gut" },
  { name: "Türkisch", level: "Muttersprache" },
  { name: "Persisch", level: "Exzellente Kenntnisse" },
];

// Die SkillsSection-Komponente
// Diese Komponente zeigt die technischen und sprachlichen Fähigkeiten
const SkillsSection: React.FC = () => {
  return (
    <div className={styles.skillsGrid}>
      <div className={styles.skillCategory}>
        <h3>Technische Kenntnisse</h3>
        <div className={styles.techSkillsList}>
          {skillGroups.map((group) => (
            <div key={group.name} className={styles.skillItem}>
              <span>{group.name}</span>
              <TagList tags={group.skills} />
            </div>
          ))}
        </div>
      </div>

      {/* Sprachkenntnisse */}
      <div className={styles.skillCategory}>
        <h3>Sprachkenntnisse</h3>
        <ul className={styles.languageList}>
          {languageSkills.map((language) => (
            <li key={language.name}>
              <strong>{language.name}:</strong> {language.level}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillsSection;