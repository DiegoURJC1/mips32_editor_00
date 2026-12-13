# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.pt)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · **Português** · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> Tradução automática. As versões de referência são a [inglesa](README.md) e a [espanhola](README.es.md).

Editor do **caminho de dados multiciclo MIPS32**, da máquina de estados de Moore da sua unidade de controlo
e da tabela de verdade do controlo, tal como os descrevem Patterson e Hennessy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/pt-PT/datapath-dark.webp" />
  <img src="docs/screenshots/pt-PT/datapath.webp" alt="Multiedit32 com o caminho de dados multiciclo de referência" />
</picture>

## Para que serve

O Multiedit32 ajuda os estudantes de arquitetura de computadores a compreender e a expandir o processador
MIPS32 multiciclo. O exercício habitual é acrescentar uma nova instrução, o que implica novos percursos no
caminho de dados, novos sinais de controlo, novos estados na unidade de controlo e novas linhas na sua tabela
de verdade. Fazê-lo em papel é lento e é fácil acabar com um barramento de largura errada ou com uma tabela
que já não corresponde ao diagrama.

O editor parte do projeto de referência e mantém coerentes as suas três vistas. Um multiplexador com mais
entradas recebe um sinal de seleção mais largo, que ocupa mais colunas na tabela de verdade. Um novo estado
acrescenta uma linha. Cada entrada verifica o número de bits que recebe e fica vermelha quando algo não
encaixa. O editor descreve o projeto; não simula a execução de instruções.

Trabalho de fim de curso (TFG) de Diego Gil Luengo, Engenharia de Computadores, Universidad Rey Juan Carlos,
2024–2025.

- **Versão online:** <https://diegourjc1.github.io/mips32_editor_00/>
- **Guia de utilização (PDF):** [Português](public/user-guide-pt-PT.pdf), [English (US)](public/user-guide-en-US.pdf),
  [Español (España)](public/user-guide-es-ES.pdf); outras línguas: [Català](public/user-guide-ca-ES.pdf),
  [Deutsch](public/user-guide-de-DE.pdf), [Ελληνικά](public/user-guide-el-GR.pdf),
  [Français](public/user-guide-fr-FR.pdf), [Italiano](public/user-guide-it-IT.pdf),
  [Polski](public/user-guide-pl-PL.pdf), [Русский](public/user-guide-ru-RU.pdf),
  [简体中文](public/user-guide-zh-Hans.pdf), [繁體中文](public/user-guide-zh-Hant.pdf)

## Funcionalidades

### Caminho de dados

Os componentes de referência (PC, memória, registos, ALU, unidade de controlo…) estão protegidos. A partir da
paleta pode acrescentar multiplexadores de 2 a 16 entradas, constantes e as portas AND, OR, NOT, NAND, NOR,
XOR e XNOR. Ao selecionar um componente abre-se o inspetor, onde se definem as larguras dos barramentos, as
entradas dos multiplexadores, o valor das constantes ou novos sinais de controlo.

![Inspetor de um multiplexador de três entradas](docs/screenshots/pt-PT/datapath-inspector.webp)

- Os fios são linhas poligonais: arraste os seus vértices, crie novos a partir dos pontos intermédios e
  remova-os com o botão direito. Mantenha <kbd>Espaço</kbd> premido enquanto desenha um fio para colocar
  vértices pelo caminho.
- Cada porta mostra a sua largura. As entradas que recebem um número de bits errado, ou nenhum, são
  desenhadas a vermelho.
- As portas e fios cor de laranja transportam sinais de controlo.
- Qualquer diagrama pode ser exportado como imagem PNG.

### Diagrama de estados

Os 10 estados da unidade de controlo de referência, mais os que acrescentar. Cada estado mostra as saídas que
mudam em relação aos estados que conduzem a ele, e o seu inspetor leva à sua linha na tabela de verdade. Ao
eliminar um estado, elimina-se a sua linha e os seguintes são renumerados.

