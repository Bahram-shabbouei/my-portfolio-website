// src/components/Layout.tsx
import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import SocialLinks from './SocialLinks';
import styles from './Layout.module.css';

const navLinks = [
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#projekte", label: "Projekte" },
  { href: "#faehigkeiten", label: "Fähigkeiten" },
  { href: "#berufserfahrung", label: "Berufserfahrung" },
  { href: "#ausbildung", label: "Ausbildung" },
  { href: "#kontakt", label: "Kontakt" },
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
          <p>© {new Date().getFullYear()} Bahram Shabbouei Hagh.</p>
          <Link to="/datenschutz" className={styles.footerLink}>Datenschutz</Link>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
