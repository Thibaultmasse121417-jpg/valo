/* ESTALIA — interactions : langue, navigation, vidéo, tarifs, calculateur, formulaires, animations. */
(function () {
  "use strict";
  var C = window.ESTALIA_CONFIG || {};
  var DICT = window.ESTALIA_I18N || { fr: {}, en: {} };
  var PLANS = window.ESTALIA_PLANS || {};
  var page = document.body.getAttribute("data-page") || "";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }

  /* ---------- Langue ---------- */
  var nodes = $$("[data-i18n]");
  nodes.forEach(function (n) {
    var k = n.getAttribute("data-i18n");
    if (!(k in DICT.fr)) DICT.fr[k] = n.innerHTML;
  });
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") || store.get("estalia-lang") ||
    ((navigator.language || "fr").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  if (lang !== "fr" && lang !== "en") lang = "fr";
  var currency = store.get("estalia-cur") || (lang === "fr" ? "EUR" : "USD");
  var tab = "subs";

  function t(k) { return (DICT[lang] && DICT[lang][k]) || DICT.fr[k] || k; }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }
  function fmt(n, cur) {
    try {
      return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : ((cur || currency) === "USD" ? "en-US" : "en-GB"), { style: "currency", currency: cur || currency, maximumFractionDigits: 0 }).format(n);
    } catch (e) { return n + " " + (cur || currency); }
  }

  var TITLES = {
    home: ["ESTALIA — Films immobiliers haut de gamme, sans tournage", "ESTALIA — Luxury real estate films, no shoot"],
    wl: ["ESTALIA — Montage vidéo immobilier en marque blanche", "ESTALIA — White-label real estate video editing"],
    order: ["ESTALIA — Espace commande", "ESTALIA — Order area"]
  };

  function applyLang() {
    document.documentElement.lang = lang;
    nodes.forEach(function (n) { n.innerHTML = t(n.getAttribute("data-i18n")); });
    $$("[data-lang-toggle]").forEach(function (b) {
      b.textContent = lang === "fr" ? "EN" : "FR";
      b.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    });
    $$('input[name="lang"]').forEach(function (i) { i.value = lang; });
    if (TITLES[page]) document.title = TITLES[page][lang === "fr" ? 0 : 1];
    syncVidLabels();
    renderServices(); renderFaq(); renderPlans(); renderCalc();
  }
  $$("[data-lang-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = lang === "fr" ? "en" : "fr";
      store.set("estalia-lang", lang);
      applyLang();
    });
  });

  /* ---------- Navigation ---------- */
  var nav = $("[data-nav]");
  var hero = $(".hero");
  var mbar = page === "order" ? null : $("[data-mbar]");
  function onScroll() {
    var y = window.scrollY || 0;
    var limit = hero ? hero.offsetHeight - 80 : 0;
    if (nav) nav.classList.toggle("is-solid", !hero || y > 40);
    if (mbar) {
      var demo = $("#demo");
      var inForm = demo && demo.getBoundingClientRect().top < window.innerHeight && demo.getBoundingClientRect().bottom > 0;
      mbar.classList.toggle("is-on", y > Math.max(limit, 300) && !inForm);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = $("[data-burger]");
  var menu = $("#mobileMenu");
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
    if (nav) nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth >= 960 && !menu.hidden) setMenu(false); });
  }

  /* ---------- Vidéo ---------- */
  var vids = $$("video[data-autoplay]");
  var userPaused = false;
  function playV(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !userPaused) { if (e.target.preload === "none") e.target.preload = "auto"; playV(e.target); }
        else e.target.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { v.muted = true; io.observe(v); });
  } else {
    vids.forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
    userPaused = true;
  }
  function syncVidLabels() {
    $$("[data-vidctl]").forEach(function (b) {
      b.classList.toggle("is-paused", userPaused);
      b.setAttribute("aria-label", userPaused ? (lang === "fr" ? "Lire la vidéo" : "Play video") : (lang === "fr" ? "Mettre la vidéo en pause" : "Pause video"));
    });
  }
  $$("[data-vidctl]").forEach(function (b) {
    b.addEventListener("click", function () {
      userPaused = !userPaused;
      vids.forEach(function (v) {
        if (userPaused) v.pause();
        else { var r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < window.innerHeight) { if (v.preload === "none") v.preload = "auto"; playV(v); } }
      });
      syncVidLabels();
    });
  });

  /* ---------- Icônes ---------- */
  var ICON = {
    film: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    drone: '<circle cx="5.5" cy="5.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><path d="M7.5 7.5l3 3M16.5 7.5l-3 3M7.5 16.5l3-3M16.5 16.5l-3-3"/><rect x="10" y="10" width="4" height="4" rx="1"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    mega: '<path d="M3 10v4h3l7 5V5L6 10z"/><path d="M17 9a4 4 0 010 6M19.5 6.5a8 8 0 010 11"/>',
    building: '<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    check: '<path d="M4 12l5 5L20 6"/>'
  };
  function svg(name, extra) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + ">" + (ICON[name] || "") + "</svg>";
  }

  /* ---------- Services & FAQ ---------- */
  function renderServices() {
    var el = $("#serviceCards");
    if (!el || !window.ESTALIA_SERVICES) return;
    el.innerHTML = window.ESTALIA_SERVICES[lang].map(function (s) {
      return '<article class="svc">' + svg(s[0]) + "<h3>" + esc(s[1]) + "</h3><p>" + esc(s[2]) + '</p><span class="svc__price">' + esc(s[3]) + "</span></article>";
    }).join("");
  }
  function renderFaq() {
    var el = $("#faqList");
    if (!el || !window.ESTALIA_FAQ) return;
    el.innerHTML = window.ESTALIA_FAQ[lang].map(function (q) {
      return "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>";
    }).join("");
  }

  /* ---------- Tarifs ---------- */
  var plansBox = $("#plans");
  var fixedTab = plansBox && plansBox.getAttribute("data-fixed-tab");
  if (fixedTab) tab = fixedTab;
  var curSel = $("#currency");
  if (curSel) {
    curSel.value = currency;
    if (curSel.value !== currency) { currency = "EUR"; curSel.value = "EUR"; }
    curSel.addEventListener("change", function () {
      currency = curSel.value; store.set("estalia-cur", currency); renderPlans(); renderCalc();
    });
  }
  function setTab(name) {
    tab = name;
    $$("[data-tab]").forEach(function (x) {
      var on = x.getAttribute("data-tab") === name;
      x.setAttribute("aria-selected", on ? "true" : "false");
      x.tabIndex = on ? 0 : -1;
    });
    renderPlans();
  }
  var tabBtns = $$("[data-tab]");
  tabBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabBtns[(i + d + tabBtns.length) % tabBtns.length];
      n.focus(); setTab(n.getAttribute("data-tab"));
    });
  });

  function renderPlans() {
    if (!plansBox) return;
    var list = PLANS[tab] || [];
    var html = list.map(function (p) {
      var L = p[lang];
      var price = p.priceText ? esc(p.priceText[lang]) :
        fmt(p.price[currency]) + " <small>" + t("plan.ht") + (p.per ? " " + t("plan.month") : "") + "</small>";
      var label = p.quote ? t("plan.quote") : (p.per ? t("plan.subscribe") : t("plan.order"));
      return '<article class="plan' + (p.featured ? " plan--feat" : "") + '" data-plan="' + p.id + '">' +
        (p.featured ? '<span class="badge">' + t("plan.reco") + "</span>" : "") +
        "<h3>" + esc(L.name) + '</h3><p class="for">' + esc(L.for) + '</p><p class="price">' + price + "</p>" +
        "<ul>" + L.items.map(function (i) { return "<li>" + svg("check") + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<button type="button" class="btn btn--block' + (p.featured ? "" : " btn--ghost") + '" data-buy="' + p.id + '" data-name="' + esc(L.name) + '"' +
        (p.quote ? ' data-quote="1"' : "") + ">" + label + "</button></article>";
    }).join("");
    if (tab === "unit" && PLANS.unitMore) {
      html += '<div class="more"><ul>' + PLANS.unitMore.map(function (m) {
        return "<li><span>" + esc(m[lang]) + "</span><strong>" + fmt(m.price[currency]) + "</strong></li>";
      }).join("") + "</ul></div>";
    }
    plansBox.setAttribute("data-n", list.length);
    plansBox.innerHTML = html;
  }

  function findPlan(id) {
    var all = [].concat(PLANS.subs || [], PLANS.unit || [], PLANS.packs || [], PLANS.wl || [], PLANS.net || []);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  /* ---------- Calculateur ---------- */
  var range = $("#calcRange");
  var calcTarget = { tab: "subs", id: "sub_signature" };
  function renderCalc() {
    if (!range) return;
    var n = parseInt(range.value, 10);
    $("#calcOut").textContent = n;
    var planEl = $("#calcPlan"), det = $("#calcDetail");
    if (n <= 3) {
      var pk = findPlan("launch");
      planEl.textContent = t("calc.pack");
      det.textContent = fill(t("calc.packD"), { n: n, p: fmt(pk.price[currency]), t: fmt(pk.price[currency] * n) });
      calcTarget = { tab: "packs", id: "launch" };
    } else if (n <= 10) {
      var id = n <= 4 ? "sub_essentiel" : "sub_signature";
      var sp = findPlan(id);
      var oneOff = id === "sub_essentiel" ? 4 * findPlan("reel").price[currency]
        : 2 * findPlan("signature").price[currency] + 6 * findPlan("reel").price[currency];
      planEl.textContent = fill(t("calc.sub"), { name: sp[lang].name });
      det.textContent = fill(t("calc.subD"), { p: fmt(sp.price[currency]), u: fmt(Math.round(sp.price[currency] / n)), v: fmt(oneOff) });
      calcTarget = { tab: "subs", id: id };
    } else {
      var pp = findPlan("sub_prestige");
      planEl.textContent = t("calc.net");
      det.textContent = fill(t("calc.netD"), { p: fmt(pp.price[currency]) });
      calcTarget = { tab: n <= 20 ? "subs" : "net", id: n <= 20 ? "sub_prestige" : "network" };
    }
  }
  if (range) {
    range.addEventListener("input", renderCalc);
    $("#calcBtn").addEventListener("click", function () {
      setTab(calcTarget.tab);
      var card = $('[data-plan="' + calcTarget.id + '"]');
      if (card) {
        card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        card.classList.add("is-flash");
        setTimeout(function () { card.classList.remove("is-flash"); }, 1600);
        var b = card.querySelector("button"); if (b) b.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- Commander : Stripe ou formulaire prérempli ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]");
    if (!b) return;
    var id = b.getAttribute("data-buy");
    var quote = b.hasAttribute("data-quote");
    var link = C.stripe && C.stripe[id] && C.stripe[id][currency];
    if (link && !quote) { window.location.href = link; return; }
    var name = b.getAttribute("data-name") || (id === "founders" ? (lang === "fr" ? "Programme Fondateurs — Pack Lancement" : "Founders programme — Launch Pack") : id);
    var offer = name + " (" + currency + ")";
    var intent = quote ? "quote" : "order";
    if (page === "wl" && $("#wlform")) {
      var msg = $("#wlform textarea[name='message']");
      if (msg && !msg.value) msg.value = (lang === "fr" ? "Offre : " : "Plan: ") + offer;
      $("#wlform").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      var first = $("#wlform input:not([type=hidden])"); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 400);
      return;
    }
    var demoForm = $("#demoForm");
    if (!demoForm) {
      try { sessionStorage.setItem("estalia-prefill", JSON.stringify({ intent: intent, offer: offer })); } catch (err) {}
      location.href = "index.html#demo";
      return;
    }
    prefillDemo(intent, offer);
  });

  /* ---------- Formulaire démo (2 étapes) ---------- */
  var demoForm = $("#demoForm");
  function currentIntent() { var r = demoForm && demoForm.querySelector('input[name="intent"]:checked'); return r ? r.value : "demo"; }
  function syncIntent() {
    if (!demoForm) return;
    var v = currentIntent();
    $("[data-offer-row]", demoForm).hidden = v === "demo";
    $("[data-perm]", demoForm).hidden = v !== "demo";
    if (v !== "demo") $('[data-err="permission"]', demoForm).hidden = true;
  }
  function showStep(n) {
    $$("fieldset[data-step]", demoForm).forEach(function (f) { f.hidden = f.getAttribute("data-step") !== String(n); });
    $$(".form__steps li", demoForm).forEach(function (li, i) { li.classList.toggle("is-on", i < n); });
    var f = $('fieldset[data-step="' + n + '"] input:not([type=hidden]):not([type=radio]), fieldset[data-step="' + n + '"] input[type=radio]:checked', demoForm);
    if (f) f.focus({ preventScroll: false });
  }
  function prefillDemo(intent, offer) {
    var r = demoForm.querySelector('input[name="intent"][value="' + intent + '"]');
    if (r) r.checked = true;
    $("#offerField").value = offer;
    syncIntent(); showStep(1);
    $("#demo").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  if (demoForm) {
    $$('input[name="intent"]', demoForm).forEach(function (r) { r.addEventListener("change", syncIntent); });
    syncIntent();
    $("[data-next]", demoForm).addEventListener("click", function () {
      var ok = validate($('fieldset[data-step="1"]', demoForm));
      var perm = demoForm.querySelector('input[name="permission"]');
      var permErr = $('[data-err="permission"]', demoForm);
      if (currentIntent() === "demo" && !perm.checked) { permErr.hidden = false; if (ok) perm.focus(); ok = false; }
      else permErr.hidden = true;
      if (ok) showStep(2);
    });
    $("[data-prev]", demoForm).addEventListener("click", function () { showStep(1); });
    demoForm.querySelector('input[name="permission"]').addEventListener("change", function (e) {
      if (e.target.checked) $('[data-err="permission"]', demoForm).hidden = true;
    });
    try {
      var pf = JSON.parse(sessionStorage.getItem("estalia-prefill") || "null");
      if (pf) { sessionStorage.removeItem("estalia-prefill"); setTimeout(function () { prefillDemo(pf.intent, pf.offer); }, 300); }
    } catch (e) {}
  }

  /* ---------- Validation & envoi (tous formulaires) ---------- */
  function errFor(input) {
    var field = input.closest(".field");
    return field ? field.querySelector(".field__err") : null;
  }
  function checkField(input) {
    if (input.closest("[hidden]")) return true;
    var ok = input.checkValidity();
    if (input.type === "checkbox") {
      var e = input.closest("form").querySelector('[data-err="' + input.name + '"]');
      if (e) e.hidden = ok;
    } else {
      var el = errFor(input);
      if (el) {
        el.hidden = ok;
        if (!ok) {
          var key = input.validity.valueMissing ? "err.req" : input.type === "email" ? "err.email" : input.type === "url" ? "err.url" : "err.req";
          el.textContent = t(key);
          if (!el.id) el.id = "err-" + (input.id || input.name);
          input.setAttribute("aria-describedby", ((input.getAttribute("aria-describedby") || "").replace(el.id, "").trim() + " " + el.id).trim());
        }
      }
    }
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    return ok;
  }
  function validate(scope) {
    var first = null;
    $$("input, select, textarea", scope).forEach(function (i) {
      if (i.type === "hidden" || i.type === "radio") return;
      if (!checkField(i) && !first) first = i;
    });
    if (first) first.focus();
    return !first;
  }
  $$("form[data-form]").forEach(function (form) {
    $$("input, select, textarea", form).forEach(function (i) {
      i.addEventListener("blur", function () { if (i.value || i.getAttribute("aria-invalid") === "true") checkField(i); });
      i.addEventListener("input", function () { if (i.getAttribute("aria-invalid") === "true") checkField(i); });
      i.addEventListener("change", function () { if (i.type === "checkbox") checkField(i); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var kind = form.getAttribute("data-form");
      var endpoint = C.formspree;
      if (kind === "demo" && C.n8nDemoWebhook && currentIntent() === "demo") endpoint = C.n8nDemoWebhook;
      if (kind === "brief" && C.n8nBriefWebhook) endpoint = C.n8nBriefWebhook;
      send(form, endpoint);
    });
  });

  function send(form, endpoint) {
    var status = $(".status", form);
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data.lang = lang; data.currency = currency; data.page = page;
    data._subject = "[ESTALIA] " + (data.form || data.intent || "form") + " — " + (data.company || data.order_id || data.name || "");
    status.textContent = t("status.sending");
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        status.textContent = "";
        Array.prototype.forEach.call(form.children, function (c) {
          if (!c.classList.contains("form__done") && !c.classList.contains("status") && c.type !== "hidden") c.hidden = true;
        });
        var done = $(".form__done", form);
        if (done) { done.hidden = false; done.focus(); }
      })
      .catch(function () {
        status.innerHTML = esc(t("status.err")) + ' <a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>";
      })
      .then(function () { btn.disabled = false; });
  }

  /* ---------- Espace commande ---------- */
  var ftabs = $$("[data-ftab]");
  function setFtab(name) {
    ftabs.forEach(function (b) {
      var on = b.getAttribute("data-ftab") === name;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var bf = $("#briefForm"), rf = $("#revForm");
    if (bf) bf.hidden = name !== "brief";
    if (rf) rf.hidden = name !== "revision";
  }
  ftabs.forEach(function (b) { b.addEventListener("click", function () { setFtab(b.getAttribute("data-ftab")); }); });
  var om = (location.search + location.hash).match(/order=([A-Za-z0-9_-]+)/);
  if (om) $$("[data-order]").forEach(function (i) { i.value = om[1]; });
  if (/revision|modif/.test(location.hash)) setFtab("revision");

  /* ---------- Liens optionnels ---------- */
  if (C.booking) $$("[data-booking]").forEach(function (b) { b.hidden = false; var a = $("[data-booking-link]", b); if (a) a.href = C.booking; });
  if (C.customerPortal) $$("[data-portal]").forEach(function (b) { b.hidden = false; var a = $("[data-portal-link]", b); if (a) a.href = C.customerPortal; });
  if (C.email) $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + C.email; if (!a.children.length) a.textContent = C.email; });

  applyLang();

  /* ---------- Animations (GSAP, facultatif) ---------- */
  function animate() {
    if (reduce || !window.gsap || !window.ScrollTrigger) return;
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    var heroEls = $$(".hero [data-reveal]");
    if (heroEls.length) gsap.from(heroEls, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.1 });
    $$("[data-reveal]").forEach(function (el) {
      if (el.closest(".hero")) return;
      gsap.from(el, { opacity: 0, y: 24, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
    $$("[data-stagger]").forEach(function (el) {
      gsap.from(el.children, { opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
  }
  if (document.readyState === "complete") animate();
  else window.addEventListener("load", animate);
})();
