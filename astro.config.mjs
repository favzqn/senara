import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://senara.id',
  output: 'static',
  // 'ignore': serve both /story and /story/ so the canonical query-link form
  // (/story/?id=X, enforced by story-links.test.ts) works in dev too, without
  // relying on host redirect behavior for bare paths.
  trailingSlash: 'ignore',
  build: {
    assets: 'static',
  },
  integrations: [sitemap()],
});
