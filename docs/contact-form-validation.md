# 聯絡表單驗證

## 功能說明

ContactView 表單支援即時驗證與送出驗證，錯誤訊息配合 vue-i18n 多語系切換。

## 涉及檔案

| 檔案                           | 說明                           |
| ------------------------------ | ------------------------------ |
| `src/utils/validationTypes.ts` | 驗證函式的 TypeScript 型別定義 |
| `src/utils/validation.ts`      | 驗證核心邏輯（規則函式）       |
| `src/views/ContactView.vue`    | 表單元件，含驗證觸發邏輯       |
| `src/locales/zh-TW.json`       | 繁中錯誤訊息                   |
| `src/locales/en.json`          | 英文錯誤訊息                   |
| `src/locales/ja.json`          | 日文錯誤訊息                   |

## 各欄位驗證規則

| 欄位     | 規則               |
| -------- | ------------------ |
| 姓名     | 必填、最少 2 字元  |
| 電子郵件 | 必填、email 格式   |
| 訊息     | 必填、最少 10 字元 |

## 使用方式

### 驗證觸發時機

```
onBlur  → 標記 touched，立即驗證
onInput → 若已 touched，即時更新錯誤訊息
submit  → 強制驗證全部欄位，有錯誤則阻止送出
```

### Locale 錯誤訊息 key

三個 locale 檔均新增 `validation` 區塊，key 結構相同：

```json
"validation": {
  "required": "...",
  "minSize": "...",
  "emailFormat": "..."
}
```

| key | zh-TW | en | ja |
|-----|-------|----|----|
| `validation.required` | 此欄位為必填 | This field is required | この項目は必須です |
| `validation.minSize` | 請輸入 {min} 個字元以上 | Please enter at least {min} characters | {min}文字以上入力してください |
| `validation.emailFormat` | 電子郵件格式不正確 | Invalid email format | メールアドレスの形式が正しくありません |

`minSize` 使用 vue-i18n 具名插值 `{min}`，呼叫時帶入參數：

```ts
t('validation.minSize', { min: 2 })
```

### 新增欄位驗證

在 `ContactView.vue` 的 `validateField()` 裡加入新欄位分支：

```ts
if (field === 'phone') {
  if (!validate(value, ['isRequired']).isValid) return t('validation.required')
  if (!validate(value, ['isPhone']).isValid) return t('validation.phoneFormat')
}
```

同步在三個 locale 檔加入對應的錯誤訊息 key。

### 新增驗證規則

1. 在 `src/utils/validationTypes.ts` 的 `ValidationRule` 加入規則名稱與對應型別
2. 在 `src/utils/validation.ts` 的 `validationRules` 實作規則函式
3. 視需要在 locale 檔加入對應錯誤訊息

## 設計決策

**為何錯誤訊息不使用 `validation.ts` 回傳的 `errorMessage`？**

`validation.ts` 是共用工具，錯誤訊息為硬編碼中文。為確保錯誤訊息跟著語言切換，在 `ContactView.vue` 呼叫 `validate()` 時逐條跑、遇到失敗即改用 `t('validation.*')` 取 i18n 版本，不使用 `validate()` 回傳的 `errorMessage`。

**為何用 `touched` 狀態？**

避免使用者尚未互動的欄位一進頁面就顯示紅色錯誤，只有 blur 過或送出後才啟動即時驗證。
