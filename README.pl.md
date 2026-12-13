# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.pl)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **Polski** · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Tłumaczenie maszynowe. Wersjami wzorcowymi są wersja [angielska](README.md) i [hiszpańska](README.es.md).

Edytor **wielocyklowej ścieżki danych MIPS32**, automatu stanów Moore’a jej jednostki sterującej oraz
tablicy prawdy sterowania, w postaci opisanej przez Pattersona i Hennessy’ego.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/pl-PL/datapath-dark.webp" />
  <img src="docs/screenshots/pl-PL/datapath.webp" alt="Multiedit32 z referencyjną wielocyklową ścieżką danych" />
</picture>

## Do czego służy

Multiedit32 pomaga studentom architektury komputerów zrozumieć i rozbudować wielocyklowy procesor MIPS32.
Typowe ćwiczenie polega na dodaniu nowej instrukcji: oznacza to nowe połączenia w ścieżce danych, nowe
sygnały sterujące, nowe stany w jednostce sterującej i nowe wiersze w jej tablicy prawdy. Na papierze trwa
to długo i łatwo skończyć z magistralą o złej szerokości albo z tablicą, która nie zgadza się już
z diagramem.

Edytor zaczyna od projektu referencyjnego i utrzymuje spójność jego trzech widoków. Multiplekser z większą
liczbą wejść dostaje szerszy sygnał wyboru, który zajmuje więcej kolumn w tablicy prawdy. Nowy stan dodaje
nowy wiersz. Każde wejście sprawdza liczbę otrzymywanych bitów i zmienia kolor na czerwony, gdy coś się nie
zgadza. Edytor opisuje projekt; nie symuluje wykonywania instrukcji.

Praca dyplomowa (TFG) Diego Gila Luengo, Inżynieria Komputerowa, Universidad Rey Juan Carlos, 2024–2025.

