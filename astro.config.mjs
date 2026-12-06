// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = '/officepress';

function remarkAddBaseToImages() {
  return (tree) => {
    function visit(node) {
      if (!node || typeof node !== 'object') return;

      if (node.type === 'image' && typeof node.url === 'string') {
        const url = node.url;

        // 外部画像・データURLは変更しない
        if (
          url.startsWith('/') &&
          !url.startsWith('//') &&
          !url.startsWith(`${base}/`) &&
          url !== base
        ) {
          node.url = `${base}${url}`;
        }
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    }

    visit(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://yamazo32.github.io',
  base,

  markdown: {
    remarkPlugins: [remarkAddBaseToImages],
  },

  // site: 'https://officepress.net',
  // base: '/',
  
  redirects: {
    '/libreoffice/': `${base}/libreoffice/function/`,
    '/msoffice/': `${base}/msoffice/function-excel/`,
    '/googledocs/': `${base}/googledocs/function-spread/`,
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
