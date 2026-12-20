import { defineConfig } from 'astro/config';

import { defaultLocale, locales } from './src/i18n/config';

// SITE_URL and BASE_PATH are provided by the GitHub Pages workflow.
// Locally the site is served from the root.
const { SITE_URL, BASE_PATH } = process.env;

export default defineConfig({
  ...(SITE_URL ? { site: SITE_URL } : {}),
  base: BASE_PATH || '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    responsiveStyles: true,
  },
});
