# i18n 語言切換流程

## 概覽

本專案支援三種語言：繁體中文（zh-TW）、英文（en）、日文（ja）。  
切換語言時不重新整理頁面，所有翻譯即時更新。

## 初始化流程

```
main.ts
  │
  ├── 匯入各語言翻譯物件（zh-TW / en / ja）
  ├── createI18n({ legacy: false, locale: 'zh-TW', messages })
  └── app.use(i18n)  →  全域注入，所有元件可用 useI18n()
```

### legacy: false 的意義

vue-i18n 預設為 `legacy: true`，需明確設為 `false` 才能使用 Composition API 的 `useI18n()`。

```ts
createI18n({ legacy: false })
// ↓ 元件內即可使用
const { t, locale } = useI18n()
```

### main.ts 設定

```ts
import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'
import { messages as zhTW } from '@/locales/zh-TW'
import { messages as en } from '@/locales/en'
import { messages as ja } from '@/locales/ja'

const i18n = createI18n({
  legacy: false,       // 啟用 Composition API 模式，必填
  locale: 'zh-TW',    // 預設語言
  messages: { 'zh-TW': zhTW, en, ja },
})

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')
```

## 翻譯檔結構

所有語言檔必須保持**相同的 key 結構**：

```
src/locales/
├── zh-TW.ts   ← 繁體中文
├── en.ts      ← 英文
└── ja.ts      ← 日文
```

每個檔案匯出同名的 `messages` 物件：

```ts
// src/locales/zh-TW.ts
export const messages = {
  nav: {
    home: '首頁',
    about: '關於',
    contact: '聯絡',
  },
  home: { ... },
  about: { ... },
  contact: { ... },
}
```

## 語言切換流程

```
使用者點擊語言按鈕（AppHeader）
  │
  ├── locale.value = 'en'     ← locale 是 Ref<string>，直接賦值即切換
  │
  └── Vue 響應式更新
        └── 所有 t('key') 重新計算 → 畫面即時切換語言
```

### 實作（AppHeader.vue）

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const languages = [
  { code: 'zh-TW', label: '中文' },
  { code: 'en',    label: 'EN' },
  { code: 'ja',    label: '日本語' },
]
</script>

<template>
  <button
    v-for="lang in languages"
    :key="lang.code"
    :class="{ 'font-bold': locale === lang.code }"
    @click="locale = lang.code"
  >
    {{ lang.label }}
  </button>
</template>
```

> `locale` 在 `legacy: false` 模式下是 `Ref<string>`，template 中自動解包（不用 `.value`），script 中賦值則需 `locale.value = 'en'`。

## 在元件中使用翻譯

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <h1>{{ t('home.title') }}</h1>
  <p>{{ t('home.subtitle') }}</p>
</template>
```

## 新增語言步驟

1. 在 `src/locales/` 新增 `{locale}.ts`，匯出 `messages`（結構須與 `zh-TW.ts` 相同）
2. 在 `src/main.ts` 匯入並加入 `messages` 設定
3. 在 `AppHeader.vue` 的 `languages` 陣列加上新項目

## Key 命名規範

```
{頁面}.{區塊}.{欄位}

nav.home                  ← 導覽列：首頁連結
home.title                ← 首頁：標題
home.cta.about            ← 首頁：CTA 按鈕（了解更多）
contact.placeholder.name  ← 聯絡頁：姓名欄位 placeholder
```
