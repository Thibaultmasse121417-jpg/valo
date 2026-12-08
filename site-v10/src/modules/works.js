/* Réalisations : filtres par usage. */
export function initWorks({ gsap, ScrollTrigger, reduce }) {
  const bar = document.querySelector('.filters');
  if (!bar) return;
  const items = [...document.querySelectorAll('.work')];
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    bar.querySelectorAll('.filter').forEach((x) => x.classList.toggle('is-on', x === b));
    const k = b.dataset.filter;
    const show = items.filter((i) => k === 'all' || i.dataset.cat === k);
    items.forEach((i) => { i.hidden = !show.includes(i); });
    if (!reduce) gsap.fromTo(show, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 });
    ScrollTrigger.refresh();
  });
}
