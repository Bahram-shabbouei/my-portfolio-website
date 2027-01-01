// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/persianFont.css';
import App from './App.tsx';
import { openStoredLanguage } from './i18n/storedLanguage';
import './styles/global.css';

// Muss zur id in index.html passen
const ROOT_ELEMENT_ID = 'root';

function getRootElement(): HTMLElement {
  const element = document.getElementById(ROOT_ELEMENT_ID);

  if (!element) {
    throw new Error(
      `Root element with id "${ROOT_ELEMENT_ID}" was not found in index.html`
    );
  }

  return element;
}

/**
 * Mountet die React-App in das Root-Element.
 */
function renderApp(rootElement: HTMLElement): void {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

openStoredLanguage(import.meta.env.BASE_URL);
renderApp(getRootElement());
