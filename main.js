/* =============================================================================
   GRUP PRAGMA — comportament (vanilla JS, script clàssic, patró IIFE)
   Sense dependències. Tot el contingut crític ja és a l'HTML;
   aquí només s'enriqueix i s'hi afegeix moviment.
   ============================================================================= */
(function () {
  "use strict";

  var D = window.__PRAGMA__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function escHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function safe(fn, name) { try { fn(); } catch (e) { if (window.console) console.warn("[" + name + "]", e); } }

  /* -------------------------------------------------------------------------
     MOUNTS — dibuixen des de window.__PRAGMA__ dins zones [data-managed]
     ------------------------------------------------------------------------- */
  function clearManaged(el) {
    if (!el) return null;
    if (el.getAttribute("data-managed") === "done") return null;
    el.innerHTML = "";
    el.setAttribute("data-managed", "done");
    return el;
  }

  function mountServices() {
    if (!D.services) return;
    ["institut", "clinic"].forEach(function (branch) {
      var wrap = clearManaged($('[data-managed="services-' + branch + '"]'));
      if (!wrap) return;
      wrap.innerHTML = (D.services[branch] || []).map(function (s) {
        var href = s.href == null ? "serveis/" + s.slug + ".html" : s.href;
        return "<li>" + (href ? '<a href="' + escHTML(href) + '">' + escHTML(s.name) + "</a>" : escHTML(s.name)) + "</li>";
      }).join("");
    });
  }

  function mountUad() {
    var wrap = clearManaged($('[data-managed="uad"]'));
    if (!wrap || !D.uad) return;
    wrap.innerHTML = D.uad.map(function (step) {
      return '' +
        '<article class="uad-step" data-reveal>' +
          '<span class="step-num">' + escHTML(step.n) + '</span>' +
          '<div class="step-body">' +
            '<h3>' + escHTML(step.title) + '</h3>' +
            '<p>' + escHTML(step.body) + '</p>' +
          '</div>' +
        '</article>';
    }).join("");
  }

  function mountMethod() {
    var wrap = clearManaged($('[data-managed="method"]'));
    if (!wrap || !D.method) return;
    wrap.innerHTML = D.method.map(function (m, i) {
      return '' +
        '<div class="method-item" data-reveal data-reveal-delay="' + ((i % 4) + 1) + '">' +
          '<span class="m-num">' + ("0" + (i + 1)).slice(-2) + '</span>' +
          '<h3>' + escHTML(m.title) + '</h3>' +
          '<p>' + escHTML(m.body) + '</p>' +
        '</div>';
    }).join("");
  }

  function mountTeam() {
    var wrap = clearManaged($('[data-managed="team"]'));
    if (!wrap || !D.team) return;
    var list = D.team.slice();
    var lim = parseInt(wrap.getAttribute("data-team-limit"), 10);
    if (lim > 0) list = list.slice(0, lim);
    var base = (wrap.getAttribute("data-team-base") || "") + "assets/img/";
    wrap.innerHTML = list.map(function (p) {
      var meta = [p.col, p.areas].filter(Boolean).join(" · ");
      var media = p.photo
        ? '<div class="team-photo"><img class="media media--portrait" src="' + escHTML(base + p.photo) + '" alt="Retrat de ' + escHTML(p.name) + ', ' + escHTML(p.role) + '" width="800" height="1000" loading="lazy" decoding="async"></div>'
        : '<span class="ph ph--portrait" role="img" aria-label="Fotografia pendent de ' + escHTML(p.name) + '" data-label="Foto pendent"><span class="ph-mono" aria-hidden="true">P</span></span>';
      return '' +
        '<article class="team-card" data-reveal>' +
          media +
          '<div>' +
            '<p class="t-name">' + escHTML(p.name) + '</p>' +
            '<p class="t-role">' + escHTML(p.role) + '</p>' +
            (meta ? '<p class="t-meta">' + escHTML(meta) + '</p>' : '') +
            (p.desc ? '<p class="t-desc">' + escHTML(p.desc) + '</p>' : '') +
          '</div>' +
        '</article>';
    }).join("");
  }

  function mountFigures() {
    var wrap = clearManaged($('[data-managed="figures"]'));
    if (!wrap || !D.figures) return;
    wrap.innerHTML = D.figures.map(function (f) {
      var isNum = /[0-9]/.test(f.num) && f.num.indexOf("PENDENT") === -1;
      var numHTML = isNum
        ? '<span class="fig-num" data-count="' + escHTML(f.num) + '">' + escHTML(f.num) + '</span>'
        : '<span class="fig-num"><em>' + escHTML(f.num) + '</em></span>';
      return '' +
        '<div class="exp-figure" data-reveal>' +
          numHTML +
          '<p class="fig-label">' + escHTML(f.label) + '</p>' +
        '</div>';
    }).join("");
  }

  function mountTestimonials() {
    var wrap = clearManaged($('[data-managed="testimonials"]'));
    if (!wrap || !D.testimonials) return;
    wrap.innerHTML = D.testimonials.map(function (t) {
      return '' +
        '<figure class="quote-card" data-reveal>' +
          '<span class="q-mark" aria-hidden="true">“</span>' +
          '<blockquote>' + escHTML(t.quote) + '</blockquote>' +
          '<figcaption class="q-author">' + escHTML(t.author) + '</figcaption>' +
        '</figure>';
    }).join("");
  }

  function mountOrientOptions() {
    var wrap = clearManaged($('[data-managed="orient-options"]'));
    if (!wrap || !D.orient) return;
    wrap.innerHTML = (D.orient.options || []).map(function (o) {
      return '' +
        '<button type="button" class="orient-option" data-id="' + escHTML(o.id) + '" data-target="' + escHTML(o.target) + '" aria-pressed="false">' +
          '<span class="tick" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>' +
          '</span>' +
          '<span>' + escHTML(o.label) + '</span>' +
        '</button>';
    }).join("");
  }

  function mountContactBits() {
    var c = D.contact || {};
    // Accessos ràpids
    var quick = clearManaged($('[data-managed="contact-quick"]'));
    if (quick) {
      var rows = [];
      var telHref = c.phoneHref || (c.phone && c.phone.indexOf("PENDENT") === -1 ? "tel:" + c.phone.replace(/\s/g, "") : "");
      rows.push(linkRow(telHref, iconPhone(), "Trucar", c.phone || "[PENDENT]"));
      if (c.whatsapp) rows.push(linkRow(c.whatsapp, iconChat(), "WhatsApp", c.whatsappNumber || "Obrir conversa"));
      rows.push(linkRow(c.email && c.email.indexOf("PENDENT") === -1 ? "mailto:" + c.email : "", iconMail(), "Escriure", c.email || "[PENDENT]"));
      (D.centers || []).forEach(function (ce) {
        rows.push(linkRow(ce.mapUrl || "", iconPin(), "Com arribar: " + ce.name, ce.address));
      });
      if (c.hours) {
        rows.push('<div class="contact-quick-row">' + iconClock() + '<span><strong>Horari</strong><br>' + escHTML(c.hours) + '</span></div>');
      }
      quick.innerHTML = rows.join("");
    }
    // Ubicacions
    var locs = clearManaged($('[data-managed="contact-locations"]'));
    if (locs && D.centers) {
      locs.innerHTML = D.centers.map(function (ce) {
        return '' +
          '<div class="location">' +
            '<span class="loc-branch">' + escHTML(ce.branch) + '</span>' +
            '<h3>' + escHTML(ce.name) + '</h3>' +
            '<p>' + escHTML(ce.address) + '</p>' +
            '<p>Horari: ' + escHTML(ce.hours) + '</p>' +
            (ce.mapUrl ? '<p><a href="' + escHTML(ce.mapUrl) + '">Com arribar</a></p>' : '') +
          '</div>';
      }).join("");
    }
  }

  function linkRow(href, icon, label, sub) {
    var tag = href ? 'a href="' + escHTML(href) + '"' : 'a href="contacte.html" aria-disabled="true"';
    return '<' + tag + '>' + icon + '<span><strong>' + escHTML(label) + '</strong><br>' + escHTML(sub) + '</span></a>';
  }
  function iconPhone() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1.2.4 2.4.7 3.5a2 2 0 0 1-.5 2L8.1 10a16 16 0 0 0 6 6l.8-1.2a2 2 0 0 1 2-.5c1.1.3 2.3.6 3.5.7a2 2 0 0 1 1.7 2Z"/></svg>'; }
  function iconMail() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>'; }
  function iconChat() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>'; }
  function iconPin() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'; }
  function iconClock() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'; }

  function mountFooterBits() {
    var social = $('[data-managed="footer-social"]');
    if (social && social.getAttribute("data-managed") !== "done" && D.social) {
      social.setAttribute("data-managed", "done");
      social.innerHTML = D.social.map(function (s) {
        var href = s.href || "#";
        var pend = s.href ? ' target="_blank" rel="noopener"' : ' aria-disabled="true" title="Enllaç pendent"';
        var icon = s.name === "Instagram"
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="4"/></svg>';
        return '<a href="' + escHTML(href) + '"' + pend + ' aria-label="' + escHTML(s.name) + '">' + icon + '</a>';
      }).join("");
    }
    $$('[data-brand-years]').forEach(function (el) { if (D.brand) el.textContent = D.brand.yearsLabel; });
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* -------------------------------------------------------------------------
     INITS
     ------------------------------------------------------------------------- */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initNav() {
    var toggle = $("[data-nav-toggle]");
    var drawer = $("[data-nav-drawer]");
    if (!toggle || !drawer) return;
    var openLabel = toggle.getAttribute("aria-label");
    // Amb el menú obert, la resta de la pàgina queda fora del focus i del lector de pantalla
    var behind = $$("main, footer, .skip-link");
    var setBehind = function (v) { behind.forEach(function (el) { el.inert = v; }); };
    var open = function () {
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Tancar el menú");
      drawer.removeAttribute("inert");
      setBehind(true);
      var first = drawer.querySelector("summary, a");
      if (first) first.focus({ preventScroll: true });
    };
    var close = function (restoreFocus) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", openLabel);
      drawer.setAttribute("inert", "");
      setBehind(false);
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) close(true); else open();
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) close(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) close(true);
    });
  }

  function initReveals() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || reduced) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
    // Xarxa de seguretat
    setTimeout(function () {
      $$("[data-reveal]:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add("is-visible");
      });
    }, 6000);
  }

  function initTimeline() {
    var steps = $$(".uad-step");
    if (!steps.length || !("IntersectionObserver" in window)) {
      steps.forEach(function (s) { s.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    steps.forEach(function (s) { io.observe(s); });
  }

  function initParallax() {
    if (reduced) return;
    var els = $$("[data-parallax]");
    if (!els.length) return;
    var ticking = false;
    var apply = function () {
      var vh = window.innerHeight;
      els.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.08;
        var rect = el.getBoundingClientRect();
        var mid = rect.top + rect.height / 2;
        var offset = (mid - vh / 2) / vh;
        var shift = Math.max(-36, Math.min(36, -offset * speed * 100));
        el.style.setProperty("--py", shift.toFixed(1) + "px");
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(apply); }
    }, { passive: true });
    apply();
  }

  function initCountUp() {
    var nums = $$("[data-count]");
    if (!nums.length) return;
    if (reduced || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target;
        var raw = el.getAttribute("data-count");
        var prefix = /^[^\d]*/.exec(raw)[0] || "";
        var target = parseInt(raw.replace(/[^\d]/g, ""), 10);
        if (!target) return;
        var start = null;
        var dur = 1100;
        var tick = function (t) {
          if (start === null) start = t;
          var p = Math.min(1, (t - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = raw;
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  function initOrientador() {
    var root = $("[data-orient]");
    if (!root) return;
    var result = $("[data-orient-result]", root);
    var targets = (D.orient && D.orient.targets) || {};
    var c = D.contact || {};

    var options = {};
    ((D.orient && D.orient.options) || []).forEach(function (o) { options[o.id] = o; });
    var who = null, topic = null;

    root.addEventListener("click", function (e) {
      var opt = e.target.closest(".orient-option");
      if (!opt) return;
      $$(".orient-option", opt.closest('[role="group"]')).forEach(function (o) {
        o.setAttribute("aria-pressed", o === opt ? "true" : "false");
      });
      if (opt.hasAttribute("data-who")) who = opt.getAttribute("data-who"); else topic = opt;
      if (!topic) return;
      if (!who) {
        result.innerHTML = '<p class="result-body">Per orientar-te millor, digues primer per a qui és.</p>';
        return;
      }
      var o = options[topic.getAttribute("data-id")] || {};
      render(targets[who === "adult" ? (D.orient.adultTarget || "clinic") : (o.target || topic.getAttribute("data-target"))]);
    });

    function render(t) {
      if (!t || !result) return;
      var q = [];
      if (t.servei) q.push("servei=" + encodeURIComponent(t.servei));
      if (t.centre) q.push("centre=" + encodeURIComponent(t.centre));
      var form = "contacte.html" + (q.length ? "?" + q.join("&") : "") + "#formulari";
      var more = t.more && t.href ? '<a class="link-underline" href="' + escHTML(t.href) + '">' + escHTML(t.more) + "</a>" : "";
      var alt = c.phoneHref
        ? '<p class="result-alt">També pots trucar-nos al <a href="' + escHTML(c.phoneHref) + '">' + escHTML(c.phone) + "</a>" +
          (c.whatsapp ? ' o escriure\'ns per <a href="' + escHTML(c.whatsapp) + '">WhatsApp</a>' : "") + ".</p>"
        : "";
      // t.label pot dur <em>: ve del manifest, no de l'usuari
      result.innerHTML =
        '<span class="result-label">Et proposem</span>' +
        '<p class="result-target">' + t.label + "</p>" +
        '<p class="result-body">' + escHTML(t.body) + "</p>" +
        '<div class="result-actions"><a class="btn" href="' + escHTML(form) + '">Escriu-nos</a>' + more + "</div>" +
        alt;
      if (result.getBoundingClientRect().bottom > window.innerHeight) {
        result.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      }
    }
  }

  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;
    var status = $("[data-form-status]", form);
    var endpoint = (D.contact && D.contact.formEndpoint) || "";
    var c = D.contact || {};

    // Ve de l'orientador: contacte.html?servei=…&centre=…
    var params = new URLSearchParams(window.location.search);
    ["servei", "centre"].forEach(function (k) {
      var el = form.elements[k];
      var v = params.get(k);
      if (el && v && [].some.call(el.options, function (o) { return o.value === v; })) el.value = v;
    });

    function message(el) {
      var v = el.validity;
      if (el.type === "checkbox") return "Cal acceptar la política de privadesa per enviar la consulta.";
      if (v.valueMissing) return el.tagName === "SELECT" ? "Tria una opció." : "Aquest camp és obligatori.";
      if (el.type === "email") return "Escriu un correu electrònic vàlid, per exemple nom@domini.cat.";
      if (el.type === "tel") return "Escriu un telèfon de 9 xifres o més.";
      return "Revisa aquest camp.";
    }
    function check(el) {
      var id = el.id || el.name;
      var err = document.getElementById(id + "-err");
      var hint = el.getAttribute("data-hint-id");
      if (el.validity.valid) {
        el.removeAttribute("aria-invalid");
        if (err) {
          err.remove();
          if (hint) el.setAttribute("aria-describedby", hint); else el.removeAttribute("aria-describedby");
        }
        return true;
      }
      if (!err) {
        err = document.createElement("p");
        err.className = "field-error";
        err.id = id + "-err";
        var box = el.closest(".field-check");
        if (box) box.after(err); else el.closest(".field").appendChild(err);
      }
      err.textContent = message(el);
      el.setAttribute("aria-invalid", "true");
      if (!el.hasAttribute("data-hint-id") && el.getAttribute("aria-describedby")) el.setAttribute("data-hint-id", el.getAttribute("aria-describedby"));
      el.setAttribute("aria-describedby", ((el.getAttribute("data-hint-id") || "") + " " + err.id).trim());
      return false;
    }
    form.addEventListener("input", function (e) { if (e.target.hasAttribute("aria-invalid")) check(e.target); });
    form.addEventListener("change", function (e) { if (e.target.hasAttribute("aria-invalid")) check(e.target); });

    function contactLinks() {
      var l = [];
      if (c.phoneHref) l.push('truca\'ns al <a href="' + escHTML(c.phoneHref) + '">' + escHTML(c.phone) + "</a>");
      if (c.whatsapp) l.push('escriu-nos per <a href="' + escHTML(c.whatsapp) + '">WhatsApp</a>');
      if (c.email) l.push('envia un correu a <a href="mailto:' + escHTML(c.email) + '">' + escHTML(c.email) + "</a>");
      return l.join(", ");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = [].filter.call(form.elements, function (el) { return el.willValidate && el.name !== "web" && !check(el); });
      if (invalid.length) { invalid[0].focus(); return; }
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      var done = function (result) {
        if (submitBtn) submitBtn.disabled = false;
        if (result === "ok") {
          var panel = document.createElement("div");
          panel.className = "form-done";
          panel.tabIndex = -1;
          panel.setAttribute("role", "status");
          panel.innerHTML = "<h3>Hem rebut la teva consulta</h3>" +
            "<p>Gràcies per escriure'ns. Et respondrem tan aviat com puguem.</p>" +
            (c.phoneHref ? '<p>Si prefereixes parlar-ne abans, truca\'ns al <a href="' + escHTML(c.phoneHref) + '">' + escHTML(c.phone) + "</a>.</p>" : "");
          form.replaceWith(panel);
          panel.focus();
          return;
        }
        if (!status) return;
        status.hidden = false;
        status.classList.add("is-error");
        status.innerHTML = result === "data"
          ? "No hem pogut enviar la consulta perquè alguna dada no és vàlida. Revisa el correu electrònic i el telèfon."
          : "Ara mateix no podem enviar el formulari. El que has escrit es manté aquí. Mentrestant, " + contactLinks() + ".";
        status.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      };
      if (!endpoint) { setTimeout(function () { done("ok"); }, 500); return; }
      fetch(endpoint, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      }).then(function (r) { done(r.ok ? "ok" : r.status === 400 ? "data" : "fail"); })
        .catch(function () { done("fail"); });
    });
  }

  function initReadProgress() {
    var bar = $("[data-read-progress]");
    if (!bar) return;
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.setProperty("--p", max > 0 ? (h.scrollTop / max).toFixed(4) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* -------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------- */
  function boot() {
    document.documentElement.classList.remove("no-js");

    safe(mountServices, "mountServices");
    safe(mountUad, "mountUad");
    safe(mountMethod, "mountMethod");
    safe(mountTeam, "mountTeam");
    safe(mountFigures, "mountFigures");
    safe(mountTestimonials, "mountTestimonials");
    safe(mountOrientOptions, "mountOrientOptions");
    safe(mountContactBits, "mountContactBits");
    safe(mountFooterBits, "mountFooterBits");

    safe(initHeader, "initHeader");
    safe(initNav, "initNav");
    safe(initReveals, "initReveals");
    safe(initTimeline, "initTimeline");
    safe(initParallax, "initParallax");
    safe(initCountUp, "initCountUp");
    safe(initOrientador, "initOrientador");
    safe(initContactForm, "initContactForm");
    safe(initReadProgress, "initReadProgress");
    safe(initAnchors, "initAnchors");

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
