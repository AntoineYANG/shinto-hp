import { defineRouting } from 'next-intl/routing';

import { defaultLocale, locales } from './config';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales,
  // Used when no locale matches
  defaultLocale,
  localePrefix: {
    mode: 'always',
    prefixes: {
      'en-US': '/en',
      'ja-JP': '/ja',
      'zh-CN': '/zh/cn',
    },
  }
});
