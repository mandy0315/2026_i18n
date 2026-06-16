<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = reactive({
  name: '',
  email: '',
  message: '',
})
</script>

<template>
  <main class="max-w-lg mx-auto px-6 py-16">
    <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ t('contact.title') }}</h1>
    <p class="text-gray-500 mb-10">{{ t('contact.subtitle') }}</p>

    <form class="flex flex-col gap-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.name') }}
        </label>
        <input
          v-model="form.name"
          type="text"
          :placeholder="t('contact.placeholder.name')"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.email') }}
        </label>
        <input
          v-model="form.email"
          type="email"
          :placeholder="t('contact.placeholder.email')"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.message') }}
        </label>
        <textarea
          v-model="form.message"
          :placeholder="t('contact.placeholder.message')"
          rows="4"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </div>

      <div class="flex justify-end">
        <button
          type="submit"
          class="px-6 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {{ t('contact.submit') }}
        </button>
      </div>
    </form>
  </main>
</template>
