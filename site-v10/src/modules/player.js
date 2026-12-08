/* Lecteur plein écran sur mesure : bandes cinéma, piste, timecode, clavier. */
export function initPlayer({ gsap, lenis, reduce }) {
  const el = document.querySelector('[data-player]');
  if (!el) return;
  const v = el.querySelector('video');
  const q = (s) => el.querySelector(s);
  const play = q('[data-p-play]'), time = q('[data-p-time]'), dur = q('[data-p-dur]');
  const track = q('[data-p-track]'), fill = q('[data-p-fill]');
  const fmt = (s) => (isFinite(s) ? `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '00:00');
  let opener = null;

  function open(btn) {
    opener = btn;
    const d = btn.dataset;
    q('[data-p-title]').textContent = d.playTitle || '';
    q('[data-p-kind]').textContent = d.playKind || '';
    q('[data-p-ratio]').textContent = d.playRatio || '';
    q('[data-p-note]').textContent = d.playNote || '';
    el.dataset.ratio = (d.playRatio || '').replace(/[,:.]/g, '-');
    v.src = `./media/${d.play}.mp4`;
    v.poster = `./media/${d.play}.jpg`;
    el.hidden = false;
    document.body.classList.add('player-open');
    lenis?.stop();
    if (!reduce) gsap.fromTo(el, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 0.9, ease: 'expo.inOut' });
    v.play().catch(() => {});
    q('[data-p-close]').focus();
  }
  function close() {
    v.pause();
    const done = () => { el.hidden = true; v.removeAttribute('src'); v.load(); };
    if (reduce) done(); else gsap.to(el, { clipPath: 'inset(50% 0 50% 0)', duration: 0.6, ease: 'expo.inOut', onComplete: done });
    document.body.classList.remove('player-open');
    lenis?.start();
    opener?.focus();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play]');
    if (b) { e.preventDefault(); open(b); }
  });
  q('[data-p-close]').addEventListener('click', close);
  const toggle = () => (v.paused ? v.play() : v.pause());
  play.addEventListener('click', toggle);
  q('.player__stage').addEventListener('click', toggle);
  v.addEventListener('play', () => { play.textContent = 'Pause'; el.classList.remove('is-paused'); });
  v.addEventListener('pause', () => { play.textContent = 'Lecture'; el.classList.add('is-paused'); });
  v.addEventListener('loadedmetadata', () => (dur.textContent = fmt(v.duration)));
  v.addEventListener('timeupdate', () => {
    const p = v.duration ? v.currentTime / v.duration : 0;
    fill.style.transform = `scaleX(${p})`;
    time.textContent = fmt(v.currentTime);
    track.setAttribute('aria-valuenow', Math.round(p * 100));
  });
  v.addEventListener('ended', () => { v.currentTime = 0; v.play(); });
  const seek = (x) => { const r = track.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (x - r.left) / r.width)) * (v.duration || 0); };
  track.addEventListener('pointerdown', (e) => {
    seek(e.clientX); track.setPointerCapture(e.pointerId);
    const mv = (ev) => seek(ev.clientX);
    track.addEventListener('pointermove', mv);
    track.addEventListener('pointerup', () => track.removeEventListener('pointermove', mv), { once: true });
  });
  q('[data-p-fs]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen?.() || v.webkitEnterFullscreen?.());
  });
  document.addEventListener('keydown', (e) => {
    if (el.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
    if (e.key === 'ArrowRight') v.currentTime += 5;
    if (e.key === 'ArrowLeft') v.currentTime -= 5;
  });
}
