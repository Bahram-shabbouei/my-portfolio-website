// src/types/projects.ts
import type { Localized } from '../i18n/languages';

export interface Project {
  id: number;
  title: Localized;
  role: Localized;
  description: Localized;
  technologies: string[];
  imageUrl?: string; // Ein optionales Bild für die Projektkarte
  projectUrl?: string; // Ein optionaler Link zum Live-Projekt
  repoUrl?: string; // Ein optionaler Link zum GitHub-Repository
}
