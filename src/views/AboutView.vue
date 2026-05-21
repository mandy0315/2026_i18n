<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import en from '@/assets/locales/en.json';

const messages = { en };

const { t, availableLocales, locale } = useI18n({
  locale: 'en',
  messages,
  useScope: 'local',
  inheritLocale: false,
});

availableLocales.forEach(loc => {
  console.log(`${loc} locale messages`, messages[loc]);
});
</script>

<i18n locale="ja">
{
  "hello": "こんにちは！"
}
</i18n>
<template>
  <select v-model="locale">
    <option value="en">en</option>
    <option value="ja">ja</option>
  </select>

  <div>{{ t('hello') }}</div>
</template>
