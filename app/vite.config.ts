import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { noscriptPage } from './scripts/noscript';

/** Preload the heading and body fonts, whose file names are hashed at build time. */
function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((f) => /(fraunces-latin-opsz|instrument-sans-latin-wght).*\.woff2$/.test(f))
          .map((f) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              crossorigin: '',
              href: (process.env.VITE_BASE ?? '/') + f,
            },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

function noscript(): Plugin {
  return {
    name: 'noscript-page',
    transformIndexHtml(html) {
      const sizes = JSON.parse(readFileSync('src/data/downloads.generated.json', 'utf8')) as Record<
        string,
        { bytes: number }
      >;
      const page = noscriptPage(process.env.VITE_BASE ?? '/', sizes);
      // Also shown if the script loads badly or never runs: #root is still empty a moment after load.
      const rescue =
        "addEventListener('load',function(){setTimeout(function(){var r=document.getElementById('root');if(!r.children.length)r.append(document.getElementById('plain').content.cloneNode(true))},3000)})";
      return html.replace(
        '<div id="root"></div>',
        `<div id="root"></div>\n    <noscript>${page}</noscript>\n    <template id="plain">${page}</template>\n    <script>${rescue}</script>`,
      );
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss(), preloadFonts(), noscript()],
  test: { environment: 'jsdom', include: ['tests/**/*.test.{ts,tsx}'] },
});
