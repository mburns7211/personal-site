import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site: every page is plain HTML at /<page>/index.html.
// CloudFront's mburnsdev-site-index function maps /<page> to that file.
export default defineConfig({
  site: 'https://mburnsdev.com',
  // Same no-trailing-slash URLs as the canonical tags.
  integrations: [sitemap({ serialize: (item) => ({ ...item, url: item.url.replace(/(?<=\.com\/.+)\/$/, '') }) })],
  outDir: './build',
  build: { format: 'directory' },
  // In local dev, fetch /photos/* from the live site (CloudFront serves it in production).
  vite: { server: { proxy: { '/photos': { target: 'https://mburnsdev.com', changeOrigin: true } } } },
});
