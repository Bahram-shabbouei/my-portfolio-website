// src/data/career.ts
import { sameInAll, type Localized } from '../i18n/languages';
import type { TimelineEvent } from '../types/timeline';
import { TODAY } from '../utils/formatPeriod';

// \u200e hält ein Pluszeichen in persischem Text rechts neben "B2"
const TRAINING: Localized = { de: 'Weiterbildung', en: 'Training course', fa: 'دورۀ آموزشی' };

export const experienceEvents: TimelineEvent[] = [
  {
    id: 6,
    period: { from: '07/2026', to: TODAY },
    title: { de: 'Sprinklertechnik', en: 'Sprinkler systems', fa: 'سیستم‌های اسپرینکلر (اطفای حریق)' },
    subtitle: { de: 'Montage und Wartung', en: 'Installation and maintenance', fa: 'نصب و نگهداری' },
  },
  {
    id: 1,
    period: { from: '01/2024', to: '08/2024' },
    title: { de: 'Arzneimittellieferant', en: 'Medicine delivery', fa: 'تحویل دارو' },
    subtitle: { de: 'Selbstständig', en: 'Self-employed', fa: 'شغل آزاد' },
  },
  {
    id: 2,
    period: { from: '03/2018' },
    title: {
      de: 'Praktikum bei SBH Nord Betriebsstätte Berlin',
      en: 'Internship at SBH Nord, Berlin branch',
      fa: 'کارآموزی در SBH Nord، شعبۀ برلین',
    },
    subtitle: { de: 'Praktikum', en: 'Internship', fa: 'کارآموزی' },
  },
  {
    id: 3,
    period: { from: '08/2014', to: '08/2015' },
    title: { de: 'Barista, Monteur (Türkei)', en: 'Barista, fitter (Turkey)', fa: 'باریستا و مونتاژکار (ترکیه)' },
    subtitle: { de: 'Diverse Tätigkeiten', en: 'Various jobs', fa: 'کارهای مختلف' },
  },
  {
    id: 4,
    period: { from: '07/2005', to: '02/2010' },
    title: {
      de: 'Qualitäts- & Laufzeitkontrolleur',
      en: 'Quality and schedule controller',
      fa: 'کارشناس کنترل کیفیت و زمان‌بندی',
    },
    subtitle: {
      de: 'Baufirma SANAYE DRYAIE SHAHID DARVICHY, Bandarabbas, Iran',
      en: 'SANAYE DRYAIE SHAHID DARVICHY construction company, Bandar Abbas, Iran',
      fa: 'شرکت صنایع دریایی شهید درویشی، بندرعباس، ایران',
    },
    description: {
      de: 'Kontrolle der Auftragserfüllung von Subunternehmen im Bereich Stromversorgung.',
      en: 'Monitored the work of subcontractors in the field of power supply.',
      fa: 'نظارت بر کار پیمانکاران فرعی در بخش تأمین برق.',
    },
  },
  {
    id: 5,
    period: { from: '04/2004', to: '06/2005' },
    title: {
      de: 'Pajoohan Sepand Engineering Services',
      en: 'Pajoohan Sepand Engineering Services',
      fa: 'خدمات مهندسی پژوهان سپند',
    },
    subtitle: { de: 'Projektbezogene Tätigkeit', en: 'Project-based work', fa: 'کار پروژه‌ای' },
  },
];

