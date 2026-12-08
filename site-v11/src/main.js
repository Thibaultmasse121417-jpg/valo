import '@fontsource-variable/jost';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/aileron/400.css';
import '@fontsource/aileron/600.css';
import './style.css';
import { config } from './config.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// intro
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
$$('[data-year]').forEach((e) => (e.textContent = new Date().getFullYear()));

// page active (en-tête ivoire)
const page = document.body.dataset.page;
if (page) $$(`.sc-nav [data-nav="${page}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));

// apparitions
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach((el) => io.observe(el));

// vidéos d'ambiance : chargées à l'approche, lues seulement à l'écran
const ambient = $$('.fh video, .sc-hero video');
const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) {
    if (v.dataset.src && !v.getAttribute('src')) { v.src = v.dataset.src; v.load(); }
    const slide = v.closest('[data-slide]');
    if (!slide || slide.classList.contains('is-on')) v.play().catch(() => {});
  } else if (!v.paused) v.pause();
}), { rootMargin: '200px 0px' });
ambient.forEach((v) => { v.muted = true; vio.observe(v); });

// carrousel des films signature
$$('[data-carousel]').forEach((c) => {
  const slides = $$('[data-slide]', c);
  const caps = $$('[data-cap]', c);
  let i = 0;
  let timer;
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 9000); };
  const go = (n) => {
    slides[i].classList.remove('is-on');
    if (caps[i]) caps[i].classList.remove('is-on');
    const old = slides[i].querySelector('video');
    if (old) old.pause();
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-on');
    if (caps[i]) caps[i].classList.add('is-on');
    const v = slides[i].querySelector('video');
    if (v) {
      if (v.dataset.src && !v.getAttribute('src')) v.src = v.dataset.src;
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    restart();
  };
  $('[data-prev]', c).addEventListener('click', () => go(i - 1));
  $('[data-next]', c).addEventListener('click', () => go(i + 1));
  c.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(i - 1);
    if (e.key === 'ArrowRight') go(i + 1);
  });
  restart();
});

// lecteurs du portfolio : bouton lecture puis contrôles natifs
$$('[data-vid]').forEach((w) => {
  const v = $('video', w);
  const b = $('.sc-play', w);
  b.addEventListener('click', () => {
    $$('[data-vid] video').forEach((o) => { if (o !== v && !o.paused) o.pause(); });
    v.controls = true;
    w.classList.add('playing');
    v.play().catch(() => {});
  });
  v.addEventListener('ended', () => { w.classList.remove('playing'); v.controls = false; });
});

// menu
const menu = $('[data-menu]');
const closeMenu = () => { menu.hidden = true; document.body.style.overflow = ''; };
$$('[data-menu-open]').forEach((b) => b.addEventListener('click', () => {
  menu.hidden = false;
  document.body.style.overflow = 'hidden';
  $('[data-menu-close]', menu).focus();
}));
if (menu) $$('[data-menu-close], a', menu).forEach((b) => b.addEventListener('click', closeMenu));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) closeMenu(); });

// bouton retour en haut
const toTop = $('.totop');
if (toTop) addEventListener('scroll', () => toTop.classList.toggle('on', scrollY > innerHeight), { passive: true });

// envoi (formulaire et lettre d'information)
const send = async (data) => {
  const r = await fetch(config.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(String(r.status));
};

$$('[data-news]').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!f.reportValidity()) return;
  const ok = f.parentElement.querySelector('[data-news-ok]');
  try {
    await send({ _subject: 'Inscription lettre d’information', email: f.email.value });
    f.hidden = true;
    ok.hidden = false;
  } catch {
    ok.hidden = false;
    ok.textContent = `L'inscription n'a pas pu être envoyée. Écrivez-nous à ${config.contact.email}.`;
  }
}));

const form = $('[data-form]');
if (form) {
  const q = new URLSearchParams(location.search);
  if (q.get('offre') === 'decouverte') {
    form.demande.value = 'Recevoir mon Reel offert';
    form.offre.value = config.discovery.title;
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let first = null;
    $$('input, select, textarea', form).forEach((f) => {
      const bad = !f.checkValidity();
      const field = f.closest('.sc-field');
      if (field) field.classList.toggle('err', bad);
      if (bad && !first) first = f;
    });
    const status = $('[data-status]', form);
    if (first) { first.focus(); status.textContent = 'Merci de compléter les champs marqués d’un astérisque.'; return; }
    if (form._gotcha.value) return;
    const fd = new FormData(form);
    const data = {};
    fd.forEach((v, k) => { if (k !== '_gotcha') data[k] = v; });
    data._subject = `Demande ${data.demande} — ${data.agence}`;
    const btn = $('button[type=submit]', form);
    btn.disabled = true;
    status.textContent = 'Envoi en cours…';
    try {
      await send(data);
      form.hidden = true;
      $('[data-ok]').hidden = false;
    } catch {
      btn.disabled = false;
      const body = encodeURIComponent(Object.entries(data).map(([k, v]) => `${k} : ${v}`).join('\n'));
      const a = document.createElement('a');
      a.className = 'sc-u';
      a.href = `mailto:${config.contact.email}?subject=${encodeURIComponent(data._subject)}&body=${body}`;
      a.textContent = 'Envoyer par e-mail';
      status.textContent = "L'envoi n'a pas abouti. ";
      status.append(a, ` ou écrivez-nous à ${config.contact.email}.`);
    }
  });
}
