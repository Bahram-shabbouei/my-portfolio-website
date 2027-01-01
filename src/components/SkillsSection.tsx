// src/components/SkillsSection.tsx
import React from 'react';
import TagList from './TagList';
import styles from './SkillsSection.module.css';
import { languageSkills, skillGroups } from '../data/skills';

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
