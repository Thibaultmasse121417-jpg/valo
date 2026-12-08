/* Méthode : timeline de montage, tête de lecture pilotée par le défilement. */
import { fmtTC } from '../utils.js';
export function initTimeline({ gsap, ScrollTrigger, reduce }) {
  const sec = document.querySelector('[data-method]');
  const tl = document.querySelector('[data-tl]');
  if (!tl) return;
  const head = tl.querySelector('[data-tl-head]'), tcEl = tl.querySelector('[data-tl-tc]');
  const panels = [...tl.querySelectorAll('[data-tl-panel]')];
  const clips = [...tl.querySelectorAll('.c')];
  let cur = -1;
  const setStep = (i) => {
    if (i === cur) return;
    cur = i;
    panels.forEach((p, k) => p.classList.toggle('is-on', k === i));
  };
  const update = (p) => {
    head.style.left = p * 100 + '%';
    tcEl.textContent = fmtTC(p * 32);
    setStep(Math.min(panels.length - 1, Math.floor(p * panels.length * 0.999)));
    clips.forEach((c) => {
      const x = parseFloat(c.style.getPropertyValue('--x')) / 100;
      c.classList.toggle('is-past', p >= x);
    });
  };
  update(0);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    if (reduce || !sec) { update(1); setStep(0); return; }
    const st = ScrollTrigger.create({
      trigger: sec, start: 'top top', end: '+=260%', pin: sec.querySelector('[data-method-pin]'), scrub: true,
      onUpdate: (s) => update(s.progress),
    });
    return () => st.kill();
  });
  mm.add('(max-width: 899px)', () => {
    panels.forEach((p) => p.classList.add('is-on'));
    cur = -2;
    const st = ScrollTrigger.create({ trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: true, onUpdate: (s) => {
      head.style.left = s.progress * 100 + '%'; tcEl.textContent = fmtTC(s.progress * 32);
    } });
    return () => st.kill();
  });
}
