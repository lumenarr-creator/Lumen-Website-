// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://lumen-vorschau.netlify.app',
  trailingSlash: 'ignore',

  build: {
    inlineStylesheets: 'auto',
  },

  integrations: [sitemap()],
});