import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { config, fmtPrice } from './src/config.js';
import { films } from './src/films.js';
import { renderBlocks } from './src/blocks.js';

const root = import.meta.dirname;
const pages = ['index', 'realisations', 'offres', 'methode', 'demo', 'contact', 'mentions-legales'];

/** Petit moteur de gabarits :
 *   <!-- @include header -->      → src/partials/header.html
 *   {{ brand.name }}              → valeur de src/config.js
 *   {{ price:services.0 }}        → prix formaté
 *   <!-- @list discovery.conditions <li>$</li> -->  → une ligne par élément
 */
function get(path) {
  return path.split('.').reduce((o, k) => (o == null ? o : o[k]), { ...config, films });
}
function render(html, depth = 0) {
  html = html.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) =>
    depth > 4 ? '' : render(readFileSync(resolve(root, 'src/partials', name + '.html'), 'utf8'), depth + 1));
  html = renderBlocks(html);
  html = html.replace(/<!--\s*@list\s+([\w.]+)\s+([\s\S]*?)-->/g, (_, path, tpl) =>
    (get(path) || []).map((v) => tpl.trim().replaceAll('$', v)).join('\n'));
  html = html.replace(/<!--\s*@if\s+([\w.]+)\s*-->([\s\S]*?)<!--\s*@endif\s*-->/g, (_, path, body) =>
    get(path) ? body : '');
  html = html.replace(/\{\{\s*price:([\w.]+)\s*\}\}/g, (_, p) => fmtPrice(get(p)));
  html = html.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, p) => {
    const v = get(p);
    if (v == null) throw new Error(`Valeur de configuration absente : ${p}`);
    return String(v);
  });
  return html;
}

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'estalia-templates',
      transformIndexHtml: { order: 'pre', handler: (html) => render(html) },
      handleHotUpdate({ file, server }) {
        if (file.includes('/partials/') || file.endsWith('config.js')) server.ws.send({ type: 'full-reload' });
      },
    },
  ],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)])) },
  },
});
