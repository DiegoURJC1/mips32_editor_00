# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · **简体中文** · [繁體中文](README.zh-Hant.md)

> [!NOTE]
> 机器翻译。以[英文版](README.md)和[西班牙文版](README.es.md)为准。

**MIPS32 多周期数据通路**、其控制单元的 Moore 状态机以及控制真值表的编辑器，内容依据 Patterson 与 Hennessy 的描述。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/zh-Hans/datapath-dark.webp" />
  <img src="docs/screenshots/zh-Hans/datapath.webp" alt="显示参考多周期数据通路的 Multiedit32" />
</picture>

## 用途

Multiedit32 帮助学习计算机体系结构的学生理解并扩展 MIPS32 多周期处理器。常见的练习是添加一条新指令：这意味着要在数据通路中增加新的路径、新的控制信号，在控制单元中增加新的状态，并在其真值表中增加新的行。在纸上完成这些工作既费时，又容易出现总线位宽错误，或者真值表与图不再一致。

编辑器以参考设计为起点，并保持三个视图的一致性。输入更多的多路选择器会得到更宽的选择信号，从而在真值表中占用更多列。新增一个状态就会新增一行。每个输入都会检查收到的位数，一旦不匹配就会变成红色。编辑器用于描述设计，并不模拟指令的执行。

Diego Gil Luengo 的本科毕业设计（TFG），胡安·卡洛斯国王大学（Universidad Rey Juan Carlos）计算机工程专业，2024–2025。

- **在线版本：** <https://diegourjc1.github.io/mips32_editor_00/>
- **使用指南（PDF）：** [简体中文](public/user-guide-zh-Hans.pdf)、[English (US)](public/user-guide-en-US.pdf)、[Español (España)](public/user-guide-es-ES.pdf)；其他语言：[Català](public/user-guide-ca-ES.pdf)、[Deutsch](public/user-guide-de-DE.pdf)、[Ελληνικά](public/user-guide-el-GR.pdf)、[Français](public/user-guide-fr-FR.pdf)、[Italiano](public/user-guide-it-IT.pdf)、[Polski](public/user-guide-pl-PL.pdf)、[Português](public/user-guide-pt-PT.pdf)、[Русский](public/user-guide-ru-RU.pdf)、[繁體中文](public/user-guide-zh-Hant.pdf)

## 功能

### 数据通路

参考组件（PC、存储器、寄存器、ALU、控制单元……）受到保护。你可以从组件面板添加 2 到 16 路输入的多路选择器、常量以及 AND、OR、NOT、NAND、NOR、XOR 和 XNOR 门。选中一个组件会打开检查器，可在其中设置总线位宽、多路选择器的输入、常量的值或新的控制信号。

![三输入多路选择器的检查器](docs/screenshots/zh-Hans/datapath-inspector.webp)

- 连线是折线：拖动其拐点，从中点创建新拐点，右键单击即可删除。绘制连线时按住 <kbd>空格</kbd> 可以边画边放置拐点。
- 每个端口都会显示其位宽。收到错误位数或没有收到任何信号的输入会以红色显示。
- 橙色的端口和连线传输控制信号。
- 任何图都可以导出为 PNG 图片。

### 状态图

参考控制单元的 10 个状态，以及你添加的状态。每个状态都会列出相对于其前驱状态发生变化的输出，其检查器可跳转到真值表中的对应行。删除一个状态会删除其所在行，并对后续状态重新编号。

![控制单元的状态图](docs/screenshots/zh-Hans/state-diagram.webp)

### 真值表

每个状态一行，每个控制信号的每一位一列。输入 0、1 或 X，并用方向键移动。参考设计的值已锁定，因此你只需填写自己添加的部分。真值表可以导出为 CSV。

![控制单元的真值表](docs/screenshots/zh-Hans/truth-table.webp)

### 通用功能

- 在任何视图中都可以**撤销和重做**每一次修改，使用顶部栏的按钮或 <kbd>Ctrl</kbd>+<kbd>Z</kbd> 和 <kbd>Ctrl</kbd>+<kbd>Y</kbd>。拖动一个组件只算作一步。
- **项目**会自动保存在浏览器中，并可以导出和导入为 JSON 文件。
- 两个图共用的**侧边栏工具**：网格样式与吸附（按住 <kbd>Alt</kbd> 可自由放置）、可开关的总线位宽和端口名称、缩放、搜索、问题列表（未连接的输入、错误的位宽、不可达的状态……）、对齐，以及防止修改图的锁定功能。数据通路可以高亮显示它在控制单元任一状态下的行为。
- 将整个图（包括连线）**导出为 PNG 图片**。
- 美式英语和西班牙（西班牙）语，另有加泰罗尼亚语、德语、希腊语、法语、意大利语、波兰语、欧洲葡萄牙语、俄语以及简体和繁体中文（机器翻译，在语言菜单中以机器人图标标记）；浅色、深色或跟随系统的主题；以各组件自身形状绘制的小地图。
- 可隐藏的侧边面板，为图留出更多空间；以及适合手机的布局，面板会在画布上方打开。
- 帮助对话框可以打开使用指南，并以绘制的按键列出所有键盘和鼠标快捷操作。

## 快速开始

需要 Node.js 22.12 或更高版本。

```sh
npm install
npm run dev
```

然后打开 <http://localhost:5173/mips32_editor_00/>。

| 脚本               | 说明                                                             |
| ------------------ | ---------------------------------------------------------------- |
| `npm run dev`      | 带热重载的开发服务器。                                           |
| `npm run build`    | 类型检查并在 `dist/` 中生成生产构建。                            |
| `npm run preview`  | 预览生产构建。                                                   |
| `npm run check`    | 类型检查、lint、格式检查和单元测试（CI 运行的内容）。            |
| `npm test`         | 单元测试和组件测试（Vitest）。                                   |
| `npm run test:e2e` | 针对生产构建的端到端测试（Playwright）。                         |
| `npm run docs`     | 生成每种语言的截图和 PDF 使用指南（见 [docs](docs/README.md)）。 |
| `npm run deploy`   | 构建并将 `dist/` 发布到 GitHub Pages。                           |

首次运行端到端测试或文档脚本前，请使用 `npx playwright install chromium` 安装浏览器。

## 开发

架构（`src/` 的结构、带撤销历史的单一 Zustand store、组件注册表、带类型的翻译）、添加语言的步骤以及项目文件的格式，请参阅[英文 README](README.md#architecture)。代码及其技术文档均使用英文。

## 技术栈

[React](https://react.dev)、[React Flow](https://reactflow.dev)、[Zustand](https://zustand.docs.pmnd.rs)、[i18next](https://www.i18next.com)、改编自 [Lucide](https://lucide.dev) 的图标、[Noto Sans](https://fonts.google.com/noto) 和 [Vite](https://vite.dev)。

## 许可证

知识共享 署名-非商业性使用（CC BY-NC），如应用内所述。
