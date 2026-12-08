import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alexrosmarce.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
