// src/data/profile.ts
import { FaGithub, FaLinkedin, FaXingSquare } from 'react-icons/fa';
import type { Localized } from '../i18n/languages';
import type { SocialLink } from '../types/socials';

export const fullName: Localized = {
  de: 'Bahram Shabbouei Hagh',
  en: 'Bahram Shabbouei Hagh',
  fa: 'بهرام شب بوئی حق',
};

export const jobTitle: Localized = {
  de: 'Webentwickler & Elektroingenieur',
  en: 'Web Developer & Electrical Engineer',
  fa: 'توسعه‌دهندۀ وب و مهندس برق',
};

export const intro: Localized = {
  de: 'Ich entwickle Webanwendungen mit React, TypeScript und Node.js. Als Elektroingenieur bringe ich technisches Verständnis und Genauigkeit mit.',
  en: 'I build web applications with React, TypeScript and Node.js. As an electrical engineer, I bring technical understanding and precision.',
  fa: 'با React و TypeScript و Node.js برنامه‌های وب می‌سازم. به‌عنوان مهندس برق، درک فنی و دقت را هم با خود می‌آورم.',
};

export const CONTACT_EMAIL = 'bahramshabbouei@gmail.com';

export const portraitUrl = `${import.meta.env.BASE_URL}portrait.jpg`;

export const aboutMeText: Localized<string[]> = {
  de: [
    'Ich bin Webentwickler und Elektroingenieur. Von September 2024 bis September 2025 habe ich bei Techstarter in Berlin eine Weiterbildung in Webentwicklung und Cloud absolviert.',
    'In meinen Projekten baue ich Oberflächen mit React, entwickle APIs mit Node.js und Flask und nutze Cloud-Dienste von Azure. Auch diese Webseite ist eines davon: mit React-Frontend, eigenem Express-Backend und automatischem Deployment.',
    'Zuvor habe ich mehrere Jahre in der Qualitätskontrolle und Projektüberwachung im Anlagenbau gearbeitet. Von dort bringe ich Sorgfalt, Ausdauer und Erfahrung in der Teamarbeit mit. Mein berufliches Ziel ist die Webentwicklung.',
  ],
  en: [
    'I am a web developer and electrical engineer. From September 2024 to September 2025, I completed a training program in web development and cloud at Techstarter in Berlin.',
    'In my projects, I build user interfaces with React, develop APIs with Node.js and Flask, and use Azure cloud services. This website is one of them: with a React frontend, its own Express backend and automatic deployment.',
    'Before that, I spent several years in quality control and project monitoring in plant construction. That work taught me care, persistence and teamwork. My professional goal is web development.',
  ],
  fa: [
    'من توسعه‌دهندۀ وب و مهندس برق هستم. از سپتامبر ۲۰۲۴ تا سپتامبر ۲۰۲۵ در Techstarter برلین یک دورۀ آموزشی توسعۀ وب و فضای ابری را گذراندم.',
    'در پروژه‌هایم رابط کاربری را با React می‌سازم، با Node.js و Flask برای آن‌ها API می‌نویسم و از سرویس‌های ابری Azure استفاده می‌کنم. همین وب‌سایت هم یکی از آن‌هاست: با فرانت‌اند React، بک‌اند جداگانۀ Express و انتشار خودکار.',
    'پیش از آن چند سال در کنترل کیفیت و نظارت بر پروژه‌های صنعتی کار کردم. دقت، پشتکار و تجربۀ کار گروهی را از آنجا آورده‌ام. هدف شغلی من توسعۀ وب است.',
  ],
};

export const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/bahram-shabbouei-hagh-31696890/', icon: FaLinkedin },
  { name: 'GitHub', url: 'https://github.com/Bahram-shabbouei', icon: FaGithub },
  { name: 'Xing', url: 'https://www.xing.com/profile/Bahram_ShabboueiHagh/web_profiles/', icon: FaXingSquare },
];
