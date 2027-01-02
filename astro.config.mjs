// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// const base = '/officepress';// GitHubPages サブパス用
const base = ''; // 独自ドメインのとき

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
  // site: 'https://yamazo32.github.io',// GitHubPages
  site: 'https://officepress.net', // 独自ドメインのとき
  base,

  markdown: {
    processor: unified({
      remarkPlugins: [remarkAddBaseToImages],
    }),
  },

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

    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/page\/\d+\/?$/.test(new URL(page).pathname),
    }),
  ],
});