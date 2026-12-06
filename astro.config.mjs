// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://yamazo32.github.io',
  base: '/officepress',

  // site: 'https://officepress.net',
  // base: '/',
  redirects: {
    '/libreoffice/': '/libreoffice/function/',
    '/msoffice/': '/msoffice/function-excel/',
    '/googledocs/': '/googledocs/function-spread/',
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
          silenceDeprecations: ['import', 'if-function'],
        },
      },
    },
  },

  integrations: [sitemap()],
});
