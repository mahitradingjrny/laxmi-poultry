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

    // Consultation fee and UPI payment box. The box is shown only once
    // site-config.js has a UPI ID; the fee line only once a fee is set.
    var consult = S.consultation || {};
    var upiId = /^[\w.\-]+@[\w.\-]+$/.test(consult.upiId || "") ? consult.upiId : "";
    var fee = Number(consult.fee) > 0 ? Number(consult.fee) : 0;
    var feeLine = document.getElementById("consult-fee");
    feeLine.textContent = fee ? T("payFee").replace("{fee}", fee.toLocaleString("en-IN")) : "";
    // Price list: one row per entry in `consultation.prices`. A row whose amount
    // is not a number is left out rather than shown with a wrong price.
    var priceRows = document.getElementById("consult-prices");
    priceRows.replaceChildren();
    (consult.prices || []).forEach(function (p) {
      var amount = Number(p.amount);
      if (p.amount === "" || p.amount == null || !(amount >= 0)) return;
      var row = el("tr");
      var th = el("th", null, L(p.name));
      if (p.text) th.appendChild(el("span", "price-desc", L(p.text)));
      row.appendChild(th);
      var price = amount ? "₹" + amount.toLocaleString("en-IN") : T("priceFree");
      var max = Number(p.amountMax);
      if (amount && max > amount) price += " – ₹" + max.toLocaleString("en-IN");  // a range
      row.appendChild(el("td", null, price));
      priceRows.appendChild(row);
    });
    var hasPrices = priceRows.children.length > 0;
    document.getElementById("consult-prices-block").hidden = !hasPrices;
    // The single fee line would repeat the list, so it shows only without one.
    feeLine.hidden = !fee || hasPrices;
    document.getElementById("consult-pay").hidden = !upiId;
    if (upiId) {
      document.getElementById("consult-upi").textContent = upiId;
      var qr = document.getElementById("consult-qr");
      if (consult.upiQr) {
        qr.src = "images/" + encodeURIComponent(consult.upiQr);
        qr.alt = T("payQrAlt");
      }
      qr.hidden = !consult.upiQr;
      // The pay link only works where a UPI app is installed, so phones only.
      var payLink = document.getElementById("consult-pay-link");
      payLink.href = "upi://pay?pa=" + upiId +
        "&pn=" + encodeURIComponent(consult.upiName || S.name.en) +
        (fee ? "&am=" + fee.toFixed(2) : "") +
        "&cu=INR&tn=" + encodeURIComponent("Consultation");
      payLink.hidden = !/Android|iPhone|iPad/i.test(navigator.userAgent);
    }

    forms.forEach(function (f) { f.clear(); });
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

  // Order and consultation forms: each builds its request as text and hands it to
  // WhatsApp or the email app. Nothing is stored or sent by the website itself.
  var senders = {
    whatsapp: S.whatsapp && function (text) {
      window.open("https://wa.me/" + S.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    },
    email: S.email && function (text, subject) {
      window.location.href = "mailto:" + S.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(text);
    },
  };

  function phoneBad(field) {
    return !field.validity.valid || field.value.replace(/\D/g, "").length < 10;
  }

  // Wires up one form. `opts`: form and error element ids, the attribute on its
  // send buttons, `problem(fields)` and `text(fields)`, and the email subject key.
  function setupForm(opts) {
    var form = document.getElementById(opts.form);
    var error = document.getElementById(opts.error);

    function clear() {
      error.hidden = true;
      all("#" + opts.form + " [aria-invalid]").forEach(function (n) { n.removeAttribute("aria-invalid"); });
    }

    // Check the form and send it. The error is placed directly under the field
    // that needs fixing, so it stays in view above a phone's keyboard.
    function send(kind) {
      var problem = opts.problem(form.elements);
      clear();
      if (problem) {
        error.textContent = problem.text;
        problem.field.insertAdjacentElement("afterend", error);
        problem.field.setAttribute("aria-invalid", "true");
        error.hidden = false;
        problem.field.focus({ preventScroll: true });
        problem.field.scrollIntoView({ block: "center" });
        return;
      }
      senders[kind](opts.text(form.elements), T(opts.subject) + " " + form.elements.name.value.trim());
    }

    all("[" + opts.buttons + "]").forEach(function (button) {
      var kind = button.getAttribute(opts.buttons);
      if (!senders[kind]) return;
      button.hidden = false;
      button.addEventListener("click", function () { send(kind); });
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("input", clear);

    var api = { form: form, send: send, clear: clear };
    forms.push(api);
    return api;
  }

  var forms = [];

  var order = setupForm({
    form: "order-form",
    error: "order-error",
    buttons: "data-order-send",
    subject: "msgSubject",
    problem: function (f) {
      if (!f.name.value.trim()) return { field: f.name, text: T("errName") };
      if (phoneBad(f.phone)) return { field: f.phone, text: T("errPhone") };
      if (!f.items.value.trim()) return { field: f.items, text: T("errItems") };
      return null;
    },
    text: function (f) {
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
    },
  });
  var form = order.form;

  var consultation = setupForm({
    form: "consult-form",
    error: "consult-error",
    buttons: "data-consult-send",
    subject: "cMsgSubject",
    problem: function (f) {
      if (!f.name.value.trim()) return { field: f.name, text: T("errName") };
      if (phoneBad(f.phone)) return { field: f.phone, text: T("errPhone") };
      if (!f.animal.value.trim()) return { field: f.animal, text: T("errAnimal") };
      if (!f.details.value.trim()) return { field: f.details, text: T("errDetails") };
      return null;
    },
    text: function (f) {
      var lines = [
        T("cMsgTitle") + " " + L(S.shortName),
        "",
        T("msgName") + ": " + f.name.value.trim(),
        T("msgPhone") + ": " + f.phone.value.trim(),
        T("cMsgAnimal") + ": " + f.animal.value.trim(),
        "",
        T("cMsgDetails") + ":",
        f.details.value.trim(),
      ];
      if (f.time.value.trim()) lines.push("", T("cMsgTime") + ": " + f.time.value.trim());
      return lines.join("\n");
    },
  });

  // Copy the UPI ID. Where the browser cannot copy, the ID can still be selected by hand.
  document.getElementById("consult-copy").addEventListener("click", function () {
    var button = this;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(document.getElementById("consult-upi").textContent).then(function () {
      button.textContent = T("payCopied");
      window.setTimeout(function () { button.textContent = T("payCopy"); }, 2000);
    }, function () { /* copying refused: leave the button as it is */ });
  });

  // The general WhatsApp buttons (header area, contact section, bottom bar) open a
  // plain enquiry. If the customer has already typed an order, send that instead
  // so it is not lost.
  if (senders.whatsapp) {
    all("a[data-whatsapp]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (!form.elements.items.value.trim()) return;
        e.preventDefault();
        order.send("whatsapp");
      });
    });
  }

  // On a phone the heading and the three steps fill the screen, so "Order" and
  // "Consult" links go straight to the form fields there.
  [["#order", form], ["#consult", consultation.form]].forEach(function (pair) {
    all('a[href="' + pair[0] + '"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (!window.matchMedia("(max-width: 900px)").matches) return;
        e.preventDefault();
        pair[1].scrollIntoView();
      });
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
