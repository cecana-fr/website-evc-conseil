import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// Pages that must not be listed in the sitemap.
const unlisted = new Set(['/contact/merci', '/404']);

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
  markdown: {
    // Keep the author's quotes and apostrophes as written.
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  image: {
    // Every <Image> and every Markdown image gets srcset/sizes and responsive styles.
    layout: 'constrained',
    responsiveStyles: true,
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'BiomeW',
      cssVariable: '--font-display',
      fallbacks: ['sans-serif'],
      // Static font file: SemiBold (600) Italic only.
      options: {
        variants: [{ src: ['./src/assets/fonts/biomew-semibold-italic.woff2'], weight: 600, style: 'italic' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Avenir Next LT Pro',
      cssVariable: '--font-body',
      fallbacks: ['sans-serif'],
      // Static font file: Regular (400) only. Bold text is synthesised by the browser.
      options: {
        variants: [{ src: ['./src/assets/fonts/avenir-next-lt-pro-regular.woff2'], weight: 400, style: 'normal' }],
      },
    },
  ],
  integrations: [
    sitemap({
      filter: (page) => !unlisted.has(new URL(page).pathname.replace(/\/$/, '')),
    }),
    {
      // The former site published /sitemap.xml, which search engines already know:
      // keep it as a copy of the sitemap index.
      name: 'legacy-sitemap-url',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile(fileURLToPath(new URL('sitemap-index.xml', dir)), fileURLToPath(new URL('sitemap.xml', dir)));
        },
      },
    },
  ],
});
