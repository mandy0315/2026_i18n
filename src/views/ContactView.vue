<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { MessageSchema } from '../locales/schema'
import { validate } from '../utils/validation'

const { t, locale } = useI18n<{ message: MessageSchema }>({
  useScope: 'global',
})

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const touched = reactive({
  name: false,
  email: false,
  message: false,
})

watch(locale, () => {
  Object.keys(errors).forEach((key) => {
    errors[key as FormField] = ''
    touched[key as FormField] = false
  })
})

type FormField = keyof typeof form

const validateField = (field: FormField): string => {
  const value = form[field]

  if (field === 'name') {
    if (!validate(value, ['isRequired']).isValid) return t('validation.required')
    if (!validate(value, [['minSize', 2]]).isValid) return t('validation.minSize', { min: 2 })
  }

  if (field === 'email') {
    if (!validate(value, ['isRequired']).isValid) return t('validation.required')
    if (!validate(value, ['isEmail']).isValid) return t('validation.emailFormat')
  }

  if (field === 'message') {
    if (!validate(value, ['isRequired']).isValid) return t('validation.required')
    if (!validate(value, [['minSize', 10]]).isValid) return t('validation.minSize', { min: 10 })
  }

  return ''
}

const onBlur = (field: FormField) => {
  touched[field] = true
  errors[field] = validateField(field)
}

const onInput = (field: FormField) => {
  if (touched[field]) {
    errors[field] = validateField(field)
  }
}

const handleSubmit = () => {
  ;(Object.keys(form) as FormField[]).forEach((field) => {
    touched[field] = true
    errors[field] = validateField(field)
  })

  if (Object.values(errors).some((e) => e !== '')) return

  // TODO: 送出邏輯
  console.log('submit', form)
}
</script>

<template>
  <main class="max-w-lg mx-auto px-6 py-16">
    <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ t('contact.title') }}</h1>
    <p class="text-gray-500 mb-10">{{ t('contact.subtitle') }}</p>

    <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.name') }}
        </label>
        <input v-model="form.name" type="text" :placeholder="t('contact.placeholder.name')" :class="[
          'w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2',
          errors.name
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:ring-indigo-500',
        ]" @blur="onBlur('name')" @input="onInput('name')" />
        <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.email') }}
        </label>
        <input v-model="form.email" type="email" :placeholder="t('contact.placeholder.email')" :class="[
          'w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2',
          errors.email
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:ring-indigo-500',
        ]" @blur="onBlur('email')" @input="onInput('email')" />
        <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          {{ t('contact.message') }}
        </label>
        <textarea v-model="form.message" :placeholder="t('contact.placeholder.message')" rows="4" :class="[
          'w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 resize-none',
          errors.message
            ? 'border-red-400 focus:ring-red-400'
            : 'border-gray-300 focus:ring-indigo-500',
        ]" @blur="onBlur('message')" @input="onInput('message')" />
        <p v-if="errors.message" class="text-red-500 text-xs mt-1">{{ errors.message }}</p>
      </div>

      <div class="flex justify-end">
        <button type="submit"
          class="px-6 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
          {{ t('contact.submit') }}
        </button>
      </div>
    </form>
  </main>
</template>
