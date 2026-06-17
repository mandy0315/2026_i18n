<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import type { MessageSchema } from '../locales/schema'

const { t } = useI18n<{ message: MessageSchema }>({
  useScope: 'global'
})

const valueItems = [
  { title: 'about.valueItems.quality', text: 'about.valueItems.qualityText' },
  { title: 'about.valueItems.innovation', text: 'about.valueItems.innovationText' },
  { title: 'about.valueItems.teamwork', text: 'about.valueItems.teamworkText' },
]
</script>

<template>
  <main class="max-w-3xl mx-auto px-6 py-16">e
    <h1 class="text-3xl font-bold text-gray-900 mb-3">{{ t('about.title') }}</h1>
    <p class="text-gray-500 mb-12">{{ t('about.description') }}</p>

    <h2 class="text-lg font-semibold text-gray-900 mb-2">{{ t('about.mission') }}</h2>
    <p class="text-gray-500 mb-12">{{ t('about.missionText') }}</p>

    <h2 class="text-lg font-semibold text-gray-900 mb-6">{{ t('about.values') }}</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="item in valueItems" :key="item.title" class="p-5 bg-white border border-gray-200 rounded-xl">
        <h3 class="font-semibold text-gray-900 mb-2">{{ t(item.title) }}</h3>
        <p class="text-sm text-gray-500">{{ t(item.text) }}</p>
      </div>
    </div>
  </main>
</template>
