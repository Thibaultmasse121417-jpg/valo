/* Offres : onglets de formules et calculateur (valeurs lues dans config.js). */
import { config, fmtPrice } from '../config.js';

export function initPricing({ gsap, reduce }) {
  // onglets
  document.querySelectorAll('[data-tabs]').forEach((box) => {
    const tabs = [...box.querySelectorAll('[role="tab"]')];
    const panes = [...box.querySelectorAll('[role="tabpanel"]')];
    const show = (i, focus) => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      panes.forEach((p, k) => (p.hidden = k !== i));
      if (focus) tabs[i].focus();
      if (!reduce) gsap.fromTo(panes[i].children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.06 });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') show((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') show((i - 1 + tabs.length) % tabs.length, true);
      });
    });
    const hash = location.hash.slice(1);
    const idx = panes.findIndex((p) => p.dataset.anchor === hash);
    show(idx >= 0 ? idx : 0);
  });

  // calculateur
  const calc = document.querySelector('[data-calc]');
  if (!calc) return;
  const range = calc.querySelector('[data-calc-biens]');
  const out = (k) => calc.querySelector(`[data-calc-${k}]`);
  const svc = Object.fromEntries(config.services.map((s) => [s.id, s]));
  const run = () => {
    const biens = +range.value;
    out('biens-v').textContent = biens;
    const chosen = [...calc.querySelectorAll('[data-calc-fmt]:checked')].map((c) => svc[c.value]).filter(Boolean);
    const perBienPrice = chosen.reduce((a, s) => a + s.price, 0);
    const perBienUnits = chosen.reduce((a, s) => a + s.units, 0);
    const unitTotal = perBienPrice * biens;
    const units = perBienUnits * biens;
    out('units').textContent = units;
    out('unit').textContent = unitTotal ? fmtPrice(unitTotal) + ' / mois' : '—';
    const plan = config.monthly.find((p) => p.units >= units);
    if (!units) {
      out('plan').textContent = '—'; out('plan-name').textContent = 'Choisissez au moins un format'; out('save').textContent = '—';
      return;
    }
    if (!plan) {
      out('plan').textContent = 'Sur devis';
      out('plan-name').textContent = `Au-delà de ${config.monthly.at(-1).units} unités : formule sur mesure`;
      out('save').textContent = '—';
      return;
    }
    out('plan').textContent = fmtPrice(plan.price) + ' / mois';
    out('plan-name').textContent = `Formule ${plan.name} · ${plan.units} unités`;
    const diff = (unitTotal - plan.price) * 12;
    out('save').textContent = diff > 0 ? fmtPrice(diff) : 'L’unité reste plus avantageuse';
    calc.querySelector('[data-calc-cta]').href = `./contact.html?offre=${encodeURIComponent('Mensuel ' + plan.name)}`;
  };
  calc.addEventListener('input', run);
  run();
}
