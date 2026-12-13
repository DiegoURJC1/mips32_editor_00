# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.de)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · **Deutsch** · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Maschinelle Übersetzung. Maßgeblich sind die [englische](README.md) und die [spanische](README.es.md) Fassung.

Editor für den **MIPS32-Mehrzyklus-Datenpfad**, den Moore-Zustandsautomaten seines Steuerwerks und die
Wahrheitstabelle der Steuerung, wie sie Patterson und Hennessy beschreiben.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/de-DE/datapath-dark.webp" />
  <img src="docs/screenshots/de-DE/datapath.webp" alt="Multiedit32 mit dem Referenz-Mehrzyklus-Datenpfad" />
</picture>

## Wofür es gedacht ist

Multiedit32 hilft Studierenden der Rechnerarchitektur, den MIPS32-Mehrzyklusprozessor zu verstehen und zu
erweitern. Die typische Übung ist, einen neuen Befehl hinzuzufügen: Das bedeutet neue Pfade im Datenpfad,
neue Steuersignale, neue Zustände im Steuerwerk und neue Zeilen in seiner Wahrheitstabelle. Auf Papier ist
das mühsam, und schnell hat ein Bus die falsche Breite oder die Tabelle passt nicht mehr zum Diagramm.

Der Editor geht vom Referenzentwurf aus und hält seine drei Ansichten konsistent. Ein Multiplexer mit mehr
Eingängen bekommt ein breiteres Auswahlsignal und damit mehr Spalten in der Wahrheitstabelle. Ein neuer
Zustand bekommt eine neue Zeile. Jeder Eingang prüft die Anzahl der Bits, die er erhält, und wird rot, wenn
etwas nicht passt. Der Editor beschreibt den Entwurf; er simuliert keine Befehle.

Bachelorarbeit (TFG) von Diego Gil Luengo, Technische Informatik, Universidad Rey Juan Carlos, 2024–2025.

