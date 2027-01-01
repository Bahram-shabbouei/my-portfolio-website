// src/components/ProjectsSection.tsx
import React from 'react';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import styles from './ProjectsSection.module.css';
import type { Project } from '../types/projects';

const projects: Project[] = [
  {
    id: 1,
    title: "Smart Productivity App",
    role: "Full-Stack-Entwicklung (Abschlussprojekt bei Techstarter)",
    description: "Eine To-Do-Anwendung mit serverloser API. Aufgaben lassen sich anlegen, bearbeiten und löschen, ein Dashboard zeigt Statistiken dazu. Die Daten liegen in Azure Cosmos DB.",
    technologies: ["React", "JavaScript", "Azure Functions", "Cosmos DB", "Chart.js", "Docker"],
    imageUrl: `${import.meta.env.BASE_URL}project-preview1.png`,
    repoUrl: "https://github.com/Bahram-shabbouei/my-smart-productivity-app"
  },
  {
    id: 3,
    title: "Persönliche Portfolio-Website",
    role: "Full-Stack-Entwicklung (eigenes Projekt)",
    description: "Diese Webseite: ein React-Frontend und ein separates Express-Backend für das Kontaktformular. Das Backend prüft die Eingaben, begrenzt Missbrauch und leitet Nachrichten per E-Mail weiter. Jede Änderung wird über GitHub Actions automatisch geprüft und veröffentlicht.",
    technologies: ["React", "TypeScript", "Vite", "Node.js", "Express", "GitHub Actions"],
    imageUrl: `${import.meta.env.BASE_URL}project-preview2.png`,
    repoUrl: "https://github.com/Bahram-shabbouei/my-portfolio-website"
  },
  {
    id: 2,
    title: "Night Crawler (Team-Projekt)",
    role: "Mitarbeit im Team (React, Flask)",
    description: "Eine Webanwendung, die Stellenanzeigen sucht und verwaltet, gestartet von einem Kurskollegen. Ich habe an den Lesezeichen und Such-Alerts gearbeitet: an der Oberfläche in React und an der Flask-API, einschließlich Speicherung in MongoDB und E-Mail-Benachrichtigungen.",
    technologies: ["React", "Python", "Flask", "MongoDB"],
    imageUrl: `${import.meta.env.BASE_URL}project-preview3.png`,
    repoUrl: "https://github.com/MrRobob/Project-Night-Crawler"
  },
];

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