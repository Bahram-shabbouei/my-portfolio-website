// src/AppRoutes.tsx
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { LANGUAGES, getLocalizedPath } from './i18n/languages';
import FullContactPage from './pages/FullContactPage';
import PortfolioPage from './pages/PortfolioPage';
import PrivacyPage from './pages/PrivacyPage';

/** Alle Seiten, jeweils in jeder Sprache: /kontakt, /en/kontakt, /fa/kontakt */
const AppRoutes = () => (
  <Routes>
    {LANGUAGES.map((language) => (
      <Route key={language} path={getLocalizedPath('/', language)} element={<Layout />}>
        <Route index element={<PortfolioPage />} />
        <Route path="kontakt" element={<FullContactPage />} />
        <Route path="datenschutz" element={<PrivacyPage />} />
      </Route>
    ))}
  </Routes>
);

export default AppRoutes;
