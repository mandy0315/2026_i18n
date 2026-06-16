export const messages = {
  nav: {
    home: '首頁',
    about: '關於',
    contact: '聯絡',
  },
  home: {
    title: '歡迎來到我的網站',
    subtitle: '這是一個支援多語系的 Vue 3 範例專案',
    description: '使用 Vue Router、Vue I18n 與 Tailwind CSS 打造',
    cta: {
      about: '了解更多',
      contact: '聯絡我們',
    },
  },
  about: {
    title: '關於我們',
    description: '我們是一個充滿熱忱的開發團隊，致力於打造優質的網頁體驗。',
    mission: '我們的使命',
    missionText: '提供直觀、美觀且易於存取的網頁應用程式。',
    values: '核心價值',
    valueItems: {
      quality: '品質至上',
      qualityText: '每一行程式碼都精心雕琢。',
      innovation: '持續創新',
      innovationText: '擁抱新技術，不斷突破。',
      teamwork: '團隊合作',
      teamworkText: '共同成長，攜手前進。',
    },
  },
  contact: {
    title: '聯絡我們',
    subtitle: '有任何問題或想法，歡迎告訴我們！',
    name: '姓名',
    email: '電子郵件',
    message: '訊息',
    submit: '送出',
    placeholder: {
      name: '請輸入您的姓名',
      email: '請輸入您的電子郵件',
      message: '請輸入您的訊息內容',
    },
  },
} as const
