<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { MessageSchema } from '../locales/schema'

const { t } = useI18n<{ message: MessageSchema }>({
  useScope: 'global'
})
</script>

<template>
  <main class="min-h-[calc(100vh-3.5rem)] from-indigo-50 to-blue-100 flex items-center justify-center px-6">
    <div class="text-center max-w-xl">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ t('home.title') }}</h1>
      <p class="text-lg text-gray-600 mb-2">{{ t('home.subtitle') }}</p>
      <p class="text-sm text-gray-400 mb-10">{{ t('home.description') }}</p>
      <div class="flex gap-3 justify-center">
        <RouterLink to="/about"
          class="px-5 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
          {{ t('home.cta.about') }}
        </RouterLink>
        <RouterLink to="/contact"
          class="px-5 py-2 border border-indigo-600 text-indigo-600 text-sm rounded-lg hover:bg-indigo-50 transition-colors">
          {{ t('home.cta.contact') }}
        </RouterLink>
      </div>
    </div>
  </main>
</template>
