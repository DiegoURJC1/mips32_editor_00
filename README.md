# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

**English** · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

Editor for the **multicycle MIPS32 datapath**, the Moore state machine of its control unit and the control
truth table, as described by Patterson & Hennessy.

<picture>
	<source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/en-US/datapath-dark.webp" />
	<img src="docs/screenshots/en-US/datapath.webp" alt="Multiedit32 showing the reference multicycle datapath" />
</picture>

## What it is for

Multiedit32 helps computer architecture students understand and extend the multicycle MIPS32 processor.
The usual exercise is to add support for a new instruction: that means new paths in the datapath, new
control signals, new states in the control unit and new rows in its truth table. Doing this on paper is
slow, and it is easy to end up with a bus of the wrong width or a table that no longer matches the
diagram.

The editor starts from the reference design and keeps its three views consistent. A multiplexer with more
inputs gets a wider select signal, which gets more columns in the truth table. A new state gets a new row.
Every input checks the number of bits it receives and turns red when something does not fit. The editor
describes the design; it does not simulate instructions.

Final degree project (TFG) by Diego Gil Luengo, Computer Engineering, Universidad Rey Juan Carlos, 2024–2025.

- **Live version:** <https://diegourjc1.github.io/mips32_editor_00/>
- **User guide (PDF):** [English (US)](public/user-guide-en-US.pdf), [Español (España)](public/user-guide-es-ES.pdf);
  machine translated:
  [Català](public/user-guide-ca-ES.pdf), [Deutsch](public/user-guide-de-DE.pdf),
  [Ελληνικά](public/user-guide-el-GR.pdf), [Français](public/user-guide-fr-FR.pdf),
  [Italiano](public/user-guide-it-IT.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Features

### Datapath

The reference components (PC, memory, registers, ALU, control unit…) are protected. From the palette you can
add multiplexers with 2 to 16 inputs, constants and the AND, OR, NOT, NAND, NOR, XOR and XNOR gates.
Selecting a component opens the inspector, where you set bus widths, multiplexer inputs, constant values or
new control signals.

![Inspector of a three-input multiplexer](docs/screenshots/en-US/datapath-inspector.webp)

- Wires are polylines: drag their bends, create new ones from the midpoints and remove them with a right
  click. Hold <kbd>Space</kbd> while drawing a wire to place bends as you go.
- Each port shows its width. Inputs that receive the wrong number of bits, or nothing, are drawn in red.
- Orange ports and wires carry control signals.
- Export any diagram as a PNG image.

### State diagram

The 10 states of the reference control unit, plus any you add. Each state lists the outputs that change
with respect to the states that lead to it, and its inspector jumps to its row in the truth table. Deleting
a state removes its row and renumbers the following ones.

![State diagram of the control unit](docs/screenshots/en-US/state-diagram.webp)

### Truth table

One row per state and one column per bit of each control signal. Type 0, 1 or X and move with the arrow
keys. Values of the reference design are locked, so you only fill in what you added. Export the table as
CSV.

![Truth table of the control unit](docs/screenshots/en-US/truth-table.webp)

### Everywhere

- **Undo and redo** every change, in any view, with the buttons in the top bar or
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Dragging a component counts as a single step.
- **Projects** are saved automatically in the browser and can be exported and imported as JSON files.
- **Side panel tools** for both diagrams: grid style and snapping (hold <kbd>Alt</kbd> to place freely), bus
  widths and port names on or off, zoom, search, a list of problems (unconnected inputs, wrong widths,
  unreachable states…), alignment, and a lock that keeps the diagram from being changed. The datapath can
  highlight what it does in any state of the control unit.
- **Image export** of the whole diagram, wires included, as a PNG file.
- American English and Spanish from Spain, plus Catalan, German, Greek, French, Italian, Polish, European
  Portuguese, Russian and Simplified and Traditional Chinese (machine translated, marked with a robot in the
  language menu); light, dark or system theme; a
  minimap that draws each component with its own shape.
- Side panels that hide to give the diagram more room, and a layout for phones in which they open over the
  canvas.
- The Help dialog opens the user guide and lists every keyboard and mouse shortcut with drawn keys.

## Getting started

Requires Node.js 22.12 or later.

```sh
npm install
npm run dev
```

Then open <http://localhost:5173/mips32_editor_00/>.

| Script                  | Description                                                                    |
| ----------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`           | Development server with hot reload.                                            |
| `npm run build`         | Type check and production build in `dist/`.                                    |
| `npm run preview`       | Serve the production build.                                                    |
| `npm run check`         | Type check, lint, format check and unit tests (what CI runs).                  |
| `npm test`              | Unit and component tests (Vitest).                                             |
| `npm run test:coverage` | Unit tests with a coverage report in `coverage/`.                              |
| `npm run test:e2e`      | End-to-end tests (Playwright) against the production build.                    |
| `npm run docs`          | Screenshots and PDF user guide of every language (see [docs](docs/README.md)). |
| `npm run docs:guide`    | Only reprint the PDF guides, with the current screenshots.                     |
| `npm run format`        | Format every file with Prettier.                                               |
| `npm run deploy`        | Build and publish `dist/` to GitHub Pages.                                     |

The first time you run the end-to-end tests or the documentation scripts, install the browser with
`npx playwright install chromium`.

## Architecture

```
src/
├── domain/          Pure logic, no React: bus widths, control signals, truth table, state outputs
├── features/
│   ├── datapath/    Component registry, port resolution, node views and inspector
│   ├── state-diagram/
│   └── truth-table/
├── flow/            React Flow canvas shared by both diagrams: wires, ports, fit and image export
├── store/           Zustand stores: project (persisted, with undo history), settings and UI state
├── assets/          Vector graphics as SVG files: icons, schematic symbols, keys and the logo
├── components/      Small UI kit (buttons, fields, drop-down list, dialog, keycaps, icons)
├── i18n/            i18next setup, the language list and one catalog per language (en-US is the source)
├── app/             Application shell: top bar, sidebar, dialogs, toasts
└── styles/          Design tokens and base styles
e2e/                 Playwright tests
docs/                Screenshots, the user guide (one template, one text file per language) and its scripts
```

- **One source of truth.** The whole project (datapath, state diagram, signals and table) lives in a single
  Zustand store. Every change goes through a pure function in `store/project/transforms.ts`
  (`(project, …args) => project`), which is easy to test and keeps the views consistent: resizing a
  multiplexer resizes the signal that drives it, which resizes its truth table columns and its wires.
- **Undo history.** Because changes are pure, the store keeps the previous projects as snapshots
  (`store/project/history.ts`). Drags and typing in a field are merged into one step; selection is not
  recorded. The history lasts for the session and is not saved.
- **Registry and strategy.** Built-in components are described declaratively in
  `features/datapath/model/blocks.ts`; `resolvePorts` computes the ports of any node type, and the bus
  width analysis (`domain/bitWidthAnalysis.ts`) works only with those port descriptions.
- **Controlled React Flow.** Both diagrams render the store's nodes and wires; React Flow reports changes
  that the store applies (protecting the reference components).
- **Typed translations.** `i18n/locales/en-US.ts` is the source catalog; other languages must match its type,
  so a missing or misspelled key is a compile error.
- **Vector graphics in files.** Icons, gate and ALU symbols and key icons are `.svg` files in `src/assets`,
  imported as React components (`import Icon from './icon.svg?react'`, by vite-plugin-svgr). Their parts carry
  classes (`icon__data`, `icon__signal`, `shape`…) that CSS colors with the theme. Generic interface icons
  (`src/assets/icons/ui`) are adapted from Lucide; wires are computed from their points.

### Adding a language

Languages are regional variants named by their BCP 47 tag (`en-US`, `pt-PT`, `zh-Hant`…).

1. Copy `src/i18n/locales/es-ES.ts` to a new file named after the tag (for example `nl-NL.ts`) and
   translate it.
2. Add the language to `LANGUAGES` in `src/i18n/types.ts` (its own name, its `lang` attribute and whether it
   was machine translated) and its catalog to `resources` in `src/i18n/index.ts`. `src/i18n/locales.test.ts`
   then checks that its keys and interpolation variables match the English ones, and that it has exactly the
   plural forms its language uses (Polish and Russian add `_few` and `_many` to `_one` and `_other`).
3. Browser languages are matched to the closest variant by `matchLanguage` (`nl` or `nl-BE` → `nl-NL`);
   extend it if the language has variants with other scripts, as Chinese does.
4. Write its user guide and generate it: see [Adding a language to the guide](docs/README.md#adding-a-language).

### Project files

Exported projects are JSON files with this shape:

```json
{ "format": "mips32-editor-project", "version": 2, "project": { "datapathNodes": [], "…": "…" } }
```

Imported files are validated (structure, bus widths, one table row per state) before replacing the
current project. Files of version 1 still open: the wires and states of the reference design that the user
did not change move to the current layout. The format name predates the Multiedit32 name and is kept so that older files still open.

## Code style

TypeScript in strict mode. Formatting is handled by Prettier (tabs, single quotes, 120 columns) and checked
by ESLint; code and documentation are written in English.

## Built with

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), icons adapted from [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) and [Vite](https://vite.dev).

## License

Creative Commons Attribution-NonCommercial (CC BY-NC), as stated in the application.
