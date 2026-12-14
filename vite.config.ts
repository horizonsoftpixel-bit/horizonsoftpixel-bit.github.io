import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {CATALOGUE_ENTRIES} from './src/data/games.ts';
import {STUDIO_EMAIL, STUDIO_URL} from './src/data/studio.ts';

const rootDir = import.meta.dirname;
const siteOrigin = STUDIO_URL.replace(/\/+$/, '');
const defaultOgImage = `${siteOrigin}/src/assets/images/chicken_buddy_key_art_1797243454965.jpg`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildTitlePageHtml(baseIndexHtml: string, entry: (typeof CATALOGUE_ENTRIES)[number]): string {
  const pageTitle = `${entry.title} — Horizon Soft Pixel`;
  const canonicalUrl = `${siteOrigin}${entry.detailRoute}`;
  const ogImage = entry.keyArt ? `${siteOrigin}${entry.keyArt}` : defaultOgImage;
  const fallbackMain = `<div id="root">
      <main style="max-width:780px;margin:0 auto;padding:48px 20px;font-family:system-ui,sans-serif;line-height:1.6;color:#e4e4e7;">
        <p style="color:#e5a93b;font-size:0.85rem;text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(entry.status)} · ${escapeHtml(entry.genre)}</p>
        <h1 style="color:#ffffff;">${escapeHtml(entry.title)}</h1>
        <p>${escapeHtml(entry.description)}</p>
        <p>Platforms: ${escapeHtml(entry.platforms.join(', '))}</p>
        <p><a href="/" style="color:#e5a93b;">Back to Horizon Soft Pixel</a> · Support: <a href="mailto:${STUDIO_EMAIL}" style="color:#e5a93b;">${STUDIO_EMAIL}</a></p>
      </main>
    </div>`;

  return baseIndexHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(entry.shortDescription)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(entry.shortDescription)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${ogImage}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${escapeHtml(entry.title)} promotional artwork by Horizon Soft Pixel" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(entry.shortDescription)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${ogImage}" />`
    )
    .replace(/<div id="root">[\s\S]*?<\/div>/, fallbackMain);
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/, generates static HTML entry pages for each
      // catalogue title so direct GitHub Pages navigation returns HTTP 200 with
      // page-specific metadata, and creates dist/404.html for SPA fallback.
      {
        name: 'github-pages-static-output',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseIndexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

          // Generate static HTML entry pages for individual /games/<slug>/ routes
          for (const entry of CATALOGUE_ENTRIES) {
            if (entry.slug === 'chicken-buddy') {
              continue;
            }
            const gameDir = path.resolve(distDir, 'games', entry.slug);
            fs.mkdirSync(gameDir, {recursive: true});
            fs.writeFileSync(
              path.join(gameDir, 'index.html'),
              buildTitlePageHtml(baseIndexHtml, entry),
              'utf8'
            );
          }

          // Generate GitHub Pages 404 fallback marked noindex
          const notFoundHtml = baseIndexHtml.replace(
            '</head>',
            '    <meta name="robots" content="noindex" />\n  </head>'
          );
          fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(rootDir, 'index.html'),
          chickenBuddy: path.resolve(rootDir, 'chicken-buddy/index.html'),
          chickenBuddyPrivacy: path.resolve(rootDir, 'chicken-buddy/privacy-policy.html'),
          chickenBuddyTerms: path.resolve(rootDir, 'chicken-buddy/terms-and-conditions.html'),
          chickenBuddySupport: path.resolve(rootDir, 'chicken-buddy/support.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
