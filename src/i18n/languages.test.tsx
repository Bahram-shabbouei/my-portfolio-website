import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AppRoutes from '../AppRoutes';
import { TODAY, formatPeriod } from '../utils/formatPeriod';
import { getLanguage, getLocalizedPath } from './languages';

const openPage = (path: string) => render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('Adressen', () => {
  it.each([['/', 'de'], ['/kontakt', 'de'], ['/en', 'en'], ['/fa/kontakt', 'fa'], ['/fr', 'de']])('erkennt in %s die Sprache %s', (path, language) => {
    expect(getLanguage(path)).toBe(language);
  });

  it('behält beim Sprachwechsel die Seite', () => {
    expect(getLocalizedPath('/en/kontakt', 'fa')).toBe('/fa/kontakt');
    expect(getLocalizedPath('/fa/kontakt', 'de')).toBe('/kontakt');
    expect(getLocalizedPath('/', 'en')).toBe('/en');
  });
});

describe('Seiten', () => {
  it.each([
    ['/', 'de', 'ltr', 'Über mich'],
    ['/en', 'en', 'ltr', 'About me'],
    ['/fa', 'fa', 'rtl', 'دربارۀ من'],
  ])('zeigt %s in der richtigen Sprache und Richtung', (path, language, direction, title) => {
    openPage(path);
    expect(screen.getByRole('heading', { name: title })).toBeTruthy();
    expect(document.documentElement.lang).toBe(language);
    expect(document.documentElement.dir).toBe(direction);
  });

  it('wechselt die Sprache und behält dabei die Eingaben', () => {
    openPage('/kontakt');
    fireEvent.change(screen.getByLabelText('Nachricht'), { target: { value: 'Mein Text' } });
    fireEvent.click(screen.getByRole('link', { name: 'English' }));
    expect(screen.getByLabelText<HTMLTextAreaElement>('Message').value).toBe('Mein Text');
  });

  it('meldet Eingabefehler in der gewählten Sprache', () => {
    openPage('/en/kontakt');
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    expect(screen.getByText('Please enter your name.')).toBeTruthy();
  });
});

describe('formatPeriod', () => {
  it.each([
    ['de', '07/2026 - heute'],
    ['en', '07/2026 - present'],
    ['fa', 'ژوئیه ۲۰۲۶ تا امروز'],
  ] as const)('schreibt den Zeitraum auf %s', (language, expected) => {
    expect(formatPeriod({ from: '07/2026', to: TODAY }, language)).toBe(expected);
  });
});
