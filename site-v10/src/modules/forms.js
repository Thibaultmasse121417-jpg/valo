/* Formulaires qualifiés : étapes, validation, envoi (endpoint) avec repli e-mail. */
import { config } from '../config.js';

export function initForms({ gsap, reduce }) {
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const steps = [...form.querySelectorAll('[data-step]')];
    const prog = form.querySelector('[data-form-prog]');
    const status = form.querySelector('[data-form-status]');
    let cur = 0;

    // préremplissage depuis l'URL : ?offre=…  et  #rdv
    const params = new URLSearchParams(location.search);
    const offer = params.get('offre');
    const offerField = form.querySelector('[name="offre"]');
    if (offer && offerField) {
      if (offerField.tagName === 'SELECT' && ![...offerField.options].some((o) => o.value === offer)) offerField.add(new Option(offer, offer));
      offerField.value = offer;
    }

    // intentions (contact) : devis / rendez-vous / commande
    const intents = form.querySelectorAll('[name="intention"]');
    const applyIntent = () => {
      const v = form.querySelector('[name="intention"]:checked')?.value;
      form.querySelectorAll('[data-intent]').forEach((n) => {
        const on = n.dataset.intent.split(' ').includes(v);
        n.hidden = !on;
        n.querySelectorAll('input, select, textarea').forEach((i) => (i.disabled = !on));
      });
    };
    intents.forEach((i) => i.addEventListener('change', applyIntent));
    if (location.hash === '#rdv') { const r = form.querySelector('[name="intention"][value="rdv"]'); if (r) r.checked = true; }
    if (offer) { const c = form.querySelector('[name="intention"][value="commande"]'); if (c) c.checked = true; }
    if (intents.length) applyIntent();

    const show = (i) => {
      steps.forEach((s, k) => (s.hidden = k !== i));
      cur = i;
      if (prog) {
        prog.querySelectorAll('li').forEach((li, k) => { li.classList.toggle('is-on', k <= i); li.toggleAttribute('aria-current', k === i); });
      }
      if (!reduce && steps.length) gsap.fromTo(steps[i], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' });
    };
    const valid = (scope) => {
      const fields = [...scope.querySelectorAll('input, select, textarea')].filter((f) => !f.disabled);
      for (const f of fields) {
        if (!f.checkValidity()) {
          f.reportValidity();
          f.closest('.field')?.classList.add('is-err');
          return false;
        }
        f.closest('.field')?.classList.remove('is-err');
      }
      return true;
    };
    form.addEventListener('click', (e) => {
      if (e.target.closest('[data-next]')) { e.preventDefault(); if (valid(steps[cur])) show(cur + 1); }
      if (e.target.closest('[data-prev]')) { e.preventDefault(); show(cur - 1); }
    });
    if (steps.length) show(0);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!valid(form)) return;
      const data = Object.fromEntries(
        [...new FormData(form).entries()].reduce((m, [k, v]) => m.set(k, m.has(k) ? m.get(k) + ', ' + v : v), new Map()),
      );
      if (data._gotcha) return; // pot de miel anti-robots
      data._subject = `${config.brand.name} — ${form.dataset.form}`;
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      status.textContent = 'Envoi en cours…';
      try {
        const r = await fetch(config.formEndpoint, {
          method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data),
        });
        if (!r.ok) throw new Error(String(r.status));
        done(form);
      } catch {
        // repli : e-mail prérempli, rien n'est perdu
        const body = Object.entries(data).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `${k} : ${v}`).join('\n');
        status.innerHTML = `L'envoi automatique n'a pas abouti. <a class="link" href="mailto:${config.contact.email}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}">Envoyer la demande par e-mail</a>, elle est déjà rédigée.`;
        btn.disabled = false;
      }
    });
  });

  function done(form) {
    const ok = form.parentElement.querySelector('[data-form-success]');
    form.hidden = true;
    if (ok) {
      ok.hidden = false;
      if (!reduce) gsap.fromTo(ok, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' });
      ok.querySelector('h2, h3')?.focus();
    }
  }
}
