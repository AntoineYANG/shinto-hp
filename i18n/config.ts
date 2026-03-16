export const locales = ['en-US', 'ja-JP', 'zh-CN', 'ar'] as const;
export const defaultLocale = 'en-US';

export const localePrefixes = {
  'en-US': '/en',
  'ja-JP': '/ja',
  'zh-CN': '/zh/cn',
  'ar': '/ar',
} as const;

export const localeLabels = {
  'en-US': 'English',
  'ja-JP': '日本語',
  'zh-CN': '简体中文',
  'ar': 'عربية',
} as const;
