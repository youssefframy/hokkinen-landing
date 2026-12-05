// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Set `site` to the production domain before deploying: canonical, hreflang, OG and sitemap depend on it.
export default defineConfig({
  site: 'https://michaelhokkinen.com',
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', sv: 'sv' } },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'sv'],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  vite: {
    // Bundle these small pure-JS libraries into the server function. Vercel's file tracing missed
    // @oslojs/encoding at runtime (ERR_MODULE_NOT_FOUND), so nothing here is resolved at request time.
    ssr: { noExternal: ['@oslojs/encoding', 'piccolore', 'clsx', 'cookie', 'devalue', 'html-escaper', 'mrmime'] },
  },
});
