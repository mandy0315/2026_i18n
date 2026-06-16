<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const languages = [
  { code: 'zh-TW', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
]

const navLinks = [
  { key: 'nav.home', path: '/' },
  { key: 'nav.about', path: '/about' },
  { key: 'nav.contact', path: '/contact' },
]
</script>

<template>
  <nav class="flex items-center justify-between px-6 h-14 border-b border-gray-200 bg-white">
    <RouterLink to="/" class="text-sm font-semibold text-gray-900">MyApp</RouterLink>

    <div class="flex gap-6">
      <RouterLink
        v-for="link in navLinks"
        :key="link.path"
        :to="link.path"
        class="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        active-class="text-gray-900 font-medium"
      >
        {{ t(link.key) }}
      </RouterLink>
    </div>

    <div class="flex items-center gap-1">
      <button
        v-for="lang in languages"
        :key="lang.code"
        class="text-sm px-2 py-1 rounded transition-colors"
        :class="locale === lang.code
          ? 'text-gray-900 font-medium'
          : 'text-gray-400 hover:text-gray-600'"
        @click="locale = lang.code"
      >
        {{ lang.label }}
      </button>
    </div>
  </nav>
</template>
