import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const BASE = '/arthurs-world/';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
}

/**
 * `virtual:asset-manifest` — every picture, story recording and video the
 * offline download needs. Generated from public/, so it can never go stale.
 */
function assetManifest() {
  const id = 'virtual:asset-manifest';
  return {
    name: 'arthur-asset-manifest',
    resolveId: source => (source === id ? `\0${id}` : null),
    load(loadedId) {
      if (loadedId !== `\0${id}`) return null;
      const urls = walk('public')
        .filter(f => /\.(webp|mp3|mp4|json)$/.test(f))
        .map(f => BASE + relative('public', f).split(sep).join('/'))
        .sort();
      return `export default ${JSON.stringify(urls)};`;
    },
  };
}

/**
 * public/images holds 1.1 GB of PNG masters next to the WebP files the app
 * really uses. Leave the masters out of the build: GitHub Pages caps a site at
 * 1 GB. The build fails if the code still points at one of them.
 */
function dropPngMasters() {
  return {
    name: 'arthur-drop-png-masters',
    apply: 'build',
    closeBundle: {
      order: 'pre',
      handler() {
        const code = walk('src').filter(f => /\.jsx?$/.test(f)).map(f => readFileSync(f, 'utf8')).join('\n');
        const used = code.match(/(\/images\/|\$\{IMG\}\/)[^'"`]*\.png/g);
        if (used) this.error(`These still load PNG masters, use .webp instead: ${used.join(', ')}`);
        walk('dist/images').filter(f => f.endsWith('.png')).forEach(f => rmSync(f));
      },
    },
  };
}

const keep = { maxAgeSeconds: 365 * 24 * 60 * 60 };

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    assetManifest(),
    dropPngMasters(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        id: BASE,
        name: "Arthur's World",
        short_name: "Arthur's World",
        description: 'A magical world of games, stories, and music for little ones.',
        lang: 'en-GB',
        categories: ['kids', 'education', 'games'],
        theme_color: '#8fd0ee',
        background_color: '#fdf0d5',
        display: 'standalone',
        orientation: 'any',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,ico,woff2}', '*.png', 'assets/characters/arthur-bear/*.webp'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        // Limits sit above the real file counts, so "Download for offline"
        // keeps everything instead of silently evicting the first stories.
        runtimeCaching: [
          {
            urlPattern: /\/images\/.*\.webp$|\/videos\/.*\.webp$|\/assets\/.*\.(?:webp|json)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images',
              expiration: { maxEntries: 1500, ...keep },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            // Safari plays media with Range requests: without rangeRequests a
            // cached song or video will not play offline.
            urlPattern: /\.mp3$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio',
              rangeRequests: true,
              expiration: { maxEntries: 600, ...keep },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            urlPattern: /\.mp4$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'videos',
              rangeRequests: true,
              expiration: { maxEntries: 40, ...keep },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
});
