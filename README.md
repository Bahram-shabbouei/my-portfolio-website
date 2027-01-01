# Mein Portfolio

Meine persönliche Webseite mit Lebenslauf, Projekten und Kontaktformular.

**[Webseite ansehen](https://bahram-shabbouei.github.io/my-portfolio-website/)**

![Startseite am Computer](docs/startseite.jpg)

<img src="docs/handy.jpg" alt="Startseite am Handy" width="240">

## Funktionen

- Projekte, Fähigkeiten, Berufserfahrung und Ausbildung auf einer Seite
- Kurzes und ausführliches Kontaktformular mit Prüfung der Eingaben
- Für Computer, Tablet und Handy angepasst
- Animationen, die sich nach der Systemeinstellung "Bewegung reduzieren" richten
- Keine Cookies und keine Analyse-Tools

## Technik

| Bereich | Werkzeuge |
|---|---|
| Oberfläche | React, TypeScript, React Router, CSS Modules |
| Build und Tests | Vite, Vitest, ESLint |
| Veröffentlichung | GitHub Actions, GitHub Pages |
| Kontaktformular | [eigenes Backend](https://github.com/Bahram-shabbouei/my-portfolio-backend) mit Node.js und Express |

## Lokal starten

Voraussetzungen: Node.js ab Version 22.12 und pnpm 10.

```bash
git clone https://github.com/Bahram-shabbouei/my-portfolio-website.git
cd my-portfolio-website
pnpm install
pnpm run dev
```

Die Seite läuft dann auf `http://localhost:5173`. Zum Testen des Kontaktformulars muss zusätzlich das Backend auf `http://localhost:3001` laufen. Eine andere Adresse lässt sich in `.env` eintragen, siehe `.env.example`.

## Befehle

| Befehl | Zweck |
|---|---|
| `pnpm run dev` | Entwicklungsserver starten |
| `pnpm test` | Tests ausführen |
| `pnpm run lint` | Code prüfen |
| `pnpm run build` | Fertige Webseite im Ordner `dist` erstellen |

## Aufbau

```text
src/
├── components/   Bausteine der Oberfläche
├── data/         Inhalte: Profil, Lebenslauf, Projekte, Fähigkeiten
├── hooks/        Zustand des Kontaktformulars
├── pages/        Startseite, Kontakt, Datenschutz
├── services/     Anfragen an das Backend
├── types/        TypeScript-Typen
└── utils/        Prüfung der Eingaben
```

Texte im Lebenslauf und bei den Projekten werden nur in `src/data` geändert.

## Veröffentlichung

Jeder Push auf `main` startet den Ablauf in `.github/workflows/deploy.yml`: Code prüfen, Tests ausführen, bauen, veröffentlichen. Schlägt ein Schritt fehl, bleibt die bisherige Version online.

In den GitHub-Einstellungen wird dafür die Variable `VITE_API_URL` mit der Adresse des Backends benötigt.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Fotos und persönliche Texte sind davon ausgenommen.
