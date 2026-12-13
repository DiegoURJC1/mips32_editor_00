# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.es)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · **Español** · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

Editor del **camino de datos multiciclo MIPS32**, de la máquina de estados de Moore de su unidad de control
y de la tabla de verdad de control, tal como los describen Patterson y Hennessy.

<picture>
	<source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/es-ES/datapath-dark.webp" />
	<img src="docs/screenshots/es-ES/datapath.webp" alt="Multiedit32 con el camino de datos multiciclo de referencia" />
</picture>

## Para qué sirve

Multiedit32 ayuda a los estudiantes de arquitectura de computadores a entender y ampliar el procesador
MIPS32 multiciclo. El ejercicio habitual es añadir una instrucción nueva, lo que supone nuevos caminos en el
camino de datos, nuevas señales de control, nuevos estados en la unidad de control y nuevas filas en su
tabla de verdad. Hacerlo en papel es lento y es fácil acabar con un bus de anchura equivocada o con una
tabla que ya no coincide con el diagrama.

El editor parte del diseño de referencia y mantiene coherentes sus tres vistas. Un multiplexor con más
entradas tiene una señal de selección más ancha, que ocupa más columnas en la tabla de verdad. Un estado
nuevo añade una fila. Cada entrada comprueba el número de bits que recibe y se pone en rojo cuando algo no
encaja. El editor describe el diseño; no simula la ejecución de instrucciones.

Trabajo de fin de grado de Diego Gil Luengo, Grado en Ingeniería de Computadores, Universidad Rey Juan
Carlos, 2024-2025.

