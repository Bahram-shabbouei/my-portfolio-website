// src/components/ProjectsSection.tsx
import React from 'react';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import styles from './ProjectsSection.module.css';
import { projects } from '../data/projects';

const ProjectsSection: React.FC = () => {
  return (
    <div className={styles.projectsGrid}>
      {projects.map((project) => (
        <Reveal key={project.id}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
};

export default ProjectsSection;
