// src/pages/PortfolioPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import Section from '../components/Section';
import ShortContactForm from '../components/ShortContactForm';
import SkillsSection from '../components/SkillsSection';
import Timeline from '../components/Timeline';
import { ausbildungsEvents, berufserfahrungEvents } from '../data/career';
import { aboutMeText, heroData } from '../data/profile';
import styles from './PortfolioPage.module.css';

const PortfolioPage: React.FC = () => {
  return (
    <>
      <HeroSection {...heroData} />
      <Section title="Über mich" id="ueber-mich">
        <div className={`${styles.aboutText} container`}>
          {aboutMeText.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </Section>
      <Section title="Projekte" id="projekte">
        <div className="container">
          <ProjectsSection />
        </div>
      </Section>
      <Section title="Fähigkeiten" id="faehigkeiten">
        <div className="container">
          <SkillsSection />
        </div>
      </Section>
      <Section title="Berufserfahrung" id="berufserfahrung">
        <Timeline events={berufserfahrungEvents} />
      </Section>
      <Section title="Ausbildung" id="ausbildung">
        <Timeline events={ausbildungsEvents} />
      </Section>
      <Section title="Kontakt" id="kontakt">
        <div className={`${styles.contactIntro} container`}>
            <h3>Haben Sie eine kurze Frage?</h3>
            <p>Hinterlassen Sie einfach Ihren Namen und Ihre E-Mail.</p>
            <ShortContactForm />
            <h3 className={styles.marginTop2rem}>Möchten Sie mir Ihr Anliegen detaillierter mitteilen?</h3>
            <p>Nutzen Sie das vollständige Formular auf der Kontaktseite.</p>
            <Link to="/kontakt" className={styles.fullContactLink}>
                Zum detaillierten Kontaktformular
            </Link>
        </div>
      </Section>
    </>
  );
};

export default PortfolioPage;
