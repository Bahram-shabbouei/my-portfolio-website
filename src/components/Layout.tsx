// src/components/Layout.tsx (FINALE VERSION)
import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import styles from './Layout.module.css';

// Importiere die Icons und den Typ
import type { SocialLink } from '../types/socials';
import { FaBars, FaGithub, FaLinkedin, FaTimes, FaXingSquare } from 'react-icons/fa';

// === DATEN AN EINER STELLE ===
const navLinks = [
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#ausbildung", label: "Ausbildung" },
  { href: "#berufserfahrung", label: "Berufserfahrung" },
  { href: "#faehigkeiten", label: "Fähigkeiten" },
  { href: "#projekte", label: "Projekte" },
  { href: "#kontakt", label: "Kontakt" },
];

const socialLinks: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/bahram-shabbouei-hagh-31696890/', icon: FaLinkedin },
  { name: 'GitHub', url: 'https://github.com/Bahram-shabbouei', icon: FaGithub },
  { name: 'Xing', url: 'https://www.xing.com/profile/Bahram_ShabboueiHagh/web_profiles/', icon: FaXingSquare }
];

const Layout: React.FC = () => {
  const { hash, key } = useLocation();
  const navigationType = useNavigationType();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // nur auf schmalen Bildschirmen sichtbar

  // Scrollt zum Abschnitt aus der URL (z.B. /#projekte), auch von /kontakt aus.
  // Seiten ohne Hash beginnen oben; bei Zurück/Vor behält der Browser die Position.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.substring(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, key, navigationType]);

  return (
    <div>
      <header className={styles.header}>
        <nav className={`${styles.nav} container`}>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <ul id="main-menu" className={`${styles.navList} ${isMenuOpen ? styles.navListOpen : ''}`}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={{ pathname: "/", hash: link.href }}
                  className={styles.navLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.navSocials}>
            {socialLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                // HINZUGEFÜGT für Barrierefreiheit und Tooltips
                aria-label={`Besuche mein ${link.name} Profil`}
                title={link.name}
                className={styles.socialIconLink}
              >
                <link.icon />
              </a>
            ))}
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerSocials}>
             {socialLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name} aria-label={`Besuche mein ${link.name} Profil`}>
                    <link.icon />
                </a>
            ))}
          </div>
          <p>© {new Date().getFullYear()} Bahram Shabbouei Hagh.</p>
          <Link to="/datenschutz" className={styles.footerLink}>Datenschutz</Link>
        </div>
      </footer>
    </div>
  );
};
export default Layout;