# Multiedit32

[![CI](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoURJC1/mips32_editor_00/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github)](https://diegourjc1.github.io/mips32_editor_00/)
[![License: CC BY-NC](https://img.shields.io/badge/license-CC%20BY--NC-lightgrey)](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hant)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![12 languages](https://img.shields.io/badge/i18n-12%20languages-8a2be2)

[English](README.md) · [Español](README.es.md) · [Català](README.ca.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [简体中文](README.zh-Hans.md) · **繁體中文**

> [!NOTE]
> 機器翻譯。以[英文版](README.md)和[西班牙文版](README.es.md)為準。

**MIPS32 多週期資料路徑**、其控制單元的 Moore 狀態機以及控制真值表的編輯器，內容依據 Patterson 與 Hennessy 的描述。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/zh-Hant/datapath-dark.webp" />
  <img src="docs/screenshots/zh-Hant/datapath.webp" alt="顯示參考多週期資料路徑的 Multiedit32" />
</picture>

## 用途

Multiedit32 協助學習計算機結構的學生理解並擴充 MIPS32 多週期處理器。常見的練習是新增一道指令：這表示要在資料路徑中加入新的路徑、新的控制訊號，在控制單元中加入新的狀態，並在其真值表中加入新的列。在紙上完成這些工作既費時，又容易出現匯流排寬度錯誤，或是真值表與圖不再一致。

編輯器以參考設計為起點，並維持三個檢視的一致性。輸入較多的多工器會有較寬的選擇訊號，因而在真值表中佔用更多欄。新增一個狀態就會新增一列。每個輸入都會檢查收到的位元數，一旦不相符就會變成紅色。編輯器用於描述設計，並不模擬指令的執行。

Diego Gil Luengo 的學士畢業專題（TFG），胡安·卡洛斯國王大學（Universidad Rey Juan Carlos）電腦工程學系，2024–2025。

- **線上版本：** <https://diegourjc1.github.io/mips32_editor_00/>
- **使用指南（PDF）：** [繁體中文](public/user-guide-zh-Hant.pdf)、[English (US)](public/user-guide-en-US.pdf)、[Español (España)](public/user-guide-es-ES.pdf)；其他語言：[Català](public/user-guide-ca-ES.pdf)、[Deutsch](public/user-guide-de-DE.pdf)、[Ελληνικά](public/user-guide-el-GR.pdf)、[Français](public/user-guide-fr-FR.pdf)、[Italiano](public/user-guide-it-IT.pdf)、[Polski](public/user-guide-pl-PL.pdf)、[Português](public/user-guide-pt-PT.pdf)、[Русский](public/user-guide-ru-RU.pdf)、[简体中文](public/user-guide-zh-Hans.pdf)

## 功能

### 資料路徑

參考元件（PC、記憶體、暫存器、ALU、控制單元……）受到保護。你可以從元件面板加入 2 到 16 個輸入的多工器、常數以及 AND、OR、NOT、NAND、NOR、XOR 和 XNOR 閘。選取一個元件會開啟檢查器，可在其中設定匯流排寬度、多工器的輸入、常數的值或新的控制訊號。

![三輸入多工器的檢查器](docs/screenshots/zh-Hant/datapath-inspector.webp)

- 連線是折線：拖曳其轉折點、從中點建立新的轉折點，按右鍵即可移除。繪製連線時按住 <kbd>空白鍵</kbd> 可以邊畫邊放置轉折點。
- 每個連接埠都會顯示其寬度。收到錯誤位元數或沒有收到任何訊號的輸入會以紅色顯示。
- 橘色的連接埠和連線傳送控制訊號。
- 任何圖都可以匯出為 PNG 圖片。

### 狀態圖

參考控制單元的 10 個狀態，以及你加入的狀態。每個狀態都會列出相對於其前一個狀態有所變化的輸出，其檢查器可跳到真值表中的對應列。刪除一個狀態會刪除其所在列，並將後續狀態重新編號。

![控制單元的狀態圖](docs/screenshots/zh-Hant/state-diagram.webp)

### 真值表

每個狀態一列，每個控制訊號的每一個位元一欄。輸入 0、1 或 X，並以方向鍵移動。參考設計的值已鎖定，因此你只需填寫自己加入的部分。真值表可以匯出為 CSV。

![控制單元的真值表](docs/screenshots/zh-Hant/truth-table.webp)

### 通用功能

- 在任何檢視中都可以**復原和重做**每一次修改，使用頂端列的按鈕或 <kbd>Ctrl</kbd>+<kbd>Z</kbd> 和 <kbd>Ctrl</kbd>+<kbd>Y</kbd>。拖曳一個元件只算一個步驟。
- **專案**會自動儲存在瀏覽器中，並可以匯出和匯入為 JSON 檔案。
- 兩個圖共用的**側邊欄工具**：格線樣式與貼齊（按住 <kbd>Alt</kbd> 可自由放置）、可切換的匯流排寬度和連接埠名稱、縮放、搜尋、問題清單（未連接的輸入、錯誤的寬度、無法到達的狀態……）、對齊，以及防止修改圖的鎖定功能。資料路徑可以醒目標示它在控制單元任一狀態下的行為。
- 將整張圖（包括連線）**匯出為 PNG 圖片**。
- 美式英文和西班牙（西班牙）文，另有加泰隆尼亞文、德文、希臘文、法文、義大利文、波蘭文、歐洲葡萄牙文、俄文以及簡體和繁體中文（機器翻譯，在語言選單中以機器人圖示標記）；淺色、深色或跟隨系統的主題；以各元件自身形狀繪製的小地圖。
- 可隱藏的側邊面板，為圖留出更多空間；以及適合手機的版面，面板會在畫布上方開啟。
- 說明對話框可以開啟使用指南，並以繪製的按鍵列出所有鍵盤和滑鼠快速鍵。

## 快速開始

需要 Node.js 22.12 或更新版本。

```sh
npm install
npm run dev
```

然後開啟 <http://localhost:5173/mips32_editor_00/>。

| 指令碼             | 說明                                                             |
| ------------------ | ---------------------------------------------------------------- |
| `npm run dev`      | 具備熱重新載入的開發伺服器。                                     |
| `npm run build`    | 型別檢查並在 `dist/` 中產生正式版建置。                          |
| `npm run preview`  | 預覽正式版建置。                                                 |
| `npm run check`    | 型別檢查、lint、格式檢查和單元測試（CI 執行的內容）。            |
| `npm test`         | 單元測試和元件測試（Vitest）。                                   |
| `npm run test:e2e` | 針對正式版建置的端對端測試（Playwright）。                       |
| `npm run docs`     | 產生每種語言的截圖和 PDF 使用指南（見 [docs](docs/README.md)）。 |
| `npm run deploy`   | 建置並將 `dist/` 發布到 GitHub Pages。                           |

首次執行端對端測試或文件指令碼前，請使用 `npx playwright install chromium` 安裝瀏覽器。

## 開發

架構（`src/` 的結構、具復原歷史的單一 Zustand store、元件登錄表、具型別的翻譯）、新增語言的步驟以及專案檔案的格式，請參閱[英文 README](README.md#architecture)。程式碼及其技術文件均使用英文。

## 技術堆疊

[React](https://react.dev)、[React Flow](https://reactflow.dev)、[Zustand](https://zustand.docs.pmnd.rs)、[i18next](https://www.i18next.com)、改編自 [Lucide](https://lucide.dev) 的圖示、[Noto Sans](https://fonts.google.com/noto) 和 [Vite](https://vite.dev)。

## 授權

創用 CC 姓名標示-非商業性（CC BY-NC），如應用程式中所述。
