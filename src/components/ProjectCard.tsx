// src/components/ProjectCard.tsx
import React from 'react';
import styles from './ProjectCard.module.css';
import TagList from './TagList';
import { useLanguage } from '../i18n/useLanguage';
import type { Project } from '../types/projects';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { language, t } = useLanguage();
  const title = project.title[language];

  return (
    <div className={styles.card}>
      {project.imageUrl && (
        <img src={project.imageUrl} alt={`${t.projects.previewAlt} ${title}`} className={styles.cardImage} />
      )}
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardRole}>
          <strong>{t.projects.role}:</strong> {project.role[language]}
        </p>
        <p className={styles.cardDescription}>{project.description[language]}</p>
        <TagList tags={project.technologies} />
        <div className={styles.cardActions}>
          {project.projectUrl && (
            <a href={project.projectUrl} className={styles.button} target="_blank" rel="noopener noreferrer">
              {t.projects.open}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} className={`${styles.button} ${styles.buttonSecondary}`} target="_blank" rel="noopener noreferrer">
              {t.projects.repository}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
