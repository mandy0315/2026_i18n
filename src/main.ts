import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createI18n } from "vue-i18n";

import messages from "@/locales/messages";
import numberFormats from "@/locales/numberFormats";
import datetimeFormats from "@/locales/datetimeFormats";

const i18n = createI18n({
  legacy: false, // 使用 Composition API 模式
  locale: "en", // 主要語言
  fallbackLocale: "ja", // 回退(次要)語言
  messages,
  numberFormats,
  datetimeFormats,
});
const app = createApp(App);

app.use(router);
app.use(i18n);
app.mount("#app");
