// src/components/Layout.tsx
import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { fullName } from '../data/profile';
import { TEXT_DIRECTIONS } from '../i18n/languages';
import { useLanguage } from '../i18n/useLanguage';
import LanguageSwitch from './LanguageSwitch';
import SocialLinks from './SocialLinks';
import styles from './Layout.module.css';

const navLinks = [
  { hash: '#ueber-mich', text: 'about' },
  { hash: '#projekte', text: 'projects' },
  { hash: '#faehigkeiten', text: 'skills' },
  { hash: '#berufserfahrung', text: 'experience' },
  { hash: '#ausbildung', text: 'education' },
  { hash: '#kontakt', text: 'contact' },
] as const;

const Layout: React.FC = () => {
  const { hash, key, state } = useLocation();
  const { language, t, getPath } = useLanguage();
  const keepPosition = Boolean(state?.keepPosition); // nach einem Sprachwechsel
  const navigationType = useNavigationType();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // nur auf schmalen Bildschirmen sichtbar

  // Browser und Screenreader erfahren so Sprache und Schreibrichtung
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = TEXT_DIRECTIONS[language];
    document.title = t.pageTitle;
  }, [language, t]);

  // Scrollt zum Abschnitt aus der URL (z.B. /#projekte), auch von /kontakt aus.
  // Seiten ohne Hash beginnen oben; bei Zurück/Vor behält der Browser die Position.
  useEffect(() => {
    if (keepPosition) return;
    if (hash) {
      document.getElementById(hash.substring(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, key, keepPosition, navigationType]);

  return (
    <div>
      <header className={styles.header}>
        <nav className={`${styles.nav} container`}>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <ul id="main-menu" className={`${styles.navList} ${isMenuOpen ? styles.navListOpen : ''}`}>
            {navLinks.map((link) => (
              <li key={link.hash}>
                <Link
                  to={{ pathname: getPath('/'), hash: link.hash }}
                  className={styles.navLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.nav[link.text]}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.navSocials}>
            <LanguageSwitch />
            <SocialLinks linkClassName={styles.socialIconLink} />
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerSocials}>
            <SocialLinks />
          </div>
          <p>© {new Date().getFullYear()} {fullName[language]}.</p>
          <Link to={getPath('/datenschutz')} className={styles.footerLink}>{t.nav.privacy}</Link>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
