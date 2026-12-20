// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.animalstatusreport.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'nl', 'es', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
