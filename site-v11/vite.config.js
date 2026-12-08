import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { config, fmt } from './src/config.js';

const get = (p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), config);
const blocks = {
  servicesRows: () => config.services.map((s) => `
      <div class="ofr-row reveal">
        <div class="ofr-row__name">${s.name}</div>
        <div class="ofr-row__txt"><p>${s.text}</p><span>${s.meta}</span></div>
        <div class="ofr-row__price"><small>DÈS</small> ${fmt(s.price)} <small>HT</small></div>
      </div>`).join(''),
  packs: () => config.packs.map((p) => `
      <article class="card reveal">
        <div class="card__media"><video muted loop playsinline autoplay preload="metadata" poster="./media/${p.media}.jpg" src="./media/${p.media}.mp4"></video></div>
        <h3 class="card__t">${p.name}</h3>
        <p class="card__s">${p.text}</p>
        <p class="card__p">${fmt(p.price)} HT</p>
      </article>`).join(''),
  monthly: () => config.monthly.map((m) => `
      <div class="mo reveal"><h3>${m.name}</h3><p class="mo__p">${fmt(m.price)}<small> HT / MOIS</small></p><p class="mo__t">${m.text}</p></div>`).join(''),
  conditions: () => config.discovery.conditions.map((c) => `<li>${c}</li>`).join(''),
  offerOptions: () => ['<option value="">Choisir…</option>']
    .concat(config.services.map((s) => `<option>${s.name}</option>`))
    .concat(config.packs.map((p) => `<option>${p.name}</option>`))
    .concat(config.monthly.map((m) => `<option>Formule ${m.name}</option>`))
    .concat([`<option>${config.discovery.title}</option>`]).join(''),
};
function render(html, depth = 0) {
  html = html.replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, n) => render(readFileSync(resolve('src/partials', n + '.html'), 'utf8'), depth + 1));
  html = html.replace(/<!--\s*@block\s+(\w+)\s*-->/g, (_, n) => blocks[n]());
  html = html.replace(/<!--\s*@if\s+([\w.]+)\s*-->([\s\S]*?)<!--\s*@endif\s*-->/g, (_, p, b) => (get(p) ? b : ''));
  html = html.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => { const v = get(p); if (v == null) throw new Error('config manquante : ' + p); return v; });
  return html;
}
const pages = ['index', 'realisations', 'offres', 'contact', 'mentions-legales'];
export default defineConfig({
  base: './',
  plugins: [{ name: 'tpl', transformIndexHtml: { order: 'pre', handler: (h) => render(h) } }],
  build: { assetsInlineLimit: 0, rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, resolve(p + '.html')])) } },
});
