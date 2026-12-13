# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.it)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · **Italiano** · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Traduzione automatica. Le versioni di riferimento sono quella [inglese](README.md) e quella [spagnola](README.es.md).

Editor del **datapath multiciclo MIPS32**, della macchina a stati di Moore della sua unità di controllo e
della tabella di verità del controllo, così come li descrivono Patterson e Hennessy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/it-IT/datapath-dark.webp" />
  <img src="docs/screenshots/it-IT/datapath.webp" alt="Multiedit32 con il datapath multiciclo di riferimento" />
</picture>

## A cosa serve

Multiedit32 aiuta gli studenti di architettura dei calcolatori a comprendere ed estendere il processore
MIPS32 multiciclo. L’esercizio tipico è aggiungere una nuova istruzione: ciò significa nuovi percorsi nel
datapath, nuovi segnali di controllo, nuovi stati nell’unità di controllo e nuove righe nella sua tabella di
verità. Farlo su carta è lento ed è facile ritrovarsi con un bus di larghezza sbagliata o con una tabella che
non corrisponde più allo schema.

L’editor parte dal progetto di riferimento e mantiene coerenti le sue tre viste. Un multiplexer con più
ingressi riceve un segnale di selezione più largo, che occupa più colonne nella tabella di verità. Un nuovo
stato aggiunge una riga. Ogni ingresso controlla il numero di bit che riceve e diventa rosso quando qualcosa
non torna. L’editor descrive il progetto; non simula l’esecuzione delle istruzioni.

Tesi di laurea (TFG) di Diego Gil Luengo, Ingegneria dei Calcolatori, Universidad Rey Juan Carlos,
2024–2025.

- **Versione online:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Guida all’uso (PDF):** [Italiano](public/user-guide-it-IT.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf); altre lingue: [Català](public/user-guide-ca-ES.pdf),
  [Deutsch](public/user-guide-de-DE.pdf), [Ελληνικά](public/user-guide-el-GR.pdf),
  [Français](public/user-guide-fr-FR.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funzionalità

### Datapath

I componenti di riferimento (PC, memoria, registri, ALU, unità di controllo…) sono protetti. Dalla tavolozza
puoi aggiungere multiplexer da 2 a 16 ingressi, costanti e le porte AND, OR, NOT, NAND, NOR, XOR e XNOR.
Selezionando un componente si apre l’ispettore, dove si impostano le larghezze dei bus, gli ingressi dei
multiplexer, il valore delle costanti o nuovi segnali di controllo.

![Ispettore di un multiplexer a tre ingressi](docs/screenshots/it-IT/datapath-inspector.webp)

- I fili sono polilinee: trascina le loro pieghe, creane di nuove dai punti intermedi ed eliminale con il
  tasto destro. Tieni premuto <kbd>Spazio</kbd> mentre tracci un filo per inserire pieghe strada facendo.
- Ogni porta mostra la sua larghezza. Gli ingressi che ricevono un numero di bit errato, o nulla, sono
  disegnati in rosso.
- Le porte e i fili arancioni trasportano segnali di controllo.
- Qualsiasi schema può essere esportato come immagine PNG.

### Diagramma degli stati

I 10 stati dell’unità di controllo di riferimento, più quelli che aggiungi. Ogni stato mostra le uscite che
cambiano rispetto agli stati che vi conducono, e il suo ispettore porta alla sua riga nella tabella di
verità. Eliminando uno stato si elimina la sua riga e si rinumerano i successivi.

![Diagramma degli stati dell’unità di controllo](docs/screenshots/it-IT/state-diagram.webp)

### Tabella di verità

Una riga per stato e una colonna per ogni bit di ogni segnale di controllo. Digita 0, 1 o X e spostati con
le frecce. I valori del progetto di riferimento sono bloccati, quindi completi solo ciò che hai aggiunto. La
tabella può essere esportata in CSV.

![Tabella di verità dell’unità di controllo](docs/screenshots/it-IT/truth-table.webp)

### Ovunque

- **Annulla e ripeti** ogni modifica, in qualsiasi vista, con i pulsanti della barra superiore o con
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> e <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Trascinare un componente conta come un solo
  passo.
- **Progetti**: vengono salvati automaticamente nel browser e possono essere esportati e importati come file
  JSON.
- **Strumenti del pannello laterale** per entrambi gli schemi: stile della griglia e aggancio (tieni premuto
  <kbd>Alt</kbd> per posizionare liberamente), larghezze dei bus e nomi delle porte attivabili, zoom, ricerca,
  un elenco dei problemi (ingressi scollegati, larghezze errate, stati irraggiungibili…), allineamento e un
  blocco che impedisce di modificare lo schema. Il datapath può evidenziare ciò che fa in qualsiasi stato
  dell’unità di controllo.
- **Esportazione come immagine** dell’intero schema, fili compresi, in formato PNG.
- Inglese americano e spagnolo di Spagna, oltre a catalano, tedesco, greco, francese, italiano, polacco,
  portoghese europeo, russo e cinese semplificato e tradizionale (tradotti automaticamente, contrassegnati da
  un robot nel menu della lingua); tema chiaro, scuro o di sistema; una minimappa che disegna ogni componente
  con la propria forma.
- Pannelli laterali che si nascondono per lasciare più spazio allo schema, e un layout per smartphone in cui
  si aprono sopra l’area di disegno.
- La finestra di aiuto apre la guida all’uso ed elenca tutte le scorciatoie da tastiera e mouse con i tasti
  disegnati.

## Per iniziare

Richiede Node.js 22.12 o successivo.

```sh
npm install
npm run dev
```

Poi apri <http://localhost:5173/mips32_editor_00/>.

| Script             | Descrizione                                                          |
| ------------------ | -------------------------------------------------------------------- |
| `npm run dev`      | Server di sviluppo con ricaricamento a caldo.                        |
| `npm run build`    | Controllo dei tipi e build di produzione in `dist/`.                 |
| `npm run preview`  | Serve la build di produzione.                                        |
| `npm run check`    | Tipi, lint, formattazione e test unitari (ciò che esegue la CI).     |
| `npm test`         | Test unitari e dei componenti (Vitest).                              |
| `npm run test:e2e` | Test end-to-end (Playwright) sulla build di produzione.              |
| `npm run docs`     | Screenshot e guida PDF di ogni lingua (vedi [docs](docs/README.md)). |
| `npm run deploy`   | Compila e pubblica `dist/` su GitHub Pages.                          |

La prima volta che esegui i test end-to-end o gli script della documentazione, installa il browser con
`npx playwright install chromium`.

## Sviluppo

L’architettura (struttura di `src/`, store Zustand unico con cronologia di annullamento, registro dei
componenti, traduzioni tipizzate), i passaggi per aggiungere una lingua e il formato dei file di progetto
sono descritti nel [README in inglese](README.md#architecture). Il codice e la sua documentazione tecnica sono
in inglese.

## Realizzato con

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), icone adattate da [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) e [Vite](https://vite.dev).

## Licenza

Creative Commons Attribuzione – Non commerciale (CC BY-NC), come indicato nell’applicazione.
