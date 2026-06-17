import "@/styles/main.css";

import { createApp } from "vue";
import { createI18n } from "vue-i18n";
import App from "./App.vue";
import router from "./router";
import zhTW from "@/locales/zh-TW.json";
import en from "@/locales/en.json";
import ja from "@/locales/ja.json";

import type { MessageSchema } from "@/locales/schema";

const i18n = createI18n<[MessageSchema], "zh-TW" | "en" | "ja">({
  legacy: false,
  locale: "zh-TW",
  messages: { "zh-TW": zhTW, en, ja },
});

const app = createApp(App);
app.use(router);
app.use(i18n);
app.mount("#app");