- **Wersja online:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Instrukcja obsługi (PDF):** [Polski](public/user-guide-pl-PL.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf); pozostałe języki: [Català](public/user-guide-ca-ES.pdf),
  [Deutsch](public/user-guide-de-DE.pdf), [Ελληνικά](public/user-guide-el-GR.pdf),
  [Français](public/user-guide-fr-FR.pdf), [Italiano](public/user-guide-it-IT.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funkcje

### Ścieżka danych

Komponenty referencyjne (PC, pamięć, rejestry, ALU, jednostka sterująca…) są chronione. Z palety można dodać
multipleksery o 2–16 wejściach, stałe oraz bramki AND, OR, NOT, NAND, NOR, XOR i XNOR. Zaznaczenie komponentu
otwiera inspektor, w którym ustawia się szerokości magistral, wejścia multiplekserów, wartości stałych lub
nowe sygnały sterujące.

![Inspektor multipleksera o trzech wejściach](docs/screenshots/pl-PL/datapath-inspector.webp)

- Przewody są łamanymi: przeciągaj ich załamania, twórz nowe z punktów środkowych i usuwaj je prawym
  przyciskiem myszy. Przytrzymaj <kbd>Spacja</kbd> podczas rysowania przewodu, aby od razu wstawiać
  załamania.
- Każdy port pokazuje swoją szerokość. Wejścia, które otrzymują złą liczbę bitów lub nic, są rysowane na
  czerwono.
- Pomarańczowe porty i przewody przenoszą sygnały sterujące.
- Każdy diagram można wyeksportować jako obraz PNG.

### Diagram stanów

10 stanów referencyjnej jednostki sterującej oraz wszystkie, które dodasz. Każdy stan pokazuje wyjścia,
które zmieniają się względem stanów do niego prowadzących, a jego inspektor przenosi do jego wiersza
w tablicy prawdy. Usunięcie stanu usuwa jego wiersz i zmienia numerację kolejnych.

![Diagram stanów jednostki sterującej](docs/screenshots/pl-PL/state-diagram.webp)

### Tablica prawdy

Jeden wiersz na stan i jedna kolumna na każdy bit każdego sygnału sterującego. Wpisuj 0, 1 lub X i poruszaj
się strzałkami. Wartości projektu referencyjnego są zablokowane, więc uzupełniasz tylko to, co dodałeś.
Tablicę można wyeksportować do CSV.

![Tablica prawdy jednostki sterującej](docs/screenshots/pl-PL/truth-table.webp)

### Wszędzie

- **Cofanie i ponawianie** każdej zmiany, w każdym widoku, przyciskami na górnym pasku lub skrótami
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> i <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Przeciągnięcie komponentu liczy się jako jeden
  krok.
- **Projekty** zapisują się automatycznie w przeglądarce i można je eksportować oraz importować jako pliki
  JSON.
- **Narzędzia panelu bocznego** dla obu diagramów: styl siatki i przyciąganie (przytrzymaj <kbd>Alt</kbd>, aby
  umieszczać swobodnie), włączane szerokości magistral i nazwy portów, powiększenie, wyszukiwanie, lista
  problemów (niepodłączone wejścia, złe szerokości, nieosiągalne stany…), wyrównywanie oraz blokada
  uniemożliwiająca zmiany. Ścieżka danych może wyróżnić to, co robi w dowolnym stanie jednostki sterującej.
- **Eksport obrazu** całego diagramu, łącznie z przewodami, jako pliku PNG.
- Angielski amerykański i hiszpański europejski, a także kataloński, niemiecki, grecki, francuski, włoski,
  polski, portugalski europejski, rosyjski oraz chiński uproszczony i tradycyjny (przetłumaczone maszynowo,
  oznaczone robotem w menu języka); motyw jasny, ciemny lub systemowy; minimapa, która rysuje każdy komponent
  w jego własnym kształcie.
- Panele boczne, które można ukryć, aby zostawić diagramowi więcej miejsca, oraz układ dla telefonów,
  w którym otwierają się nad obszarem roboczym.
- Okno pomocy otwiera instrukcję obsługi i wyświetla wszystkie skróty klawiaturowe i myszy z narysowanymi
  klawiszami.

## Pierwsze kroki

Wymaga Node.js 22.12 lub nowszego.

```sh
npm install
npm run dev
```

Następnie otwórz <http://localhost:5173/mips32_editor_00/>.

| Skrypt             | Opis                                                                          |
| ------------------ | ----------------------------------------------------------------------------- |
| `npm run dev`      | Serwer deweloperski z przeładowaniem na gorąco.                               |
| `npm run build`    | Sprawdzanie typów i build produkcyjny w `dist/`.                              |
| `npm run preview`  | Serwuje build produkcyjny.                                                    |
| `npm run check`    | Typy, lint, formatowanie i testy jednostkowe (to, co uruchamia CI).           |
| `npm test`         | Testy jednostkowe i komponentów (Vitest).                                     |
| `npm run test:e2e` | Testy end-to-end (Playwright) na buildzie produkcyjnym.                       |
| `npm run docs`     | Zrzuty ekranu i instrukcja PDF w każdym języku (zob. [docs](docs/README.md)). |
| `npm run deploy`   | Buduje i publikuje `dist/` w GitHub Pages.                                    |

Przed pierwszym uruchomieniem testów end-to-end lub skryptów dokumentacji zainstaluj przeglądarkę poleceniem
`npx playwright install chromium`.

## Rozwój

Architektura (struktura `src/`, jeden magazyn Zustand z historią cofania, rejestr komponentów, typowane
tłumaczenia), kroki dodawania języka oraz format plików projektu są opisane w
[README po angielsku](README.md#architecture). Kod i jego dokumentacja techniczna są po angielsku.

## Zbudowano z użyciem

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), ikony zaadaptowane z [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) i [Vite](https://vite.dev).

## Licencja

Creative Commons Uznanie autorstwa – Użycie niekomercyjne (CC BY-NC), zgodnie z informacją w aplikacji.
