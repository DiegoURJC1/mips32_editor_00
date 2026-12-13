# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.fr)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · **Français** · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Traduction automatique. Les versions de référence sont l’[anglaise](README.md) et l’[espagnole](README.es.md).

Éditeur du **chemin de données multicycle MIPS32**, de la machine à états de Moore de son unité de contrôle
et de la table de vérité du contrôle, tels que les décrivent Patterson et Hennessy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/fr-FR/datapath-dark.webp" />
  <img src="docs/screenshots/fr-FR/datapath.webp" alt="Multiedit32 avec le chemin de données multicycle de référence" />
</picture>

## À quoi il sert

Multiedit32 aide les étudiants en architecture des ordinateurs à comprendre et à étendre le processeur
MIPS32 multicycle. L’exercice habituel consiste à ajouter une nouvelle instruction, ce qui implique de
nouveaux chemins dans le chemin de données, de nouveaux signaux de contrôle, de nouveaux états dans l’unité
de contrôle et de nouvelles lignes dans sa table de vérité. Sur papier, c’est long, et l’on se retrouve
facilement avec un bus de mauvaise largeur ou une table qui ne correspond plus au schéma.

L’éditeur part de la conception de référence et garde ses trois vues cohérentes. Un multiplexeur doté de
plus d’entrées reçoit un signal de sélection plus large, qui occupe plus de colonnes dans la table de vérité.
Un nouvel état ajoute une ligne. Chaque entrée vérifie le nombre de bits qu’elle reçoit et passe au rouge
lorsque quelque chose ne correspond pas. L’éditeur décrit la conception ; il ne simule pas l’exécution des
instructions.

Projet de fin d’études (TFG) de Diego Gil Luengo, Ingénierie des ordinateurs, Universidad Rey Juan Carlos,
2024–2025.

- **Version en ligne :** <https://diegourjc1.github.io/mips32_editor_00/>
- **Guide d’utilisation (PDF) :** [Français](public/user-guide-fr-FR.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf) ; autres langues : [Català](public/user-guide-ca-ES.pdf),
  [Deutsch](public/user-guide-de-DE.pdf), [Ελληνικά](public/user-guide-el-GR.pdf),
  [Italiano](public/user-guide-it-IT.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Fonctionnalités

### Chemin de données

Les composants de référence (PC, mémoire, registres, ALU, unité de contrôle…) sont protégés. Depuis la
palette, vous pouvez ajouter des multiplexeurs de 2 à 16 entrées, des constantes et les portes AND, OR, NOT,
NAND, NOR, XOR et XNOR. La sélection d’un composant ouvre l’inspecteur, où l’on règle les largeurs de bus,
les entrées des multiplexeurs, la valeur des constantes ou de nouveaux signaux de contrôle.

![Inspecteur d’un multiplexeur à trois entrées](docs/screenshots/fr-FR/datapath-inspector.webp)

- Les fils sont des polylignes : faites glisser leurs coudes, créez-en de nouveaux à partir des points
  médians et supprimez-les d’un clic droit. Maintenez <kbd>Espace</kbd> pendant le tracé d’un fil pour placer
  des coudes au fur et à mesure.
- Chaque port affiche sa largeur. Les entrées qui reçoivent un mauvais nombre de bits, ou rien du tout, sont
  dessinées en rouge.
- Les ports et fils orange transportent des signaux de contrôle.
- Tout schéma peut être exporté en image PNG.

### Diagramme d’états

Les 10 états de l’unité de contrôle de référence, plus ceux que vous ajoutez. Chaque état affiche les sorties
qui changent par rapport aux états qui y mènent, et son inspecteur conduit à sa ligne de la table de vérité.
Supprimer un état supprime sa ligne et renumérote les suivants.

![Diagramme d’états de l’unité de contrôle](docs/screenshots/fr-FR/state-diagram.webp)

### Table de vérité

Une ligne par état et une colonne par bit de chaque signal de contrôle. Saisissez 0, 1 ou X et déplacez-vous
avec les flèches. Les valeurs de la conception de référence sont verrouillées : vous ne complétez que ce que
vous avez ajouté. La table peut être exportée en CSV.

![Table de vérité de l’unité de contrôle](docs/screenshots/fr-FR/truth-table.webp)

### Partout

- **Annuler et rétablir** toute modification, dans n’importe quelle vue, avec les boutons de la barre
  supérieure ou <kbd>Ctrl</kbd>+<kbd>Z</kbd> et <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Déplacer un composant compte
  pour une seule étape.
- **Projets** : enregistrés automatiquement dans le navigateur, ils peuvent être exportés et importés sous
  forme de fichiers JSON.
- **Outils du panneau latéral** pour les deux schémas : style de grille et magnétisme (maintenez
  <kbd>Alt</kbd> pour placer librement), largeurs de bus et noms de ports affichables, zoom, recherche, liste
  des problèmes (entrées non connectées, largeurs incorrectes, états inaccessibles…), alignement et verrou qui
  empêche toute modification. Le chemin de données peut mettre en évidence ce qu’il fait dans n’importe quel
  état de l’unité de contrôle.
- **Export en image** du schéma complet, fils compris, au format PNG.
- Anglais américain et espagnol d’Espagne, ainsi que catalan, allemand, grec, français, italien, polonais,
  portugais européen, russe et chinois simplifié et traditionnel (traduits automatiquement, signalés par un
  robot dans le menu des langues) ; thème clair, sombre ou du système ; une mini-carte qui dessine chaque
  composant avec sa propre forme.
- Des panneaux latéraux qui se masquent pour laisser plus de place au schéma, et une mise en page pour
  téléphones dans laquelle ils s’ouvrent par-dessus le canevas.
- La boîte de dialogue d’aide ouvre le guide d’utilisation et liste tous les raccourcis clavier et souris avec
  des touches dessinées.

## Démarrage

Nécessite Node.js 22.12 ou une version ultérieure.

```sh
npm install
npm run dev
```

Ouvrez ensuite <http://localhost:5173/mips32_editor_00/>.

| Script             | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `npm run dev`      | Serveur de développement avec rechargement à chaud.                   |
| `npm run build`    | Vérification des types et build de production dans `dist/`.           |
| `npm run preview`  | Sert le build de production.                                          |
| `npm run check`    | Types, lint, formatage et tests unitaires (ce qu’exécute la CI).      |
| `npm test`         | Tests unitaires et de composants (Vitest).                            |
| `npm run test:e2e` | Tests de bout en bout (Playwright) sur le build de production.        |
| `npm run docs`     | Captures et guide PDF de chaque langue (voir [docs](docs/README.md)). |
| `npm run deploy`   | Compile et publie `dist/` sur GitHub Pages.                           |

La première fois que vous lancez les tests de bout en bout ou les scripts de documentation, installez le
navigateur avec `npx playwright install chromium`.

## Développement

L’architecture (structure de `src/`, store Zustand unique avec historique d’annulation, registre des
composants, traductions typées), les étapes pour ajouter une langue et le format des fichiers de projet sont
décrits dans le [README en anglais](README.md#architecture). Le code et sa documentation technique sont en
anglais.

## Réalisé avec

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), icônes adaptées de [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) et [Vite](https://vite.dev).

## Licence

Creative Commons Attribution – Pas d’utilisation commerciale (CC BY-NC), comme indiqué dans l’application.
