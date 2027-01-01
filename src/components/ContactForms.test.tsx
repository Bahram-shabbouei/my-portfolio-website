import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FullContactForm from './FullContactForm';
import ShortContactForm from './ShortContactForm';

const MESSAGE = 'Hallo, dies ist ein Test.';
const fetchMock = vi.fn();

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const getSentRequests = () => fetchMock.mock.calls.filter(([url]) => String(url).endsWith('/api/contact'));

function submitFullForm() {
  render(<MemoryRouter><FullContactForm /></MemoryRouter>);
  fill('Name', 'Maria');
  fill('E-Mail', 'maria@example.com');
  fill('Nachricht', MESSAGE);
  fireEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));
}

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock.mockResolvedValue({ ok: true }));
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  fetchMock.mockReset();
  vi.restoreAllMocks();
});

describe('Kontaktformulare', () => {
  it('sendet die Nachricht und leert danach das Formular', async () => {
    submitFullForm();

    expect((await screen.findByRole('status')).textContent).toContain('erfolgreich gesendet');
    expect(JSON.parse(getSentRequests()[0][1].body)).toMatchObject({ name: 'Maria', message: MESSAGE });
    expect(screen.getByLabelText<HTMLTextAreaElement>('Nachricht').value).toBe('');
  });

  it.each([
    ['zu viele Anfragen kamen', '15 Minuten', () => fetchMock.mockResolvedValue({ ok: false, status: 429 })],
    ['die Eingaben ungültig sind', 'Eingaben', () => fetchMock.mockResolvedValue({ ok: false, status: 400 })],
    ['der E-Mail-Versand scheitert', 'später erneut', () => fetchMock.mockResolvedValue({ ok: false, status: 502 })],
    ['die Verbindung fehlt', 'Internetverbindung', () => fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))],
    ['der Server nicht antwortet', 'antwortet gerade nicht', () => fetchMock.mockRejectedValue(new DOMException('', 'TimeoutError'))],
  ])('zeigt einen passenden Hinweis und behält den Text, wenn %s', async (_case, expectedText, makeServerFail) => {
    makeServerFail();
    submitFullForm();

    expect((await screen.findByRole('alert')).textContent).toContain(expectedText);
    expect(screen.getByLabelText<HTMLTextAreaElement>('Nachricht').value).toBe(MESSAGE);
  });

  it('sendet nichts, wenn Pflichtfelder fehlen', () => {
    render(<MemoryRouter><FullContactForm /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    expect(screen.getByText('Name ist ein Pflichtfeld.')).toBeTruthy();
    expect(getSentRequests()).toHaveLength(0);
  });

  it('schickt beim kurzen Formular eine Standardnachricht mit', async () => {
    render(<MemoryRouter><ShortContactForm /></MemoryRouter>);
    fill('Name', 'Max');
    fill('E-Mail', 'max@example.com');
    fireEvent.click(screen.getByRole('button', { name: 'Anfrage senden' }));

    await screen.findByRole('status');
    expect(JSON.parse(getSentRequests()[0][1].body).message).toBe('Kurze Anfrage via Portfolio-Seite.');
  });
});
