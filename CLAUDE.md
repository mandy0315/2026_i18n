# 2026 i18n 範例專案

Vue 3 + vue-i18n 多語系範例，示範中文、英文、日文切換。

## 技術棧

- **Vue 3** (Composition API, `<script setup>`)
- **TypeScript**
- **Vite 8**
- **vue-i18n 11** — 多語系套件
- **vue-router 5**
- **Tailwind CSS 4** — via `@tailwindcss/vite` plugin（無設定檔，直接 `@import "tailwindcss"` 即可）

## 常用指令

```bash
pnpm dev        # 啟動開發伺服器
pnpm build      # 型別檢查 + 打包
pnpm preview    # 預覽打包結果
```

## 專案結構

```
src/
├── components/
│   └── AppHeader.vue       # 頂部導覽列（含語言切換）
├── locales/
│   ├── zh-TW.ts            # 繁體中文翻譯
│   ├── en.ts               # 英文翻譯
│   └── ja.ts               # 日文翻譯
├── router/
│   └── index.ts            # 路由定義
├── styles/
│   └── main.css            # 全域樣式（僅 @import "tailwindcss"）
├── utils/
│   └── i18n.ts             # i18n 工具函式（changeLocale 等）
├── views/
│   ├── HomeView.vue
│   ├── AboutView.vue
│   └── ContactView.vue
├── App.vue
└── main.ts                 # 建立 app、掛載 i18n / router
```

## i18n 使用方式

### 初始化（main.ts）

```ts
import { createI18n } from 'vue-i18n'
import { messages as zhTW } from '@/locales/zh-TW'
import { messages as en } from '@/locales/en'
import { messages as ja } from '@/locales/ja'

const i18n = createI18n({
  legacy: false,          // 使用 Composition API 模式
  locale: 'zh-TW',
  messages: { 'zh-TW': zhTW, en, ja },
})
```

### 在元件中使用

```ts
const { t, locale } = useI18n()

// 翻譯文字
t('nav.home')

// 切換語言
locale.value = 'en'
```

### 新增語言

1. 在 `src/locales/` 新增對應 `.ts` 檔，匯出 `messages` 物件
2. 在 `main.ts` 匯入並加入 `messages` 設定
3. 在 `AppHeader.vue` 的語言清單加上新選項

## 路由

| 路徑       | 元件            |
|------------|-----------------|
| `/`        | HomeView        |
| `/about`   | AboutView       |
| `/contact` | ContactView     |

## 開發規範

### 新功能文件

每新增一個功能，必須在 `docs/` 目錄下建立對應的 Markdown 文件，說明設計決策與使用方式。

```
docs/
└── <功能名稱>.md
```

文件內容應包含：
- 功能說明
- 涉及檔案
- 使用方式（含程式碼範例）
- 設計決策（為什麼這樣做）

## 注意事項

- 翻譯物件結構：所有 locale 檔案須保持**相同的 key 結構**，避免缺 key 導致顯示 key 名稱
- `legacy: false` 才能在 `<script setup>` 中使用 `useI18n()`；不可省略
- Tailwind CSS 4 不需要 `tailwind.config.js`，直接用即可
- 路徑別名 `@` 對應 `src/`
