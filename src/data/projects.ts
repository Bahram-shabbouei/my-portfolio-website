// src/data/projects.ts
import { sameInAll } from '../i18n/languages';
import type { Project } from '../types/projects';

export const projects: Project[] = [
  {
    id: 1,
    title: sameInAll('Smart Productivity App'),
    role: {
      de: 'Full-Stack-Entwicklung (Abschlussprojekt bei Techstarter)',
      en: 'Full-stack development (final project at Techstarter)',
      fa: 'توسعۀ فول‌استک (پروژۀ پایانی در Techstarter)',
    },
    description: {
      de: 'Eine To-Do-Anwendung mit serverloser API. Aufgaben lassen sich anlegen, abhaken, filtern und löschen, eine Übersicht zeigt Statistiken dazu. Die Daten liegen in Azure Cosmos DB.',
      en: 'A to-do application with a serverless API. Tasks can be created, completed, filtered and deleted, and an overview shows statistics. The data is stored in Azure Cosmos DB.',
      fa: 'یک برنامۀ مدیریت کارها با API بدون سرور. می‌توان کارها را ساخت، انجام‌شده علامت زد، فیلتر و حذف کرد و آمارشان را در یک نمای کلی دید. داده‌ها در Azure Cosmos DB ذخیره می‌شوند.',
    },
    technologies: ['React', 'JavaScript', 'Azure Functions', 'Cosmos DB', 'Docker'],
    imageUrl: `${import.meta.env.BASE_URL}project-productivity.png`,
    repoUrl: 'https://github.com/Bahram-shabbouei/smart-productivity-app',
  },
  {
    id: 3,
    title: { de: 'Persönliche Portfolio-Website', en: 'Personal portfolio website', fa: 'وب‌سایت شخصی من' },
    role: {
      de: 'Full-Stack-Entwicklung (eigenes Projekt)',
      en: 'Full-stack development (own project)',
      fa: 'توسعۀ فول‌استک (پروژۀ شخصی)',
    },
    description: {
      de: 'Diese Webseite: ein React-Frontend und ein separates Express-Backend für das Kontaktformular. Das Backend prüft die Eingaben, begrenzt Missbrauch und leitet Nachrichten per E-Mail weiter. Jede Änderung wird über GitHub Actions automatisch geprüft und veröffentlicht.',
      en: 'This website: a React frontend and a separate Express backend for the contact form. The backend checks the input, limits abuse and forwards messages by email. Every change is checked and published automatically with GitHub Actions.',
      fa: 'همین وب‌سایت: یک فرانت‌اند React و یک بک‌اند جداگانۀ Express برای فرم تماس. بک‌اند ورودی‌ها را بررسی می‌کند، جلوی سوءاستفاده را می‌گیرد و پیام‌ها را با ایمیل می‌فرستد. هر تغییر با GitHub Actions خودکار بررسی و منتشر می‌شود.',
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'GitHub Actions'],
    imageUrl: `${import.meta.env.BASE_URL}project-portfolio.jpg`,
    repoUrl: 'https://github.com/Bahram-shabbouei/my-portfolio-website',
  },
  {
    id: 2,
    title: { de: 'Night Crawler (Team-Projekt)', en: 'Night Crawler (team project)', fa: 'Night Crawler (پروژۀ گروهی)' },
    role: {
      de: 'Mitarbeit im Team (React, Flask)',
      en: 'Team member (React, Flask)',
      fa: 'عضو تیم (React و Flask)',
    },
    description: {
      de: 'Eine Webanwendung, die Stellenanzeigen sucht und verwaltet, gestartet von einem Kurskollegen. Ich habe an den Lesezeichen und Such-Alerts gearbeitet: an der Oberfläche in React und an der Flask-API, einschließlich Speicherung in MongoDB und E-Mail-Benachrichtigungen.',
      en: 'A web application that finds and manages job ads, started by a fellow course participant. I worked on the bookmarks and search alerts: on the React interface and the Flask API, including storage in MongoDB and email notifications.',
      fa: 'یک برنامۀ وب برای جست‌وجو و مدیریت آگهی‌های شغلی که یکی از هم‌دوره‌ای‌هایم شروعش کرد. من روی نشان‌کردن آگهی‌ها و هشدارهای جست‌وجو کار کردم: رابط کاربری React و API در Flask، همراه با ذخیره‌سازی در MongoDB و اطلاع‌رسانی با ایمیل.',
    },
    technologies: ['React', 'Python', 'Flask', 'MongoDB'],
    imageUrl: `${import.meta.env.BASE_URL}project-nightcrawler.jpg`,
    repoUrl: 'https://github.com/MrRobob/Project-Night-Crawler',
  },
];
