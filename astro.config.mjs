import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const NOINDEX_TARGET_SLUGS = [
  25, 40, 60, 80, 90, 120, 250, 400, 600, 800,
].map((kb) => `/compress-image-to-${kb}kb`);

export default defineConfig({
  site: 'https://imagecompressplus.com',
  output: 'static',
  trailingSlash: 'never',
  server: {
    port: 3000,
    host: true,
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !NOINDEX_TARGET_SLUGS.some((slug) => page.endsWith(slug)),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true,
    },
  },
});
