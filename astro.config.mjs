import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` must be your real domain: Google uses it for canonical URLs and the sitemap.
export default defineConfig({
  site: 'https://hethmaheswari.com',
  integrations: [
    sitemap({
      serialize(item) {
        if (item.url === 'https://hethmaheswari.com/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/projects/')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
});
