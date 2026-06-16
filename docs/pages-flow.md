# 頁面與路由流程

## 路由結構

```
/              → HomeView.vue    首頁
/about         → AboutView.vue   關於頁面
/contact       → ContactView.vue 聯絡頁面
```

所有頁面共用同一個 `AppHeader`（導覽列），定義在 `App.vue`：

```
App.vue
├── AppHeader   ← 永遠顯示（含導覽列 + 語言切換）
└── RouterView  ← 依路由切換對應頁面
```

## 頁面導覽流程

```
使用者點擊導覽連結（AppHeader）
  │
  ├── <RouterLink to="/about">
  │
  └── vue-router 切換路由
        └── RouterView 渲染對應元件（不重新整理頁面）
```

## 各頁面內容規劃

### 首頁（HomeView）

```
┌─────────────────────────────┐
│   Hero 區塊（置中）           │
│   ─────────────────────     │
│   大標題  home.title         │
│   副標題  home.subtitle      │
│   描述    home.description   │
│                             │
│   [了解更多]  [聯絡我們]      │
└─────────────────────────────┘
```

- 背景：漸層色
- CTA 按鈕：`RouterLink` 導向 `/about`、`/contact`
- 文字：全部走 `t()` 翻譯

### 關於頁面（AboutView）

```
┌─────────────────────────────┐
│   about.title               │
│   about.description         │
│                             │
│   about.mission             │
│   about.missionText         │
│                             │
│   about.values              │
│   ┌───────┬───────┬───────┐ │
│   │品質至上│持續創新│團隊合作│ │
│   └───────┴───────┴───────┘ │
└─────────────────────────────┘
```

- 三欄卡片展示核心價值
- 響應式：手機版單欄，桌機版三欄

### 聯絡頁面（ContactView）

```
┌─────────────────────────────┐
│   contact.title             │
│   contact.subtitle          │
│                             │
│   contact.name   [______]   │
│   contact.email  [______]   │
│   contact.message           │
│   [___________________]     │
│   [___________________]     │
│                             │
│          [送出]              │
└─────────────────────────────┘
```

- 表單欄位 label 與 placeholder 皆走翻譯
- 送出為前端示範（無實際 API）

## 元件架構

```
App.vue
├── AppHeader.vue
│     ├── RouterLink (nav.home)   → /
│     ├── RouterLink (nav.about)  → /about
│     ├── RouterLink (nav.contact)→ /contact
│     └── 語言切換按鈕 (zh-TW / en / ja)
│
└── RouterView
      ├── HomeView.vue
      ├── AboutView.vue
      └── ContactView.vue
```

## 路由定義（router/index.ts）

```ts
const routes = [
  { path: '/',        name: 'home',    component: HomeView },
  { path: '/about',   name: 'about',   component: () => import('../views/AboutView.vue') },
  { path: '/contact', name: 'contact', component: () => import('../views/ContactView.vue') },
]
```

- `HomeView` 直接 import（首屏，不做懶載入）
- `AboutView`、`ContactView` 使用動態 import（懶載入，減少初始 bundle）
