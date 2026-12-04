// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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
});
