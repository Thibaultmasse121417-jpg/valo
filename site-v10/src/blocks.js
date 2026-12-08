/* Blocs HTML générés au build (voir vite.config.js) à partir de config.js et films.js. */
import { config, fmtPrice } from './config.js';
import { films, byCat } from './films.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const note = (f) => `Démonstration montée par ${config.brand.name} · ${f.credits}`;
const playAttrs = (f) =>
  `data-play="${f.slug}" data-play-title="${esc(f.title)}" data-play-kind="${esc(f.kind)}" data-play-ratio="${esc(f.ratio)}" data-play-note="${esc(note(f))}"`;

function strip() {
  return films
    .map(
      (f, i) => `
    <button class="plate plate--${f.orient}" type="button" ${playAttrs(f)} data-cursor-play>
      <span class="plate__frame">
        <video muted loop playsinline preload="none" poster="./media/${f.slug}.jpg" data-lazy-video data-hover-play>
          <source data-src="./media/${f.slug}-sm.mp4" type="video/mp4" />
        </video>
      </span>
      <span class="plate__meta">
        <span class="mono tally">${pad(i + 1)}</span>
        <span class="plate__title it">${esc(f.title)}</span>
        <span class="mono dim">${esc(f.kind)} · ${esc(f.ratio)}</span>
      </span>
    </button>`,
    )
    .join('');
}

function grid() {
  const filters = Object.entries(byCat)
    .filter(([k]) => k === 'all' || films.some((f) => f.cat === k))
    .map(([k, v], i) => `<button type="button" class="filter${i === 0 ? ' is-on' : ''}" data-filter="${k}">${v}</button>`)
    .join('');
  const items = films
    .map(
      (f, i) => `
    <article class="work work--${f.orient}" data-cat="${f.cat}" data-reveal="up">
      <button class="work__frame" type="button" ${playAttrs(f)} data-cursor-play aria-label="Lire ${esc(f.title)}">
        <video muted loop playsinline preload="none" poster="./media/${f.slug}.jpg" data-lazy-video data-hover-play>
          <source data-src="./media/${f.slug}-sm.mp4" type="video/mp4" />
        </video>
        <span class="work__ratio mono">${esc(f.ratio)}</span>
      </button>
      <div class="work__sheet">
        <p class="mono"><span class="tally">${pad(i + 1)}</span> &nbsp;${esc(f.kind)}</p>
        <h2 class="d-2">${esc(f.title)}</h2>
        <p class="body">${esc(f.pitch)}</p>
        <dl class="work__dl">
          <div><dt class="cred dim">Idéal pour</dt><dd>${esc(f.bestFor)}</dd></div>
          <div><dt class="cred dim">Crédits</dt><dd>Post-production ${config.brand.name} · ${esc(f.credits)}</dd></div>
        </dl>
      </div>
    </article>`,
    )
    .join('');
  return `<div class="filters" role="toolbar" aria-label="Filtrer les réalisations">${filters}</div><div class="works">${items}</div>`;
}

function servicesList() {
  return `<ol class="svc" data-svc>${config.services
    .map(
      (s, i) => `
    <li class="svc__row" data-svc-media="./media/${s.media}-sm.mp4" data-svc-poster="./media/${s.media}.jpg">
      <a href="./offres.html#${s.id}">
        <span class="mono tally">${pad(i + 1)}</span>
        <span class="svc__name d-2">${esc(s.name)}</span>
        <span class="svc__txt body">${esc(s.text)}</span>
        <span class="svc__fmt mono dim">${esc(s.duration)}<br />${esc(s.formats)}</span>
        <span class="arr">→</span>
      </a>
    </li>`,
    )
    .join('')}</ol><div class="svc__preview" aria-hidden="true" data-svc-preview><video muted loop playsinline preload="none"></video></div>`;
}

