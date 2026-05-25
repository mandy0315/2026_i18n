<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t, n, d, locale } = useI18n();

</script>
<template>
  <select v-model="locale">
    <option value="en">en</option>
    <option value="ja">ja</option>
  </select>

  <h2>Message</h2>
  <div>{{ t('msg') }}</div>

  <h2>Number Formatting</h2>
  <p>{{ n(1000, 'currency') }}</p>

  <h2>Datetime Formatting</h2>
  <p>{{ d(new Date(), 'long') }}</p>
</template>
