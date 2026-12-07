import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` must be your real domain: Google uses it for canonical URLs and the sitemap.
export default defineConfig({
  site: 'https://hethmaheswari.com',
  integrations: [sitemap()],
});
