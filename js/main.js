(function () {
  "use strict";
  var S = window.SITE;
  var I18N = window.I18N;

  // ---- Language -------------------------------------------------------------
  var lang = "en";
  try {
    var saved = window.localStorage.getItem("lang");
    if (saved === "en" || saved === "te") lang = saved;
    else if ((navigator.language || "").toLowerCase().indexOf("te") === 0) lang = "te";
  } catch (e) { /* storage unavailable: stay with English */ }

  // Pick the right language from a { en, te } pair; pass plain values through.
  function L(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) return value[lang] || value.en || "";
    return value == null ? "" : value;
  }
  function T(key, time) {
    var text = I18N[lang][key];
    if (text == null) text = I18N.en[key] || "";
    return time == null ? text : text.replace("{t}", time);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function all(selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  // ---- Shop status (Indian time) -------------------------------------------
  function indiaNow() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  }
  function shopStatus() {
    var sch = S.schedule;
    if (!sch) return null;
    var now = indiaNow();
    var day = now.getDay();
    var hour = now.getHours() + now.getMinutes() / 60;
    var openToday = sch.openDays.indexOf(day) !== -1;
    if (openToday && hour >= sch.opens && hour < sch.closes) {
      return { open: true, text: T("openNow") + " · " + T("closesAt", L(sch.closesLabel)) };
    }
    var next;
    if (openToday && hour < sch.opens) next = T("opensToday", L(sch.opensLabel));
    else if (sch.openDays.indexOf((day + 1) % 7) !== -1) next = T("opensTomorrow", L(sch.opensLabel));
    else next = T("opensMonday", L(sch.opensLabel));
    return { open: false, text: T("closedNow") + " · " + next };
  }

  // Order form note for a day the shop is closed all day: orders can still be
  // sent and are processed on the next open day. Hidden on open days.
  function showClosedNote() {
    var note = document.getElementById("order-closed");
    var openDays = S.schedule ? S.schedule.openDays : [];
    var day = indiaNow().getDay();
    var text = "";
    if (openDays.length && openDays.indexOf(day) === -1) {
      var next = (day + 1) % 7;
      while (openDays.indexOf(next) === -1) next = (next + 1) % 7;
      text = T("closedToday").replace("{day}", T("dayNames")[next]);
    }
    note.textContent = text;
    note.hidden = !text;
  }

  // ---- Render everything that depends on the language ----------------------
  function render() {
    document.documentElement.lang = lang;
    document.title = L(S.name) + " | " + L(S.locality).split(" · ").slice(0, 1) + ", " +
      (lang === "te" ? "వరంగల్" : "Warangal");

    all("[data-i18n]").forEach(function (n) { n.textContent = T(n.getAttribute("data-i18n")); });
    all("[data-i18n-placeholder]").forEach(function (n) {
      n.placeholder = T(n.getAttribute("data-i18n-placeholder"));
    });
    all("[data-site]").forEach(function (n) { n.textContent = L(S[n.getAttribute("data-site")]); });
    all("[data-year]").forEach(function (n) { n.textContent = String(new Date().getFullYear()); });

    var toggle = document.getElementById("lang-toggle");
    toggle.setAttribute("aria-label", T("switchLabel"));
    document.getElementById("nav-toggle").setAttribute("aria-label", T("menu"));
    var map = document.getElementById("map");
    map.title = T("mapTitle");

    // Status badge
    var status = shopStatus();
    var badge = document.getElementById("status");
    if (status) {
      badge.hidden = false;
      badge.classList.toggle("is-closed", !status.open);
      document.getElementById("status-text").textContent = status.text;
    }
    showClosedNote();

    // Ticker (content repeated so the loop is seamless)
    var track = document.getElementById("ticker-track");
    track.replaceChildren();
    for (var pass = 0; pass < 4; pass++) {
      (S.ticker || []).forEach(function (item) {
        track.appendChild(el("span", "ticker-item", L(item)));
        track.appendChild(el("span", "ticker-sep", "✦"));
      });
    }

    // Products
    var grid = document.getElementById("product-grid");
    grid.replaceChildren();
    S.categories.forEach(function (cat) {
      var card = el("article", "product-card");
      card.appendChild(el("div", "product-icon", cat.icon));
      var body = el("div", "product-body");
      body.appendChild(el("h3", null, L(cat.name)));
      if (cat.text) body.appendChild(el("p", null, L(cat.text)));
      if (cat.items && cat.items.length) {
        var list = el("ul");
        cat.items.forEach(function (item) { list.appendChild(el("li", null, L(item))); });
        body.appendChild(list);
      }
      card.appendChild(body);
      grid.appendChild(card);
    });

    // Photos: shown only when site-config.js lists some.
    var photos = S.photos || [];
    var gallery = document.getElementById("photo-grid");
    gallery.replaceChildren();
    photos.forEach(function (p) {
      var figure = el("figure", "photo");
      var img = el("img");
      img.src = "images/" + encodeURIComponent(p.file);
      img.alt = L(p.caption) || L(S.name);
      img.loading = "lazy";
      figure.appendChild(img);
      if (p.caption) figure.appendChild(el("figcaption", null, L(p.caption)));
      gallery.appendChild(figure);
    });
    all("[data-photos]").forEach(function (n) { n.hidden = !photos.length; });

    // Good to know
    var strengths = document.getElementById("strengths");
    strengths.replaceChildren();
    S.strengths.forEach(function (s) {
      var box = el("div", "strength");
      box.appendChild(el("div", "strength-icon", s.icon || "✓"));
      box.appendChild(el("h3", null, L(s.title)));
      box.appendChild(el("p", null, L(s.text)));
      strengths.appendChild(box);
    });

    // Hours, with today's row highlighted
    var hours = document.getElementById("hours");
    var today = indiaNow().getDay();
    hours.replaceChildren();
    S.hours.forEach(function (h) {
      var row = el("tr");
      var isToday = (h.dayNumbers || []).indexOf(today) !== -1;
      if (isToday) row.className = "is-today";
      var th = el("th", null, L(h.days));
      if (isToday) th.appendChild(el("span", "today-tag", T("today")));
      row.appendChild(th);
      row.appendChild(el("td", null, L(h.time)));
      hours.appendChild(row);
    });

    // Contact links
    function show(selector, href, label) {
      all(selector).forEach(function (a) {
        a.href = href;
        var target = a.querySelector("[data-label]");
        if (target && label) target.textContent = label;
        a.hidden = false;
      });
    }
    if (S.phone) show("[data-call]", "tel:" + S.phone.replace(/[^\d+]/g, ""), S.phone);
    if (S.whatsapp) {
      var msg = encodeURIComponent(T("hello") + " " + L(S.shortName) + ", " + T("msgEnquiry"));
      show("a[data-whatsapp]", "https://wa.me/" + S.whatsapp.replace(/\D/g, "") + "?text=" + msg);
    }
    if (S.email) show("[data-email]", "mailto:" + S.email, S.email);

    document.getElementById("order-error").hidden = true;
    all("#order-form [aria-invalid]").forEach(function (n) { n.removeAttribute("aria-invalid"); });
  }

  // ---- One-time setup --------------------------------------------------------
  var mapsLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery);
  all("[data-maps-link]").forEach(function (a) { a.href = mapsLink; });
  document.getElementById("map").src =
    "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";

  document.getElementById("lang-toggle").addEventListener("click", function () {
    lang = lang === "en" ? "te" : "en";
    try { window.localStorage.setItem("lang", lang); } catch (e) { /* not remembered */ }
    render();
  });

  // Order form: builds the order as text and hands it to WhatsApp or the email app.
  // Nothing is stored or sent by the website itself.
  var form = document.getElementById("order-form");
  var orderError = document.getElementById("order-error");

  function orderText() {
    var f = form.elements;
    var lines = [
      T("msgTitle") + " " + L(S.shortName),
      "",
      T("msgName") + ": " + f.name.value.trim(),
      T("msgPhone") + ": " + f.phone.value.trim(),
      "",
      T("msgItems") + ":",
      f.items.value.trim(),
    ];
    if (f.pickup.value.trim()) lines.push("", T("msgPickup") + ": " + f.pickup.value.trim());
    lines.push("", T("msgFooter"));
    return lines.join("\n");
  }

  function orderProblem() {
    var f = form.elements;
    if (!f.name.value.trim()) return { field: f.name, text: T("errName") };
    if (!f.phone.validity.valid || f.phone.value.replace(/\D/g, "").length < 10)
      return { field: f.phone, text: T("errPhone") };
    if (!f.items.value.trim()) return { field: f.items, text: T("errItems") };
    return null;
  }

  var senders = {
    whatsapp: S.whatsapp && function (text) {
      window.open("https://wa.me/" + S.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    },
    email: S.email && function (text, name) {
      window.location.href = "mailto:" + S.email +
        "?subject=" + encodeURIComponent(T("msgSubject") + " " + name) +
        "&body=" + encodeURIComponent(text);
    },
  };

  function clearProblem() {
    orderError.hidden = true;
    all("#order-form [aria-invalid]").forEach(function (n) { n.removeAttribute("aria-invalid"); });
  }

  // Check the form and send it. The error is placed directly under the field
  // that needs fixing, so it stays in view above a phone's keyboard.
  function sendOrder(kind) {
    var problem = orderProblem();
    clearProblem();
    if (problem) {
      orderError.textContent = problem.text;
      problem.field.insertAdjacentElement("afterend", orderError);
      problem.field.setAttribute("aria-invalid", "true");
      orderError.hidden = false;
      problem.field.focus({ preventScroll: true });
      problem.field.scrollIntoView({ block: "center" });
      return;
    }
    senders[kind](orderText(), form.elements.name.value.trim());
  }

  all("[data-order-send]").forEach(function (button) {
    var kind = button.getAttribute("data-order-send");
    if (!senders[kind]) return;
    button.hidden = false;
    button.addEventListener("click", function () { sendOrder(kind); });
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.addEventListener("input", clearProblem);

  // The general WhatsApp buttons (header area, contact section, bottom bar) open a
  // plain enquiry. If the customer has already typed an order, send that instead
  // so it is not lost.
  if (senders.whatsapp) {
    all("a[data-whatsapp]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (!form.elements.items.value.trim()) return;
        e.preventDefault();
        sendOrder("whatsapp");
      });
    });
  }

  // On a phone the heading and the three steps fill the screen, so "Order" links
  // go straight to the form fields there.
  all('a[href="#order"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (!window.matchMedia("(max-width: 900px)").matches) return;
      e.preventDefault();
      form.scrollIntoView();
    });
  });

  // Mobile menu
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Header shadow once the page is scrolled
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  render();

  // Fade sections in as they come into view
  var revealables = all(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealables.forEach(function (n) { observer.observe(n); });
  } else {
    revealables.forEach(function (n) { n.classList.add("in"); });
  }

  // Keep the open/closed badge current
  window.setInterval(function () {
    showClosedNote();
    var status = shopStatus();
    if (!status) return;
    document.getElementById("status").classList.toggle("is-closed", !status.open);
    document.getElementById("status-text").textContent = status.text;
  }, 60000);
})();
