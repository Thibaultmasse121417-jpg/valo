import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/dm-mono/400.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

import { initPlayer } from './modules/player.js';
import { initCompare } from './modules/compare.js';
import { initReels } from './modules/reels.js';
import { initTimeline } from './modules/timeline.js';
import { initServices } from './modules/services.js';
import { initPricing } from './modules/pricing.js';
import { initForms } from './modules/forms.js';
import { initWorks } from './modules/works.js';
import { fmtTC } from './utils.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ------------------------------------------------------------------ défilement */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
window.__lenis = lenis;
export const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { offset: -40 }) : document.querySelector(target)?.scrollIntoView());

$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) { e.preventDefault(); scrollTo(id); }
  }),
);
$$('[data-top]').forEach((b) => b.addEventListener('click', () => (lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0))));
$$('[data-year]').forEach((n) => (n.textContent = new Date().getFullYear()));

/* ------------------------------------------------------------------ rideau (transitions de page) */
const curtain = $('.curtain');
function openCurtain() {
  document.documentElement.classList.remove('curtain-in');
  sessionStorage.removeItem('curtain');
  if (!curtain) return;
  const [a, b] = curtain.children;
  gsap.set(curtain, { autoAlpha: 1 });
  gsap.fromTo([a, b], { scaleY: 1 }, { scaleY: 0, duration: 1.1, ease: 'expo.inOut', stagger: 0, onComplete: () => gsap.set(curtain, { autoAlpha: 0 }) });
}
if (document.documentElement.classList.contains('curtain-in')) openCurtain();
else gsap.set(curtain, { autoAlpha: 0 });

if (!reduce) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return;
    e.preventDefault();
    const [t, b] = curtain.children;
    gsap.set(curtain, { autoAlpha: 1 });
    gsap.fromTo([t, b], { scaleY: 0 }, {
      scaleY: 1, duration: 0.7, ease: 'expo.inOut',
      onComplete: () => { sessionStorage.setItem('curtain', '1'); location.href = url.href; },
    });
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(curtain, { autoAlpha: 0 }); });
}

