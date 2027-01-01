// src/pages/PortfolioPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import Section from '../components/Section';
import ShortContactForm from '../components/ShortContactForm';
import SkillsSection from '../components/SkillsSection';
import Timeline from '../components/Timeline';
import { educationEvents, experienceEvents } from '../data/career';
import { aboutMeText } from '../data/profile';
import { useLanguage } from '../i18n/useLanguage';
import styles from './PortfolioPage.module.css';

const PortfolioPage: React.FC = () => {
  const { language, t, getPath } = useLanguage();

  return (
    <>
      <HeroSection />
      <Section title={t.nav.about} id="ueber-mich">
        <div className={`${styles.aboutText} container`}>
          {aboutMeText[language].map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </Section>
      <Section title={t.nav.projects} id="projekte">
        <div className="container">
          <ProjectsSection />
        </div>
      </Section>
      <Section title={t.nav.skills} id="faehigkeiten">
        <div className="container">
          <SkillsSection />
        </div>
      </Section>
      <Section title={t.nav.experience} id="berufserfahrung">
        <Timeline events={experienceEvents} />
      </Section>
      <Section title={t.nav.education} id="ausbildung">
        <Timeline events={educationEvents} />
      </Section>
      <Section title={t.nav.contact} id="kontakt">
        <div className={`${styles.contactIntro} container`}>
            <h3>{t.contact.shortTitle}</h3>
            <p>{t.contact.shortText}</p>
            <ShortContactForm />
            <h3 className={styles.marginTop2rem}>{t.contact.fullTitle}</h3>
            <p>{t.contact.fullText}</p>
            <Link to={getPath('/kontakt')} className={styles.fullContactLink}>
                {t.contact.fullLink}
            </Link>
        </div>
      </Section>
    </>
  );
};

export default PortfolioPage;