export const educationEvents: TimelineEvent[] = [
  {
    id: 13,
    period: { from: '01/2026', to: '07/2026' },
    title: { de: 'Weiterbildung in Sprinklertechnik', en: 'Training in sprinkler systems', fa: 'دورۀ سیستم‌های اسپرینکلر' },
    subtitle: TRAINING,
  },
  {
    id: 1,
    period: { from: '09/2024', to: '09/2025' },
    title: {
      de: 'Weiterbildung in Webentwicklung & Cloud',
      en: 'Training in web development & cloud',
      fa: 'دورۀ توسعۀ وب و فضای ابری',
    },
    subtitle: { de: 'Techstarter GmbH, Berlin', en: 'Techstarter GmbH, Berlin', fa: 'Techstarter GmbH، برلین' },
  },
  {
    id: 2,
    period: { from: '05/2023', to: '07/2023' },
    title: { de: 'Deutsch für den Beruf CEF B2+', en: 'German for work, CEFR B2+', fa: 'آلمانی برای محیط کار، سطح B2+\u200e' },
    subtitle: TRAINING,
  },
  {
    id: 3,
    period: { from: '03/2023', to: '06/2023' },
    title: {
      de: 'Computerkurs ReDI school basic 2',
      en: 'Computer course, ReDI School Basic 2',
      fa: 'دورۀ کامپیوتر ReDI School Basic 2',
    },
    subtitle: sameInAll('ReDI School of Digital Integration'),
  },
  {
    id: 4,
    period: { from: '09/2022', to: '11/2022' },
    title: { de: 'Computerkurs für die Mittelstufe', en: 'Intermediate computer course', fa: 'دورۀ متوسطۀ کامپیوتر' },
    subtitle: TRAINING,
  },
  {
    id: 5,
    period: { from: '04/2022', to: '06/2022' },
    title: { de: 'Computer Anfängerkurs', en: 'Beginner computer course', fa: 'دورۀ مقدماتی کامپیوتر' },
    subtitle: TRAINING,
  },
  {
    id: 6,
    period: { from: '11/2021', to: '05/2022' },
    title: {
      de: 'Berufssprachkurs Telc Europaratsstufe B2',
      en: 'Vocational German course, telc B2',
      fa: 'دورۀ زبان آلمانی شغلی، telc B2',
    },
    subtitle: TRAINING,
  },
  {
    id: 7,
    period: { from: '04/2018', to: '07/2018' },
    title: { de: 'Deutsch für Zuwanderer B1', en: 'German for immigrants, B1', fa: 'آلمانی برای مهاجران، سطح B1' },
    subtitle: TRAINING,
  },
  {
    id: 8,
    period: { from: '08/2016', to: '08/2017' },
    title: { de: 'Deutsch für Zuwanderer A2', en: 'German for immigrants, A2', fa: 'آلمانی برای مهاجران، سطح A2' },
    subtitle: { de: 'Berufssprachkurs', en: 'Vocational language course', fa: 'دورۀ زبان شغلی' },
  },
  {
    id: 9,
    period: { from: '09/2011', to: '09/2013' },
    title: {
      de: 'Master of Power Electronics and Electric Machine',
      en: 'Master of Power Electronics and Electric Machine',
      fa: 'کارشناسی ارشد الکترونیک قدرت و ماشین‌های الکتریکی',
    },
    subtitle: {
      de: 'Faculty Computer Science and Engineering, Pardis Shahid Abbaspour',
      en: 'Faculty of Computer Science and Engineering, Pardis Shahid Abbaspour',
      fa: 'دانشکدۀ مهندسی و علوم کامپیوتر، پردیس شهید عباسپور',
    },
    description: {
      de: 'Schwerpunkt: Liquid insulation in electric power',
      en: 'Focus: liquid insulation in electric power',
      fa: 'گرایش پژوهشی: عایق‌های مایع در صنعت برق',
    },
  },
  {
    id: 10,
    period: { from: '09/2005', to: '09/2008' },
    title: { de: 'Bachelor in Elektrotechnik', en: 'Bachelor in Electrical Engineering', fa: 'کارشناسی مهندسی برق' },
    subtitle: {
      de: 'Islamische Azad-Universität, Teheran Mitte',
      en: 'Islamic Azad University, Central Tehran',
      fa: 'دانشگاه آزاد اسلامی، واحد تهران مرکزی',
    },
  },
  {
    id: 11,
    period: { from: '1999', to: '2004' },
    title: {
      de: 'Vor-Universität (naturwissenschaftlich) und Vorbereitung',
      en: 'Pre-university (natural sciences) and preparation',
      fa: 'پیش‌دانشگاهی (علوم) و دورۀ آمادگی',
    },
    subtitle: {
      de: 'Seyyed Jamaluddin Asadabadi, Teheran',
      en: 'Seyyed Jamaluddin Asadabadi, Tehran',
      fa: 'سید جمال‌الدین اسدآبادی، تهران',
    },
  },
  {
    id: 12,
    period: { from: '1994', to: '1998' },
    title: { de: 'Abitur', en: 'High school diploma', fa: 'دیپلم دبیرستان' },
    subtitle: { de: 'Rahnama-Gymnasium, Teheran', en: 'Rahnama High School, Tehran', fa: 'دبیرستان رهنما، تهران' },
  },
];
