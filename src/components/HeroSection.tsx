// src/components/HeroSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { fullName, intro, jobTitle, portraitUrl } from '../data/profile';
import { useLanguage } from '../i18n/useLanguage';
import SocialLinks from './SocialLinks';
import styles from './HeroSection.module.css';

const HeroSection: React.FC = () => {
  const { language, t, getPath } = useLanguage();
  const name = fullName[language];

  return (
    <header id="hero-section" className={styles.heroContainer}>
      <div className="container">
        <img src={portraitUrl} alt={`${t.hero.portraitAlt} ${name}`} className={styles.profileImage} />
        <h1 className={styles.heroName}>{name}</h1>
        <h2 className={styles.heroTitle}>{jobTitle[language]}</h2>
        <p className={styles.heroIntro}>{intro[language]}</p>
        <Link to={{ pathname: getPath('/'), hash: '#projekte' }} className={styles.heroButton}>
          {t.hero.viewProjects}
        </Link>
        <div className={styles.heroSocials}>
          <SocialLinks />
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
