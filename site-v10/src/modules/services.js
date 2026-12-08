/* Liste des prestations : aperçu vidéo qui suit le pointeur (bureau). */
export function initServices({ gsap, fine, reduce }) {
  const list = document.querySelector('[data-svc]');
  const prev = document.querySelector('[data-svc-preview]');
  if (!list || !prev || !fine || reduce) return;
  const v = prev.querySelector('video');
  const xTo = gsap.quickTo(prev, 'x', { duration: 0.6, ease: 'power3' });
  const yTo = gsap.quickTo(prev, 'y', { duration: 0.6, ease: 'power3' });
  const rTo = gsap.quickTo(prev, 'rotation', { duration: 0.8, ease: 'power3' });
  let lastX = 0;
  list.addEventListener('pointermove', (e) => {
    xTo(e.clientX); yTo(e.clientY);
    rTo(gsap.utils.clamp(-6, 6, (e.clientX - lastX) * 0.4)); lastX = e.clientX;
  });
  list.querySelectorAll('.svc__row').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      if (v.dataset.src !== row.dataset.svcMedia) {
        v.dataset.src = row.dataset.svcMedia; v.src = row.dataset.svcMedia; v.poster = row.dataset.svcPoster;
      }
      v.play().catch(() => {});
      prev.classList.add('is-on');
    });
  });
  list.addEventListener('mouseleave', () => { prev.classList.remove('is-on'); v.pause(); });
}
