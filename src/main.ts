import '@/styles/main.css'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'
import { messages as zhTW } from '@/locales/zh-TW'
import { messages as en } from '@/locales/en'
import { messages as ja } from '@/locales/ja'

const i18n = createI18n({
  legacy: false,
  locale: 'zh-TW',
  messages: { 'zh-TW': zhTW, en, ja },
})

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')
