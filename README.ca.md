# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.ca)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · **Català** · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Traducció automàtica. Les versions de referència són l’[anglesa](README.md) i l’[espanyola](README.es.md).

Editor del **camí de dades multicicle MIPS32**, de la màquina d’estats de Moore de la seva unitat de control
i de la taula de veritat de control, tal com els descriuen Patterson i Hennessy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/ca-ES/datapath-dark.webp" />
  <img src="docs/screenshots/ca-ES/datapath.webp" alt="Multiedit32 amb el camí de dades multicicle de referència" />
</picture>

## Per a què serveix

Multiedit32 ajuda els estudiants d’arquitectura de computadors a entendre i ampliar el processador MIPS32
multicicle. L’exercici habitual és afegir-hi una instrucció nova, cosa que implica nous camins al camí de
dades, noves senyals de control, nous estats a la unitat de control i noves files a la seva taula de veritat.
Fer-ho en paper és lent i és fàcil acabar amb un bus d’amplada equivocada o amb una taula que ja no coincideix
amb el diagrama.

L’editor parteix del disseny de referència i manté coherents les seves tres vistes. Un multiplexor amb més
entrades té una senyal de selecció més ampla, que ocupa més columnes a la taula de veritat. Un estat nou
afegeix una fila. Cada entrada comprova el nombre de bits que rep i es posa en vermell quan alguna cosa no
encaixa. L’editor descriu el disseny; no simula l’execució d’instruccions.

Treball de fi de grau de Diego Gil Luengo, Grau en Enginyeria de Computadors, Universitat Rey Juan Carlos,
2024-2025.

- **Versió en línia:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Guia d’ús (PDF):** [Català](public/user-guide-ca-ES.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf); i la resta d’idiomes: [Deutsch](public/user-guide-de-DE.pdf),
  [Ελληνικά](public/user-guide-el-GR.pdf), [Français](public/user-guide-fr-FR.pdf),
  [Italiano](public/user-guide-it-IT.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funcions

### Camí de dades

Els components de referència (PC, memòria, registres, ALU, unitat de control…) estan protegits. Des de la
paleta pots afegir multiplexors de 2 a 16 entrades, constants i les portes AND, OR, NOT, NAND, NOR, XOR i
XNOR. En seleccionar un component s’obre l’inspector, on s’ajusten les amplades de bus, les entrades dels
multiplexors, el valor de les constants o noves senyals de control.

![Inspector d’un multiplexor de tres entrades](docs/screenshots/ca-ES/datapath-inspector.webp)

- Els cables són polilínies: arrossega’n els colzes, crea’n de nous des dels punts intermedis i elimina’ls
  amb el botó dret. Mantén premuda la tecla <kbd>Espai</kbd> mentre dibuixes un cable per col·locar colzes
  sobre la marxa.
- Cada port mostra la seva amplada. Les entrades que reben un nombre de bits incorrecte, o cap, es dibuixen
  en vermell.
- Els ports i cables taronges transporten senyals de control.
- Qualsevol diagrama es pot exportar com a imatge PNG.

### Diagrama d’estats

Els 10 estats de la unitat de control de referència, més els que hi afegeixis. Cada estat mostra les
sortides que canvien respecte dels estats que hi porten, i el seu inspector porta a la seva fila de la taula
de veritat. En eliminar un estat s’elimina la seva fila i es renumeren els següents.

![Diagrama d’estats de la unitat de control](docs/screenshots/ca-ES/state-diagram.webp)

### Taula de veritat

Una fila per estat i una columna per cada bit de cada senyal de control. Escriu 0, 1 o X i mou-te amb les
fletxes. Els valors del disseny de referència estan bloquejats, de manera que només completes el que has
afegit. La taula es pot exportar en CSV.

![Taula de veritat de la unitat de control](docs/screenshots/ca-ES/truth-table.webp)

### A totes les vistes

- **Desfer i refer** qualsevol canvi, a qualsevol vista, amb els botons de la barra superior o amb
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> i <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Arrossegar un component compta com un sol pas.
- **Projectes**: es desen automàticament al navegador i es poden exportar i importar com a fitxers JSON.
- **Eines del panell lateral** als dos diagrames: estil de quadrícula i ajust (mantén <kbd>Alt</kbd> per
  col·locar lliurement), amplades de bus i noms de ports activables, zoom, cerca, una llista de problemes
  (entrades sense connectar, amplades incorrectes, estats inabastables…), alineació i un bloqueig que impedeix
  modificar el diagrama. El camí de dades pot ressaltar el que fa en qualsevol estat de la unitat de control.
- **Exportació a imatge** del diagrama complet, cables inclosos, com a fitxer PNG.
- Anglès dels Estats Units i espanyol d’Espanya, a més de català, alemany, grec, francès, italià, polonès,
  portuguès europeu, rus i xinès simplificat i tradicional (traduïts automàticament, marcats amb un robot al
  menú d’idioma); tema clar, fosc o del sistema; un minimapa que dibuixa cada component amb la seva forma.
- Panells laterals que s’amaguen per deixar més espai al diagrama, i un disseny per a mòbils en què s’obren
  sobre el llenç.
- El diàleg d’ajuda obre la guia d’ús i mostra totes les dreceres de teclat i ratolí amb les tecles
  dibuixades.

## Posada en marxa

Cal Node.js 22.12 o posterior.

```sh
npm install
npm run dev
```

Després obre <http://localhost:5173/mips32_editor_00/>.

| Script             | Descripció                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desenvolupament amb recàrrega en calent.                       |
| `npm run build`    | Comprovació de tipus i compilació de producció a `dist/`.                  |
| `npm run preview`  | Serveix la compilació de producció.                                        |
| `npm run check`    | Tipus, lint, format i proves unitàries (el que executa la CI).             |
| `npm test`         | Proves unitàries i de components (Vitest).                                 |
| `npm run test:e2e` | Proves d’extrem a extrem (Playwright) sobre la compilació de producció.    |
| `npm run docs`     | Captures i guia d’ús en PDF de cada idioma (vegeu [docs](docs/README.md)). |
| `npm run deploy`   | Compila i publica `dist/` a GitHub Pages.                                  |

La primera vegada que executis les proves d’extrem a extrem o els scripts de documentació, instal·la el
navegador amb `npx playwright install chromium`.

## Desenvolupament

L’arquitectura (estructura de `src/`, store únic de Zustand amb historial de desfer, registre de components,
traduccions tipades), els passos per afegir un idioma i el format dels fitxers de projecte s’expliquen al
[README en anglès](README.md#architecture). El codi i la seva documentació tècnica estan en anglès.

## Fet amb

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), icones adaptades de [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) i [Vite](https://vite.dev).

## Llicència

Creative Commons Reconeixement-NoComercial (CC BY-NC), tal com indica l’aplicació.
