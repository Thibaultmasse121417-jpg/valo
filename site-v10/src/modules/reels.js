/* Bande « Bobines » : défilement horizontal épinglé (bureau), glissement natif (mobile). */
export function initReels({ gsap, ScrollTrigger, reduce }) {
  const sec = document.querySelector('[data-reels]');
  if (!sec) return;
  const vp = sec.querySelector('[data-reels-viewport]'), track = sec.querySelector('[data-reels-track]');
  const bar = sec.querySelector('[data-reels-bar]'), count = sec.querySelector('[data-reels-count]');
  const plates = [...track.querySelectorAll('.plate')];
  const total = plates.length;
  const setProg = (p) => {
    bar.style.transform = `scaleX(${Math.max(0.02, p)})`;
    count.textContent = `${String(Math.min(total, Math.floor(p * total) + 1)).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    if (reduce) return;
    const dist = () => track.scrollWidth - vp.clientWidth;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (s) => setProg(s.progress),
      },
    });
    // légère inclinaison des plaques selon la vitesse
    const skew = gsap.quickTo(plates, 'skewX', { duration: 0.6, ease: 'power3' });
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + dist(), onUpdate: (s) => skew(gsap.utils.clamp(-4, 4, s.getVelocity() / -600)) });
    return () => tw.kill();
  });
  mm.add('(max-width: 899px)', () => {
    const on = () => setProg(vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth));
    vp.addEventListener('scroll', on, { passive: true });
    return () => vp.removeEventListener('scroll', on);
  });
}
