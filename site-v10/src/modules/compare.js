/* Volet avant / après : deux vidéos synchronisées, séparateur déplaçable. */
export function initCompare({ gsap, ScrollTrigger, reduce }) {
  const box = document.querySelector('[data-compare]');
  if (!box) return;
  const a = box.querySelector('[data-compare-a]'), b = box.querySelector('[data-compare-b]');
  const clip = box.querySelector('[data-compare-clip]'), handle = box.querySelector('[data-compare-handle]');
  let pos = 50;
  const set = (p) => {
    pos = Math.max(0, Math.min(100, p));
    box.style.setProperty('--pos', pos + '%');
    handle.setAttribute('aria-valuenow', Math.round(pos));
  };
  set(50);
  const fromX = (x) => { const r = box.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); };
  box.addEventListener('pointerdown', (e) => {
    fromX(e.clientX); box.setPointerCapture(e.pointerId); box.classList.add('is-drag');
    const mv = (ev) => fromX(ev.clientX);
    box.addEventListener('pointermove', mv);
    box.addEventListener('pointerup', () => { box.removeEventListener('pointermove', mv); box.classList.remove('is-drag'); }, { once: true });
  });
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') set(pos - 4);
    if (e.key === 'ArrowRight') set(pos + 4);
  });
  // lecture synchronisée quand le volet est visible
  const sync = () => { if (Math.abs(a.currentTime - b.currentTime) > 0.08) b.currentTime = a.currentTime; };
  a.addEventListener('timeupdate', sync);
  ScrollTrigger.create({
    trigger: box, start: 'top 85%', end: 'bottom 10%',
    onToggle: (s) => { if (s.isActive) { a.play().catch(() => {}); b.play().catch(() => {}); } else { a.pause(); b.pause(); } },
  });
  // petite démonstration du geste à la première apparition
  if (!reduce) {
    const o = { p: 50 };
    gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 70%', once: true } })
      .to(o, { p: 22, duration: 1.1, ease: 'power3.inOut', onUpdate: () => set(o.p) })
      .to(o, { p: 72, duration: 1.4, ease: 'power3.inOut', onUpdate: () => set(o.p) })
      .to(o, { p: 50, duration: 1, ease: 'power3.inOut', onUpdate: () => set(o.p) });
  }
}