![Diagrama de estados da unidade de controlo](docs/screenshots/pt-PT/state-diagram.webp)

### Tabela de verdade

Uma linha por estado e uma coluna por cada bit de cada sinal de controlo. Escreva 0, 1 ou X e desloque-se
com as setas. Os valores do projeto de referência estão bloqueados, pelo que só preenche o que acrescentou. A
tabela pode ser exportada em CSV.

![Tabela de verdade da unidade de controlo](docs/screenshots/pt-PT/truth-table.webp)

### Em todas as vistas

- **Anular e refazer** qualquer alteração, em qualquer vista, com os botões da barra superior ou com
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> e <kbd>Ctrl</kbd>+<kbd>Y</kbd>. Arrastar um componente conta como um único
  passo.
- **Projetos**: são guardados automaticamente no navegador e podem ser exportados e importados como ficheiros
  JSON.
- **Ferramentas do painel lateral** nos dois diagramas: estilo da grelha e alinhamento automático (mantenha
  <kbd>Alt</kbd> premido para posicionar livremente), larguras de barramento e nomes de portas ativáveis,
  zoom, pesquisa, uma lista de problemas (entradas sem ligação, larguras erradas, estados inalcançáveis…),
  alinhamento e um bloqueio que impede alterações ao diagrama. O caminho de dados pode realçar o que faz em
  qualquer estado da unidade de controlo.
- **Exportação para imagem** do diagrama completo, fios incluídos, como ficheiro PNG.
- Inglês dos Estados Unidos e espanhol de Espanha, além de catalão, alemão, grego, francês, italiano,
  polaco, português europeu, russo e chinês simplificado e tradicional (traduzidos automaticamente,
  assinalados com um robô no menu de idioma); tema claro, escuro ou do sistema; um minimapa que desenha cada
  componente com a sua forma.
- Painéis laterais que se ocultam para dar mais espaço ao diagrama, e um esquema para telemóveis em que se
  abrem sobre a tela.
- A caixa de diálogo de ajuda abre o guia de utilização e mostra todos os atalhos de teclado e rato com as
  teclas desenhadas.

## Como começar

Requer Node.js 22.12 ou posterior.

```sh
npm install
npm run dev
```

Depois abra <http://localhost:5173/mips32_editor_00/>.

| Script             | Descrição                                                           |
| ------------------ | ------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desenvolvimento com recarregamento a quente.            |
| `npm run build`    | Verificação de tipos e compilação de produção em `dist/`.           |
| `npm run preview`  | Serve a compilação de produção.                                     |
| `npm run check`    | Tipos, lint, formatação e testes unitários (o que a CI executa).    |
| `npm test`         | Testes unitários e de componentes (Vitest).                         |
| `npm run test:e2e` | Testes ponta a ponta (Playwright) sobre a compilação de produção.   |
| `npm run docs`     | Capturas e guia em PDF de cada língua (ver [docs](docs/README.md)). |
| `npm run deploy`   | Compila e publica `dist/` no GitHub Pages.                          |

Na primeira vez que executar os testes ponta a ponta ou os scripts de documentação, instale o navegador com
`npx playwright install chromium`.

## Desenvolvimento

A arquitetura (estrutura de `src/`, store único do Zustand com histórico de anulação, registo de
componentes, traduções tipadas), os passos para acrescentar uma língua e o formato dos ficheiros de projeto
estão descritos no [README em inglês](README.md#architecture). O código e a sua documentação técnica estão em
inglês.

## Feito com

[React](https://react.dev), [React Flow](https://reactflow.dev), [Zustand](https://zustand.docs.pmnd.rs),
[i18next](https://www.i18next.com), ícones adaptados do [Lucide](https://lucide.dev),
[Noto Sans](https://fonts.google.com/noto) e [Vite](https://vite.dev).

## Licença

Creative Commons Atribuição-NãoComercial (CC BY-NC), conforme indicado na aplicação.