/* ------------------------------------------------------------------ en-tête */
const hd = $('[data-hd]');
const page = document.body.dataset.page;
$$(`[data-nav="${page}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
let lastY = 0;
function onScroll() {
  const y = window.scrollY;
  hd.classList.toggle('is-solid', y > 40);
  hd.classList.toggle('is-hidden', y > 400 && y > lastY && !document.body.classList.contains('menu-open'));
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Timecode indexé sur le défilement : la page se lit comme une bobine (25 i/s)
const tc = $('[data-tc]');
if (tc) {
  const upd = () => { tc.textContent = fmtTC(window.scrollY / 40); };
  window.addEventListener('scroll', upd, { passive: true }); upd();
}

/* ------------------------------------------------------------------ menu */
const menu = $('[data-menu]');
const openBtn = $('[data-menu-open]');
function setMenu(open) {
  if (open) {
    menu.hidden = false;
    document.body.classList.add('menu-open');
    lenis?.stop();
    gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' });
    gsap.fromTo($$('.menu__nav a', menu), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.25 });
    $('[data-menu-close]', menu).focus();
  } else {
    gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'expo.inOut', onComplete: () => { menu.hidden = true; } });
    document.body.classList.remove('menu-open');
    lenis?.start();
    openBtn.focus();
  }
  openBtn.setAttribute('aria-expanded', String(open));
}
openBtn?.addEventListener('click', () => setMenu(true));
$('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

/* ------------------------------------------------------------------ barre mobile */
const mbar = $('[data-mbar]');
if (mbar) {
  const hero = $('[data-hero]') || $('.phead');
  ScrollTrigger.create({
    trigger: document.body, start: () => (hero ? hero.offsetHeight * 0.6 : 300) + ' top', end: 'max',
    onToggle: (s) => mbar.classList.toggle('is-on', s.isActive),
  });
  const ft = $('.ft__cta');
  if (ft) ScrollTrigger.create({ trigger: ft, start: 'top bottom', onToggle: (s) => mbar.classList.toggle('is-off', s.isActive) });
}

/* ------------------------------------------------------------------ vidéos paresseuses */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      if (!v.dataset.loaded) {
        $$('source[data-src]', v).forEach((s) => (s.src = s.dataset.src));
        v.load(); v.dataset.loaded = '1';
      }
      if (v.autoplay || !v.hasAttribute('data-hover-play') || !fine) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }),
  { rootMargin: '200px 0px' },
);
$$('video[data-lazy-video]').forEach((v) => io.observe(v));
if (fine) {
  $$('[data-hover-play]').forEach((v) => {
    const host = v.closest('button, a, article') || v;
    host.addEventListener('mouseenter', () => v.dataset.loaded && v.play().catch(() => {}));
    host.addEventListener('mouseleave', () => v.pause());
  });
}

/* ------------------------------------------------------------------ curseur « Lire » */
const cur = $('[data-cursor]');
if (cur && fine && !reduce) {
  const xTo = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' });
  const yTo = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
  document.addEventListener('pointerover', (e) => cur.classList.toggle('is-on', !!e.target.closest('[data-cursor-play]')));
}

/* ------------------------------------------------------------------ hero */
function heroIntro() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const t = $('[data-bar-t]', hero), b = $('[data-bar-b]', hero);
  const lines = $$('.hero__title .line-mask > span', hero);
  const side = $('[data-hero-side]', hero);
  if (reduce) return;
  const tl = gsap.timeline({ delay: document.documentElement.classList.contains('curtain-in') ? 0.5 : 0.15 });
  tl.fromTo([t, b], { height: '50.5%' }, { height: 'var(--bar)', duration: 1.6, ease: 'expo.inOut' })
    .fromTo('.hero__video', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0.2)
    .from(lines, { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.09 }, 0.95)
    .from(side, { opacity: 0, y: 24, duration: 1, ease: 'expo.out' }, 1.35)
    .from('.hero__bar span, .hero__credit', { opacity: 0, duration: 0.8 }, 1.4);
  // en quittant le hero : la vidéo recule et le cadre se resserre
  gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__copy', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: '35% top', end: 'bottom top', scrub: true } });
}

/* ------------------------------------------------------------------ révélations */
function reveals() {
  if (reduce) { $$('[data-reveal]').forEach((n) => n.classList.add('is-in')); return; }
  // titres : ligne par ligne
  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 108, duration: 1.25, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      }),
    });
  });
  // paragraphe manifeste : les mots s'allument au défilement
  $$('[data-words]').forEach((el) => {
    const s = SplitText.create(el, { type: 'words' });
    gsap.fromTo(s.words, { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
    });
  });
  $$('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onStart: () => el.classList.add('is-in'),
    });
  });
  // pied de page : le mot-symbole se compose en entrant
  const word = $('.ft__word span');
  if (word) gsap.from(word, { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: word, start: 'top 95%', once: true } });
}

/* ------------------------------------------------------------------ FAQ (animation d'ouverture) */
$$('[data-faq] details').forEach((d) => {
  const sum = $('summary', d), body = $('.body', d);
  sum.addEventListener('click', (e) => {
    if (reduce) return;
    e.preventDefault();
    if (d.open) {
      gsap.to(body, { height: 0, opacity: 0, duration: 0.5, ease: 'expo.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'all' }); ScrollTrigger.refresh(); } });
      d.classList.remove('is-open');
    } else {
      d.open = true; d.classList.add('is-open');
      gsap.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.7, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
    }
  });
});

/* ------------------------------------------------------------------ init */
const ctx = { gsap, ScrollTrigger, reduce, fine, lenis };
document.fonts.ready.then(() => {
  heroIntro();
  initPlayer(ctx);
  initCompare(ctx);
  initReels(ctx);
  initTimeline(ctx);
  initServices(ctx);
  initPricing(ctx);
  initForms(ctx);
  initWorks(ctx);
  reveals();
  ScrollTrigger.refresh();
});
window.addEventListener('load', () => ScrollTrigger.refresh());
