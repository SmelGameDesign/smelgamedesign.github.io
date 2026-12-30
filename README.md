# Smels Portfolio (Astro)

## Starten (auf deinem PC)
1. Node.js (LTS) installieren: https://nodejs.org
2. In diesem Ordner ein Terminal öffnen und einmal `npm install` eingeben.
3. `npm run dev` eingeben und im Browser http://localhost:4321 öffnen.

## Wo was steht
- `src/layouts/Base.astro`: Kopf, Menü, Fußzeile (für alle Seiten)
- `src/layouts/Project.astro`: Vorlage für jede Projektseite (Titel, Faktenbox)
- `src/styles/global.css`: Farben und Aussehen
- `src/pages/index.astro`: Startseite (`/`)
- `src/pages/about.astro`: About-Seite (`/about/`)
- `src/pages/devlog.astro`: Devlog (`/devlog/`), ein Eintrag pro Woche als Datei in `src/devlog/` (Vorlage `_vorlage.md`)
- `src/pages/contact.astro`: Kontakt-Seite (`/contact/`)
- `src/pages/projects/*.md`: eine Datei pro Projekt (`/projects/<dateiname>/`). Neues Projekt = Datei kopieren und Text ändern.
- `public/images/`: Screenshots hier ablegen (Name wie bei `image:` im Projekt)

## Felder im Kopf einer Projektdatei
`title`, `summary` (ein Satz), `role`, `tools`, `timeframe`, `team` (Teamgröße), `link` (Web-Version, optional), `image`, `tags`, `order` (Reihenfolge auf der Startseite)

## Veröffentlichen (GitHub Pages)
1. Einmalig: Name und Wohnort in `src/data/imprint.mjs` eintragen.
2. Änderungen committen und `git push`. GitHub baut die Seite selbst (`.github/workflows/deploy.yml`) und stellt sie auf https://smelgamedesign.github.io online.
3. `npm run deploy-build` prüft vorher lokal, ob noch Entwürfe, Platzhalter oder Lücken im Impressum drin sind.

Neue Spielversion: im Spielordner `wd.ps1 web` ausführen und den Inhalt von `wuerfelduell_export/web/` nach `public/play/the-glooming-clouds/` kopieren.

## Offline vorführen
`npm run ordner` baut `Documents/Smel Portfolio` neu (Doppelklick auf "Portfolio starten", ohne Internet, ohne Impressum/Datenschutz).
