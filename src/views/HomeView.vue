<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const datetimeFormats = {
  'en': {
    short: {
      year: 'numeric', month: 'short', day: 'numeric'
    },
    long: {
      year: 'numeric', month: 'short', day: 'numeric',
      weekday: 'short', hour: 'numeric', minute: 'numeric'
    }
  },
  'ja': {
    short: {
      year: 'numeric', month: 'short', day: 'numeric'
    },
    long: {
      year: 'numeric', month: 'short', day: 'numeric',
      weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: true
    }
  },
  'zh-TW': {
    short: {
      year: 'numeric', month: 'short', day: 'numeric'
    },
    long: {
      year: 'numeric', month: 'short', day: 'numeric',
      weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: true
    }
  }
} as const;
const numberFormats = {
  'en': {
    currency: {
      style: 'currency', currency: 'USD'
    }
  },
  'ja': {
    currency: {
      style: 'currency', currency: 'JPY'
    }
  },
  'zh-TW': {
    currency: {
      style: 'currency', currency: 'TWD'
    }
  }
} as const;

const { t, d, n } = useI18n({
  locale: 'en',
  // Message Translation
  // messages: {
  //   en: {
  //     msg: 'hello',
  //     named: '{msg} world!',
  //     list: '{0} world!',
  //     literal: "{'hello'} world!",
  //     the_world: 'the world',
  //     dio: 'DIO:',
  //     linked: '@:dio @:the_world !!!!'
  //   },
  //   ja: {
  //     msg: 'こんにちは',
  //     named: '{msg} 世界！',
  //     list: '{0} 世界！',
  //     literal: "{'こんにちは'} 世界！",
  //     the_world: 'ザ・ワールド！',
  //     dio: 'ディオ:',
  //     linked: '@:dio @:the_world ！！！！'
  //   }
  // }
  // Pluralization
  // messages: {
  //   en: {
  //     car: 'car | cars',
  //     apple: 'no apples | one apple | {count} apples',
  //     banana: 'no bananas | {n} banana | {n} bananas'
  //   }
  // }
  // Datetime Formatting
  messages: {
    'en': {
      datetime: 'Datetime',
      money: "{locale}-Money",
    }
  },
  datetimeFormats,
  numberFormats
});
const msg = computed(() => t('msg'));
</script>

<template>
  <main>
    <h1>main:{{ t('message.hello') }}</h1>
    <!-- <section>
      <h2>Message Translation</h2>
      <p>{{ t('named', { msg }) }}</p>
      <p>{{ t('list', [msg]) }}</p>
      <p>{{ t('literal') }}</p>
      <p>{{ t('linked') }}</p>
    </section> -->
    <!-- <section>
      <h2>Pluralization</h2>
      <h3>Car:</h3>
      <p>{{ t('car', 1) }}</p>
      <p>{{ t('car', 2) }}</p>
      <h3>Apple:</h3>
      <p>{{ t('apple', 0) }}</p>
      <p>{{ t('apple', 1) }}</p>
      <p>{{ t('apple', { count: 10 }, 10) }}</p>
      <p>{{ t('apple', 10) }}</p>
      <h3>Banana:</h3>
      <p>{{ t('banana', { n: 1 }, 1) }}</p>
      <p>{{ t('banana', 1) }}</p>
      <p>{{ t('banana', { n: 'too many' }, 100) }}</p>
    </section> -->
    <!-- <section>
      <h2>Datetime Formatting</h2>
      <p>{{ t('datetime') }}: {{ d(new Date(), 'short') }}</p>
      <p>{{ t('datetime') }}: {{ d(new Date(), 'long') }}</p>
      <h3>Custom Formatting</h3>
      <i18n-d tag="p" :value="new Date()"></i18n-d>
      <i18n-d tag="p" :value="new Date()" format="short"></i18n-d>
      <i18n-d tag="p" :value="new Date()" format="long" locale="ja"></i18n-d>
      <i18n-d tag="p" :value="new Date()" format="long" locale="zh-TW"></i18n-d>
    </section> -->
    <section>
      <h2>Number Formatting</h2>
      <p>{{ t('money', { locale: 'en' }) }}: {{ n(1000, 'currency') }}</p>
      <p>{{ t('money', { locale: 'ja' }) }}: {{ n(1000, 'currency', 'ja') }}</p>
      <p>{{ t('money', { locale: 'zh-TW' }) }}: {{ n(1000, 'currency', 'zh-TW') }}</p>
    </section>
  </main>
</template>
