/* ESTALIA — interactions : langue, devise, tarifs, formulaires. */
(function () {
  var C = window.ESTALIA_CONFIG || {};
  var DICT = window.ESTALIA_I18N;
  var PLANS = window.ESTALIA_PLANS;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // --- Langue -------------------------------------------------------------
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (n) {
    var k = n.getAttribute("data-i18n");
    if (!(k in DICT.fr)) DICT.fr[k] = n.innerHTML;
  });
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") || store.get("estalia-lang") ||
    ((navigator.language || "fr").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  var currency = store.get("estalia-cur") || (lang === "fr" ? "EUR" : "USD");
  var tab = "subs";

  function t(k) { return (DICT[lang] && DICT[lang][k]) || DICT.fr[k] || k; }

  function fmt(n, cur) {
    var loc = lang === "fr" ? "fr-FR" : "en-GB";
    try {
      return new Intl.NumberFormat(loc, { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);
    } catch (e) { return n + " " + cur; }
  }

  function applyLang() {
    document.documentElement.lang = lang;
    nodes.forEach(function (n) { n.innerHTML = t(n.getAttribute("data-i18n")); });
    document.getElementById("langBtn").textContent = lang === "fr" ? "EN" : "FR";
    document.querySelectorAll('input[name="lang"]').forEach(function (i) { i.value = lang; });
    document.title = lang === "fr" ? "ESTALIA — Films immobiliers haut de gamme" : "ESTALIA — Luxury real estate films";
    renderServices(); renderPlans(); renderFaq();
  }

  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "fr" ? "en" : "fr";
    store.set("estalia-lang", lang);
    applyLang();
  });

  // --- Services & FAQ -------------------------------------------------------
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function renderServices() {
    var el = document.getElementById("serviceCards");
    el.innerHTML = window.ESTALIA_SERVICES[lang].map(function (s, i) {
      return '<article class="card"><span class="num">' + String(i + 1).padStart(2, "0") + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></article>";
    }).join("");
  }

  function renderFaq() {
    document.getElementById("faqList").innerHTML = window.ESTALIA_FAQ[lang].map(function (q) {
      return "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>";
    }).join("");
  }

  // --- Tarifs ---------------------------------------------------------------
  var curSel = document.getElementById("currency");
  curSel.value = currency;
  curSel.addEventListener("change", function () {
    currency = curSel.value; store.set("estalia-cur", currency); renderPlans();
  });
  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      tab = b.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach(function (x) {
        x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false");
      });
      renderPlans();
    });
  });

  function renderPlans() {
    var list = PLANS[tab] || [];
    var html = list.map(function (p) {
      var L = p[lang];
      var price = p.priceText ? esc(p.priceText[lang]) :
        fmt(p.price[currency], currency) + ' <small>' + t("plan.ht") + (p.per ? " " + t("plan.month") : "") + "</small>";
      var label = p.quote ? t("plan.quote") : (p.per ? t("plan.subscribe") : t("plan.order"));
      return '<article class="plan' + (p.featured ? " plan--feat" : "") + '">' +
        (p.featured ? '<span class="badge">' + t("plan.reco") + "</span>" : "") +
        "<h3>" + esc(L.name) + '</h3><p class="for">' + esc(L.for) + '</p><p class="price">' + price + "</p>" +
        "<ul>" + L.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<button class="btn' + (p.featured ? "" : " btn--ghost") + '" data-buy="' + p.id + '" data-name="' + esc(L.name) + '"' +
        (p.quote ? ' data-quote="1"' : "") + ">" + label + "</button></article>";
    }).join("");
    if (tab === "unit") {
      html += '<div class="more"><ul>' + PLANS.unitMore.map(function (m) {
        return "<li><span>" + esc(m[lang]) + "</span><strong>" + fmt(m.price[currency], currency) + "</strong></li>";
      }).join("") + "</ul></div>";
    }
    var box = document.getElementById("plans");
    box.setAttribute("data-n", list.length);
    box.innerHTML = html;
  }

  // Bouton commander : lien Stripe si configuré, sinon formulaire prérempli.
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]");
    if (!b) return;
    var id = b.getAttribute("data-buy");
    var link = C.stripe && C.stripe[id] && C.stripe[id][currency];
    if (link && !b.hasAttribute("data-quote")) { window.location.href = link; return; }
    var intent = document.getElementById("intent");
    intent.value = b.hasAttribute("data-quote") ? "quote" : (id.indexOf("wl_") === 0 ? "whitelabel" : "order");
    var name = b.getAttribute("data-name") || (id === "founders" ? "Programme Fondateurs — Pack Lancement" : id);
    document.getElementById("offerField").value = name + " (" + currency + ")";
    syncIntent();
    document.getElementById("demo").scrollIntoView({ behavior: "smooth" });
  });

  // --- Formulaires ------------------------------------------------------------
  var intentSel = document.getElementById("intent");
  function syncIntent() {
    var v = intentSel.value;
    document.getElementById("offerRow").hidden = v === "demo";
    var perm = document.querySelector('#demoForm input[name="permission"]');
    perm.required = v === "demo";
    perm.closest("label").hidden = v !== "demo";
  }
  intentSel.addEventListener("change", syncIntent);
  syncIntent();

  function send(form, endpoint) {
    var status = form.querySelector(".status");
    if (!form.checkValidity()) { status.textContent = t("status.invalid"); form.reportValidity(); return; }
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data._subject = "[ESTALIA] " + (data.form || "form") + " — " + (data.company || data.order_id || "");
    status.textContent = t("status.sending");
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); status.textContent = t("status.ok"); form.reset(); syncIntent(); })
      .catch(function () { status.innerHTML = t("status.err") + ' <a href="mailto:' + C.email + '">' + C.email + "</a>"; })
      .finally(function () { btn.disabled = false; });
  }

  document.getElementById("demoForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var useN8n = C.n8nDemoWebhook && intentSel.value === "demo";
    send(e.target, useN8n ? C.n8nDemoWebhook : C.formspree);
  });
  document.getElementById("briefForm").addEventListener("submit", function (e) {
    e.preventDefault();
    send(e.target, C.n8nBriefWebhook || C.formspree);
  });

  // N° de commande prérempli depuis le lien de l'e-mail (#brief?order=EST-…)
  var m = location.hash.match(/order=([A-Za-z0-9-]+)/);
  if (m) document.getElementById("orderId").value = m[1];

  // Liens optionnels
  if (C.booking) { document.getElementById("bookBox").hidden = false; document.getElementById("bookBtn").href = C.booking; }
  if (C.customerPortal) { document.getElementById("portalBox").hidden = false; document.getElementById("portalBtn").href = C.customerPortal; }
  var mail = document.getElementById("mailLink");
  mail.href = "mailto:" + C.email; mail.textContent = C.email;

  applyLang();
})();
