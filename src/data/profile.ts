// src/data/profile.ts
import { FaGithub, FaLinkedin, FaXingSquare } from 'react-icons/fa';
import type { SocialLink } from '../types/socials';

export const heroData = {
  name: "Bahram Shabbouei Hagh",
  title: "Webentwickler & Elektroingenieur",
  intro: "Ich entwickle Webanwendungen mit React, TypeScript und Node.js. Als Elektroingenieur bringe ich technisches Verständnis und Genauigkeit mit.",
  imageUrl: `${import.meta.env.BASE_URL}portrait.jpg`,
};

export const aboutMeText = [
  "Ich bin Webentwickler und Elektroingenieur. Von September 2024 bis September 2025 habe ich bei Techstarter in Berlin eine Weiterbildung in Webentwicklung und Cloud absolviert.",
  "In meinen Projekten baue ich Oberflächen mit React, entwickle APIs mit Node.js und Flask und nutze Cloud-Dienste von Azure. Auch diese Webseite ist eines davon: mit React-Frontend, eigenem Express-Backend und automatischem Deployment.",
  "Zuvor habe ich mehrere Jahre in der Qualitätskontrolle und Projektüberwachung im Anlagenbau gearbeitet. Von dort bringe ich Sorgfalt, Ausdauer und Erfahrung in der Teamarbeit mit. Mein berufliches Ziel ist die Webentwicklung."
];

export const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/bahram-shabbouei-hagh-31696890/', icon: FaLinkedin },
  { name: 'GitHub', url: 'https://github.com/Bahram-shabbouei', icon: FaGithub },
  { name: 'Xing', url: 'https://www.xing.com/profile/Bahram_ShabboueiHagh/web_profiles/', icon: FaXingSquare },
];
