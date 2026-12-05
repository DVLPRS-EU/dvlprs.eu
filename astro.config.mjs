// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dvlprs.eu',
  // English is the primary language and stays at the root; Latvian lives under /lv/.
  i18n: {
    locales: ['en', 'lv'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
