import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://senara.id',
  output: 'static',
  // 'ignore': Wasmer Edge308-redirects bare /story and strips the query
  // string, so internal links MUST be /story/?id=X (see story-links.test.ts).
  // 'never' would make dev server interstitial that exact URL.
  trailingSlash: 'ignore',
  build: {
    assets: '_assets',
  },
  integrations: [sitemap()],
});