- **Online-Version:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Benutzerhandbuch (PDF):** [Deutsch](public/user-guide-de-DE.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf); weitere Sprachen: [Català](public/user-guide-ca-ES.pdf),
  [Ελληνικά](public/user-guide-el-GR.pdf), [Français](public/user-guide-fr-FR.pdf),
  [Italiano](public/user-guide-it-IT.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funktionen

### Datenpfad

Die Referenzkomponenten (PC, Speicher, Register, ALU, Steuerwerk…) sind geschützt. Aus der Palette lassen
sich Multiplexer mit 2 bis 16 Eingängen, Konstanten sowie die Gatter AND, OR, NOT, NAND, NOR, XOR und XNOR
hinzufügen. Wird eine Komponente ausgewählt, öffnet sich der Inspektor, in dem Busbreiten,
Multiplexereingänge, Konstantenwerte oder neue Steuersignale eingestellt werden.

![Inspektor eines Multiplexers mit drei Eingängen](docs/screenshots/de-DE/datapath-inspector.webp)

- Leitungen sind Polylinien: Knickpunkte lassen sich ziehen, an den Mittelpunkten neu anlegen und mit einem
  Rechtsklick entfernen. Halte beim Zeichnen einer Leitung die <kbd>Leertaste</kbd> gedrückt, um
  Knickpunkte direkt zu setzen.
- Jeder Anschluss zeigt seine Breite. Eingänge, die eine falsche Anzahl von Bits oder gar nichts erhalten,
  werden rot dargestellt.
- Orangefarbene Anschlüsse und Leitungen führen Steuersignale.
- Jedes Diagramm lässt sich als PNG-Bild exportieren.

### Zustandsdiagramm

Die 10 Zustände des Referenzsteuerwerks und alle, die du hinzufügst. Jeder Zustand zeigt die Ausgänge, die
sich gegenüber den vorausgehenden Zuständen ändern, und sein Inspektor springt zu seiner Zeile in der
Wahrheitstabelle. Wird ein Zustand gelöscht, verschwindet seine Zeile und die folgenden werden neu nummeriert.

![Zustandsdiagramm des Steuerwerks](docs/screenshots/de-DE/state-diagram.webp)

### Wahrheitstabelle

Eine Zeile pro Zustand und eine Spalte für jedes Bit jedes Steuersignals. Gib 0, 1 oder X ein und bewege
dich mit den Pfeiltasten. Die Werte des Referenzentwurfs sind gesperrt, sodass du nur ergänzt, was du
hinzugefügt hast. Die Tabelle lässt sich als CSV exportieren.

![Wahrheitstabelle des Steuerwerks](docs/screenshots/de-DE/truth-table.webp)

### Überall

- **Rückgängig und Wiederholen** für jede Änderung in jeder Ansicht, über die Schaltflächen der oberen
  Leiste oder mit <kbd>Ctrl</kbd>+<kbd>Z</kbd> und <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Das Ziehen einer Komponente
  zählt als ein einziger Schritt.
- **Projekte** werden automatisch im Browser gespeichert und lassen sich als JSON-Dateien exportieren und
  importieren.
- **Werkzeuge in der Seitenleiste** für beide Diagramme: Rasterstil und Einrasten (<kbd>Alt</kbd> gedrückt
  halten zum freien Platzieren), Busbreiten und Anschlussnamen ein- oder ausblendbar, Zoom, Suche, eine
  Problemliste (offene Eingänge, falsche Breiten, unerreichbare Zustände…), Ausrichten und eine Sperre gegen
  Änderungen. Der Datenpfad kann hervorheben, was er in einem beliebigen Zustand des Steuerwerks tut.
- **Bildexport** des gesamten Diagramms, einschließlich Leitungen, als PNG-Datei.
- Amerikanisches Englisch und europäisches Spanisch sowie Katalanisch, Deutsch, Griechisch, Französisch,
  Italienisch, Polnisch, europäisches Portugiesisch, Russisch und vereinfachtes und traditionelles Chinesisch
  (maschinell übersetzt, im Sprachmenü mit einem Roboter markiert); helles, dunkles oder System-Design; eine
  Minikarte, die jede Komponente in ihrer eigenen Form zeichnet.
- Seitenleisten, die sich ausblenden lassen, um dem Diagramm mehr Platz zu geben, und ein Layout für
  Smartphones, in dem sie sich über der Zeichenfläche öffnen.
- Der Hilfe-Dialog öffnet das Benutzerhandbuch und listet alle Tastatur- und Mauskürzel mit gezeichneten
  Tasten auf.

## Erste Schritte

Erfordert Node.js 22.12 oder neuer.

```sh
npm install
npm run dev
```

Öffne dann <http://localhost:5173/mips32_editor_00/>.

| Skript             | Beschreibung                                                               |
| ------------------ | -------------------------------------------------------------------------- |
| `npm run dev`      | Entwicklungsserver mit Hot Reload.                                         |
| `npm run build`    | Typprüfung und Produktions-Build in `dist/`.                               |
| `npm run preview`  | Stellt den Produktions-Build bereit.                                       |
| `npm run check`    | Typprüfung, Lint, Formatprüfung und Unit-Tests (das, was die CI ausführt). |
| `npm test`         | Unit- und Komponententests (Vitest).                                       |
| `npm run test:e2e` | End-to-End-Tests (Playwright) gegen den Produktions-Build.                 |
| `npm run docs`     | Screenshots und PDF-Handbuch jeder Sprache (siehe [docs](docs/README.md)). |
| `npm run deploy`   | Baut und veröffentlicht `dist/` auf GitHub Pages.                          |

Vor dem ersten Ausführen der End-to-End-Tests oder der Dokumentationsskripte den Browser mit
`npx playwright install chromium` installieren.

## Entwicklung

Die Architektur (Aufbau von `src/`, ein einziger Zustand-Store mit Rückgängig-Verlauf,
Komponentenregister, typisierte Übersetzungen), die Schritte zum Hinzufügen einer Sprache und das Format
der Projektdateien sind in der [englischen README](README.md#architecture) beschrieben. Code und technische
Dokumentation sind auf Englisch.

## Erstellt mit

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), Symbole adaptiert von [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) und [Vite](https://vite.dev).

## Lizenz

Creative Commons Namensnennung – Nicht kommerziell (CC BY-NC), wie in der Anwendung angegeben.
