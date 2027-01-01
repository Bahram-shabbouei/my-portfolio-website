// src/components/SkillsSection.tsx
import React from 'react';
import TagList from './TagList';
import styles from './SkillsSection.module.css';
import { languageSkills, skillGroups } from '../data/skills';
import { useLanguage } from '../i18n/useLanguage';

const SkillsSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className={styles.skillsGrid}>
      <div className={styles.skillCategory}>
        <h3>{t.skills.technical}</h3>
        <div className={styles.techSkillsList}>
          {skillGroups.map((group) => (
            <div key={group.name.de} className={styles.skillItem}>
              <span>{group.name[language]}</span>
              <TagList tags={group.skills.map((skill) => skill[language])} />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.skillCategory}>
        <h3>{t.skills.languages}</h3>
        <ul className={styles.languageList}>
          {languageSkills.map((skill) => (
            <li key={skill.name.de}>
              <strong>{skill.name[language]}:</strong> {skill.level[language]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillsSection;