function servicesDetail() {
  return config.services
    .map(
      (s, i) => `
    <article class="sd" id="${s.id}" data-reveal="up">
      <button class="sd__media" type="button" ${playAttrs(films.find((f) => f.slug === s.media))} data-cursor-play aria-label="Voir l'exemple ${esc(s.name)}">
        <video muted loop playsinline preload="none" poster="./media/${s.media}.jpg" data-lazy-video data-hover-play>
          <source data-src="./media/${s.media}-sm.mp4" type="video/mp4" />
        </video>
      </button>
      <div class="sd__body">
        <p class="mono"><span class="tally">${pad(i + 1)}</span> &nbsp;${esc(s.duration)} · ${esc(s.formats)}</p>
        <h3 class="d-2">${esc(s.name)}</h3>
        <p class="body">${esc(s.text)}</p>
        <ul class="sd__list">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        <p class="sd__price"><span class="cred dim">À l'unité</span> <span class="serif">${fmtPrice(s.price)}</span> <span class="cred dim">HT</span>
        <span class="cred dim sd__units">· ${s.units} unité${s.units > 1 ? 's' : ''} en formule mensuelle</span></p>
      </div>
    </article>`,
    )
    .join('');
}

function priceUnit() {
  return `<div class="tariff">${config.services
    .map(
      (s) => `<div class="tariff__row"><span class="d-3">${esc(s.name)}</span><span class="mono dim">${esc(s.duration)} · ${esc(s.formats)}</span><span class="tariff__p serif">${fmtPrice(s.price)}</span></div>`,
    )
    .join('')}</div>`;
}

function pricePacks() {
  return `<div class="offers">${config.packs
    .map(
      (p, i) => `<article class="offer"><p class="mono tally">${['I', 'II', 'III'][i] || i + 1}</p><h3 class="d-2">${esc(p.name)}</h3><p class="body">${esc(p.text)}</p><ul>${p.items
        .map((x) => `<li>${esc(x)}</li>`)
        .join('')}</ul><p class="offer__p"><span class="serif">${fmtPrice(p.price)}</span> <span class="cred dim">HT</span></p><a class="btn" href="./contact.html?offre=${encodeURIComponent(p.name)}"><span>Choisir ce pack</span><span class="arr">→</span></a></article>`,
    )
    .join('')}</div>`;
}

function priceMonthly() {
  return `<div class="offers">${config.monthly
    .map(
      (p, i) => `<article class="offer"><p class="mono tally">${['I', 'II', 'III'][i] || i + 1}</p><h3 class="d-2">${esc(p.name)}</h3><p class="body">${esc(p.text)}</p><ul><li>${p.units} unités de production par mois</li><li>soit ${fmtPrice(Math.round(p.price / p.units))} HT l'unité</li><li>${config.revisions.monthly} séries de retouches par vidéo</li><li>Charte de marque enregistrée</li></ul><p class="offer__p"><span class="serif">${fmtPrice(p.price)}</span> <span class="cred dim">HT / mois</span></p><a class="btn" href="./contact.html?offre=${encodeURIComponent('Mensuel ' + p.name)}"><span>Démarrer ${esc(p.name)}</span><span class="arr">→</span></a></article>`,
    )
    .join('')}</div>`;
}

function offerOptions() {
  const og = (label, arr) => `<optgroup label="${label}">${arr.map((n) => `<option>${esc(n)}</option>`).join('')}</optgroup>`;
  return '<option value="">Je ne sais pas encore</option>' +
    og("À l'unité", config.services.map((s) => s.name)) +
    og('Packs', config.packs.map((p) => p.name)) +
    og('Mensuel', config.monthly.map((p) => 'Mensuel ' + p.name));
}

const blocks = {
  'services options': offerOptions,
  'films strip': strip,
  'films grid': grid,
  'services list': servicesList,
  'services detail': servicesDetail,
  'pricing unit': priceUnit,
  'pricing packs': pricePacks,
  'pricing monthly': priceMonthly,
};

export function renderBlocks(html) {
  return html.replace(/<!--\s*@(films|services|pricing)\s+(\w+)\s*-->/g, (m, a, b) => {
    const fn = blocks[`${a} ${b}`];
    if (!fn) throw new Error('Bloc inconnu : ' + m);
    return fn();
  });
}
