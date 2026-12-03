import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { isLocalePageIndexable } from './src/i18n/quality.ts';
import { stripLocaleFromPath } from './src/i18n/locales.ts';

function readMtimeIso(relPath) {
  try {
    const abs = path.resolve(process.cwd(), relPath);
    if (fs.existsSync('.git')) {
      const gitDate = execSync(`git log -1 --format=%cI -- "${relPath}"`, {
        stdio: ['ignore', 'pipe', 'ignore'],
      })
        .toString()
        .trim();
      if (gitDate) return gitDate;
    }
    return fs.statSync(abs).mtime.toISOString();
  } catch {
    return '2026-12-03T00:00:00.000Z';
  }
}

function getGuideLastmodMap() {
  const map = new Map();
  const slugRegex = /slug:\s*'([^']+)'[\s\S]*?(?:lastUpdated|publishedDate):\s*'(\d{4}-\d{2}-\d{2})'/g;
  for (const relPath of ['src/data/guides.ts', 'src/data/guidesDeviceAndApp.ts']) {
    try {
      const raw = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
      let match;
      while ((match = slugRegex.exec(raw)) !== null) {
        map.set(`/guides/${match[1]}`, `${match[2]}T00:00:00.000Z`);
      }
      slugRegex.lastIndex = 0;
    } catch {
      // ignore
    }
  }
  return map;
}

const GUIDE_LASTMOD = getGuideLastmodMap();
const MTIME_HOME = readMtimeIso('src/pages/index.astro');
const MTIME_TARGET_SIZES = readMtimeIso('src/data/targetSizes.ts');
const MTIME_KB_HUB = readMtimeIso('src/data/kbHubPage.ts');
const MTIME_FORMAT_PAGES = readMtimeIso('src/data/formatPages.ts');
const MTIME_USECASE_PAGES = readMtimeIso('src/data/useCasePages.ts');
const MTIME_BULK = readMtimeIso('src/pages/bulk-image-compressor.astro');
const MTIME_RESIZER = readMtimeIso('src/pages/image-resizer.astro');
const MTIME_OPTIMIZER = readMtimeIso('src/pages/image-optimizer.astro');
const MTIME_COMPRESS = readMtimeIso('src/pages/compress-image.astro');
const MTIME_CALC = readMtimeIso('src/pages/image-compression-ratio-calculator.astro');
const MTIME_LEGAL = readMtimeIso('src/pages/privacy-policy.astro');

function resolveLastmodForUrl(urlStr) {
  const pathname = new URL(urlStr).pathname.replace(/\/+$/, '') || '/';
  const { basePath } = stripLocaleFromPath(pathname);
  if (basePath === '/') return MTIME_HOME;
  if (GUIDE_LASTMOD.has(basePath)) return GUIDE_LASTMOD.get(basePath);
  if (basePath === '/reduce-image-size-in-kb') return MTIME_KB_HUB;
  if (basePath.startsWith('/compress-image-to-')) return MTIME_TARGET_SIZES;
  if (basePath === '/bulk-image-compressor') return MTIME_BULK;
  if (basePath === '/image-resizer') return MTIME_RESIZER;
  if (basePath === '/image-optimizer') return MTIME_OPTIMIZER;
  if (basePath === '/compress-image') return MTIME_COMPRESS;
  if (basePath === '/image-compression-ratio-calculator') return MTIME_CALC;
  if (
    basePath.startsWith('/compress-jpg') ||
    basePath.startsWith('/compress-jpeg') ||
    basePath.startsWith('/compress-png') ||
    basePath.startsWith('/compress-webp') ||
    basePath.startsWith('/compress-svg') ||
    basePath.startsWith('/compress-avif') ||
    basePath.startsWith('/compress-bmp') ||
    basePath.startsWith('/compress-gif') ||
    basePath.startsWith('/compress-heic') ||
    basePath.startsWith('/compress-tiff')
  ) {
    return MTIME_FORMAT_PAGES;
  }
  if (
    basePath === '/about' ||
    basePath === '/contact' ||
    basePath === '/privacy-policy' ||
    basePath === '/terms' ||
    basePath === '/disclaimer'
  ) {
    return MTIME_LEGAL;
  }
  return MTIME_USECASE_PAGES;
}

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
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          pt: 'pt',
          fr: 'fr',
          de: 'de',
          ja: 'ja',
          'zh-cn': 'zh-Hans',
          hi: 'hi',
          ar: 'ar',
          id: 'id',
        },
      },
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
        const { locale, basePath } = stripLocaleFromPath(pathname);
        return isLocalePageIndexable(locale, basePath);
      },
      serialize: (item) => {
        const filteredLinks = Array.isArray(item.links)
          ? item.links.filter((link) => {
              const pathname = new URL(link.url).pathname.replace(/\/+$/, '') || '/';
              const { locale, basePath } = stripLocaleFromPath(pathname);
              return isLocalePageIndexable(locale, basePath);
            })
          : undefined;
        return {
          ...item,
          lastmod: resolveLastmodForUrl(item.url),
          ...(filteredLinks ? { links: filteredLinks } : {}),
        };
      },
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
