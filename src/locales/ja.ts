export const messages = {
  nav: {
    home: 'ホーム',
    about: 'について',
    contact: 'お問い合わせ',
  },
  home: {
    title: 'ようこそ',
    subtitle: '多言語対応の Vue 3 サンプルプロジェクト',
    description: 'Vue Router、Vue I18n、Tailwind CSS を使用して構築',
    cta: {
      about: '詳しく見る',
      contact: 'お問い合わせ',
    },
  },
  about: {
    title: '私たちについて',
    description: '私たちは、優れたウェブ体験を提供することに情熱を注ぐ開発チームです。',
    mission: '私たちのミッション',
    missionText: '直感的で美しく、アクセスしやすいウェブアプリケーションを提供します。',
    values: 'コアバリュー',
    valueItems: {
      quality: '品質優先',
      qualityText: 'すべてのコードを丁寧に作り込んでいます。',
      innovation: '継続的なイノベーション',
      innovationText: '新しい技術を取り入れ、限界を押し広げます。',
      teamwork: 'チームワーク',
      teamworkText: 'ともに成長し、一丸となって前進します。',
    },
  },
  contact: {
    title: 'お問い合わせ',
    subtitle: 'ご質問やアイデアがあれば、ぜひお聞かせください！',
    name: 'お名前',
    email: 'メールアドレス',
    message: 'メッセージ',
    submit: '送信',
    placeholder: {
      name: 'お名前を入力してください',
      email: 'メールアドレスを入力してください',
      message: 'メッセージを入力してください',
    },
  },
} as const