- **Versión en línea:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Guía de uso (PDF):** [Español (España)](public/user-guide-es-ES.pdf), [English (US)](public/user-guide-en-US.pdf);
  traducidas automáticamente:
  [Català](public/user-guide-ca-ES.pdf), [Deutsch](public/user-guide-de-DE.pdf),
  [Ελληνικά](public/user-guide-el-GR.pdf), [Français](public/user-guide-fr-FR.pdf),
  [Italiano](public/user-guide-it-IT.pdf), [Polski](public/user-guide-pl-PL.pdf),
  [Português](public/user-guide-pt-PT.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funciones

### Camino de datos

Los componentes de referencia (PC, memoria, registros, ALU, unidad de control…) están protegidos. Desde la
paleta puedes añadir multiplexores de 2 a 16 entradas, constantes y las puertas AND, OR, NOT, NAND, NOR,
XOR y XNOR. Al seleccionar un componente se abre el inspector, donde se ajustan las anchuras de bus, las
entradas de los multiplexores, el valor de las constantes o nuevas señales de control.

![Inspector de un multiplexor de tres entradas](docs/screenshots/es-ES/datapath-inspector.webp)

- Los cables son polilíneas: arrastra sus codos, crea otros nuevos desde los puntos intermedios y elimínalos
  con el botón derecho. Mantén pulsada la tecla <kbd>Espacio</kbd> mientras dibujas un cable para colocar
  codos sobre la marcha.
- Cada puerto muestra su anchura. Las entradas que reciben un número de bits incorrecto, o ninguno, se
  dibujan en rojo.
- Los puertos y cables naranjas transportan señales de control.
- Cualquier diagrama se puede exportar como imagen PNG.

### Diagrama de estados

Los 10 estados de la unidad de control de referencia, más los que añadas. Cada estado muestra las salidas
que cambian respecto a los estados que llevan a él, y su inspector lleva a su fila de la tabla de verdad.
Al eliminar un estado se elimina su fila y se renumeran los siguientes.

![Diagrama de estados de la unidad de control](docs/screenshots/es-ES/state-diagram.webp)

### Tabla de verdad

Una fila por estado y una columna por cada bit de cada señal de control. Escribe 0, 1 o X y muévete con las
flechas. Los valores del diseño de referencia están bloqueados, así que solo completas lo que has añadido.
La tabla se puede exportar en CSV.

![Tabla de verdad de la unidad de control](docs/screenshots/es-ES/truth-table.webp)

### En todas las vistas

- **Deshacer y rehacer** cualquier cambio, en cualquier vista, con los botones de la barra superior o con
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> y <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Arrastrar un componente cuenta como un solo paso.
- **Proyectos**: se guardan automáticamente en el navegador y se pueden exportar e importar como archivos
  JSON.
- **Herramientas del panel lateral** en los dos diagramas: estilo de cuadrícula y ajuste (mantén
  <kbd>Alt</kbd> para colocar libremente), anchuras de bus y nombres de puertos activables, zoom, búsqueda,
  una lista de problemas (entradas sin conectar, anchuras incorrectas, estados inalcanzables…), alineación y
  un bloqueo que impide modificar el diagrama. El camino de datos puede resaltar lo que hace en cualquier
  estado de la unidad de control.
- **Exportación a imagen** del diagrama completo, cables incluidos, como archivo PNG.
- Inglés de Estados Unidos y español de España, además de catalán, alemán, griego, francés, italiano, polaco,
  portugués europeo, ruso y chino simplificado y tradicional (traducidos automáticamente, marcados con un robot en el menú de idioma); tema claro, oscuro o
  del sistema; un minimapa que dibuja cada componente con su forma.
- Paneles laterales que se ocultan para dejar más sitio al diagrama, y un diseño para móviles en el que se
  abren sobre el lienzo.
- El diálogo de ayuda abre la guía de uso y muestra todos los atajos de teclado y ratón con las teclas
  dibujadas.

## Puesta en marcha

Requiere Node.js 22.12 o posterior.

```sh
npm install
npm run dev
```

Después abre <http://localhost:5173/mips32_editor_00/>.

| Script                  | Descripción                                                                   |
| ----------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo con recarga en caliente.                               |
| `npm run build`         | Comprobación de tipos y compilación de producción en `dist/`.                 |
| `npm run preview`       | Sirve la compilación de producción.                                           |
| `npm run check`         | Tipos, lint, formato y pruebas unitarias (lo que ejecuta la CI).              |
| `npm test`              | Pruebas unitarias y de componentes (Vitest).                                  |
| `npm run test:coverage` | Pruebas unitarias con informe de cobertura en `coverage/`.                    |
| `npm run test:e2e`      | Pruebas de extremo a extremo (Playwright) sobre la compilación de producción. |
| `npm run docs`          | Capturas y guía de uso en PDF de cada idioma (ver [docs](docs/README.md)).    |
| `npm run docs:guide`    | Solo vuelve a imprimir las guías en PDF, con las capturas actuales.           |
| `npm run format`        | Formatea todos los archivos con Prettier.                                     |
| `npm run deploy`        | Compila y publica `dist/` en GitHub Pages.                                    |

La primera vez que ejecutes las pruebas de extremo a extremo o los scripts de documentación, instala el
navegador con `npx playwright install chromium`.

## Arquitectura

```
src/
├── domain/          Lógica pura, sin React: anchuras de bus, señales de control, tabla de verdad, salidas
├── features/
│   ├── datapath/    Registro de componentes, cálculo de puertos, vistas de nodos e inspector
│   ├── state-diagram/
│   └── truth-table/
├── flow/            Lienzo de React Flow común a los dos diagramas: cables, puertos, encuadre y exportación
├── store/           Stores de Zustand: proyecto (persistente, con historial), ajustes y estado de la interfaz
├── assets/          Gráficos vectoriales en archivos SVG: iconos, símbolos, teclas y el logotipo
├── components/      Pequeño kit de interfaz (botones, campos, lista desplegable, diálogo, teclas, iconos)
├── i18n/            Configuración de i18next, lista de idiomas y un catálogo por idioma (en-US es el de origen)
├── app/             Estructura de la aplicación: barra superior, barra lateral, diálogos, avisos
└── styles/          Tokens de diseño y estilos base
e2e/                 Pruebas de Playwright
docs/                Capturas, la guía de uso (una plantilla y un texto por idioma) y sus scripts
```

- **Una única fuente de verdad.** Todo el proyecto (camino de datos, diagrama de estados, señales y tabla)
  vive en un único store de Zustand. Cada cambio pasa por una función pura de `store/project/transforms.ts`
  (`(proyecto, …args) => proyecto`), fácil de probar y que mantiene coherentes las vistas: cambiar las
  entradas de un multiplexor cambia la señal que lo controla, sus columnas de la tabla y sus cables.
- **Historial de deshacer.** Como los cambios son puros, el store guarda los proyectos anteriores como
  instantáneas (`store/project/history.ts`). Los arrastres y lo que se escribe en un campo se agrupan en un
  solo paso; la selección no se registra. El historial dura lo que la sesión y no se guarda.
- **Registro y estrategia.** Los componentes de referencia se describen de forma declarativa en
  `features/datapath/model/blocks.ts`; `resolvePorts` calcula los puertos de cualquier tipo de nodo y el
  análisis de anchuras de bus (`domain/bitWidthAnalysis.ts`) trabaja solo con esas descripciones.
- **React Flow controlado.** Los dos diagramas dibujan los nodos y cables del store; React Flow informa de
  los cambios y el store los aplica (protegiendo los componentes de referencia).
- **Traducciones tipadas.** `i18n/locales/en-US.ts` es el catálogo de origen; los demás idiomas deben cumplir
  su tipo, así que una clave que falte o esté mal escrita es un error de compilación.
- **Gráficos vectoriales en archivos.** Los iconos, los símbolos de puertas y de la ALU y los iconos de
  teclas son archivos `.svg` de `src/assets`, que se importan como componentes de React
  (`import Icon from './icon.svg?react'`, con vite-plugin-svgr). Sus partes llevan clases (`icon__data`,
  `icon__signal`, `shape`…) que el CSS colorea según el tema. Los iconos genéricos de la interfaz
  (`src/assets/icons/ui`) están adaptados de Lucide; los cables se calculan a partir de sus puntos.

### Añadir un idioma

Los idiomas son variantes regionales, nombradas por su etiqueta BCP 47 (`en-US`, `pt-PT`, `zh-Hant`…).

1. Copia `src/i18n/locales/es-ES.ts` en un archivo nuevo con el nombre de la etiqueta (por ejemplo
   `nl-NL.ts`) y tradúcelo.
2. Añade el idioma a `LANGUAGES` en `src/i18n/types.ts` (su nombre en ese idioma, su atributo `lang` y si se
   tradujo automáticamente) y su catálogo a `resources` en `src/i18n/index.ts`. Después,
   `src/i18n/locales.test.ts` comprueba que sus claves y variables coinciden con las del inglés y que tiene exactamente las
   formas de plural de su idioma (el polaco y el ruso añaden `_few` y `_many` a `_one` y `_other`).
3. `matchLanguage` asigna a cada idioma del navegador la variante más cercana (`nl` o `nl-BE` → `nl-NL`);
   amplíala si el idioma tiene variantes con otra escritura, como el chino.
4. Escribe su guía de uso y genérala: consulta [Adding a language](docs/README.md#adding-a-language).

### Archivos de proyecto

Los proyectos exportados son archivos JSON con esta forma:

```json
{ "format": "mips32-editor-project", "version": 2, "project": { "datapathNodes": [], "…": "…" } }
```

Los archivos importados se validan (estructura, anchuras de bus, una fila de la tabla por estado) antes de
sustituir al proyecto actual. El nombre del formato es anterior al nombre Multiedit32 y se mantiene para que
los archivos antiguos sigan abriéndose. Los archivos de la versión 1 también se abren: los cables y estados
del diseño de referencia que el usuario no cambió pasan a la disposición actual.

## Estilo de código

TypeScript en modo estricto. El formato lo aplica Prettier (tabulaciones, comillas simples, 120 columnas) y
lo comprueba ESLint; el código y la documentación técnica del código están en inglés.

## Hecho con

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), iconos adaptados de [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) y [Vite](https://vite.dev).

## Licencia

Creative Commons Reconocimiento-NoComercial (CC BY-NC), como indica la aplicación.
