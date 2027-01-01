// src/components/HeroSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import SocialLinks from './SocialLinks';
import styles from './HeroSection.module.css';

interface HeroProps {
  name: string;
  title: string;
  intro: string;
  imageUrl: string;
}

const HeroSection: React.FC<HeroProps> = ({ name, title, intro, imageUrl }) => {
  return (
    <header id="hero-section" className={styles.heroContainer}>
        <div className="container">
            <img src={imageUrl} alt={`Profilbild von ${name}`} className={styles.profileImage} />
            <h1 className={styles.heroName}>{name}</h1>
            <h2 className={styles.heroTitle}>{title}</h2>
            <p className={styles.heroIntro}>{intro}</p>
            <Link to={{ pathname: '/', hash: '#projekte' }} className={styles.heroButton}>Projekte ansehen</Link>

            <div className={styles.heroSocials}>
              <SocialLinks />
            </div>
        </div>
    </header>
  );
};

export default HeroSection;
