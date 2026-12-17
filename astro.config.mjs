import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://evc-conseil.fr',
  // Pages of the former Hostinger site that were not carried over.
  // GitHub Pages cannot send HTTP redirects: Astro emits meta-refresh pages
  // with a canonical link to the target.
  redirects: {
    '/en': '/',
    '/en/services': '/services/',
    '/en/contact': '/contact/',
    '/accueil-copy': '/',
  },
});
