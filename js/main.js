(function () {
  "use strict";
  var S = window.SITE;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach(function (n) {
      n.textContent = text;
    });
  }

  var addressLine = [S.address.line1, S.address.area, S.address.city, S.address.state, S.address.country]
    .filter(Boolean)
    .join(", ");
  var mapsLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery);

  document.title = S.name + " | Hunter Road, " + S.address.city;
  setText("[data-name]", S.name);
  setText("[data-short-name]", S.shortName);
  setText("[data-tagline]", S.tagline);
  setText("[data-intro]", S.intro);
  setText("[data-address]", addressLine);
  setText("[data-year]", String(new Date().getFullYear()));

  document.querySelectorAll("[data-maps-link]").forEach(function (a) {
    a.href = mapsLink;
  });
  var map = document.getElementById("map");
  if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";

  // Products
  var grid = document.getElementById("product-grid");
  S.categories.forEach(function (cat) {
    var card = el("article", "card");
    card.appendChild(el("div", "card-icon", cat.icon));
    card.appendChild(el("h3", null, cat.name));
    if (cat.text) card.appendChild(el("p", null, cat.text));
    if (cat.items && cat.items.length) {
      var list = el("ul");
      cat.items.forEach(function (item) {
        list.appendChild(el("li", null, item));
      });
      card.appendChild(list);
    }
    grid.appendChild(card);
  });
  setText("[data-catalogue-note]", S.catalogueNote || "");

  // Photos: shown only when site-config.js lists some.
  var photos = S.photos || [];
  if (photos.length) {
    var gallery = document.getElementById("photo-grid");
    photos.forEach(function (p) {
      var figure = el("figure", "photo");
      var img = el("img");
      img.src = "images/" + encodeURIComponent(p.file);
      img.alt = p.caption || S.name;
      img.loading = "lazy";
      figure.appendChild(img);
      if (p.caption) figure.appendChild(el("figcaption", null, p.caption));
      gallery.appendChild(figure);
    });
    document.querySelectorAll("[data-photos]").forEach(function (n) {
      n.hidden = false;
    });
    document.querySelector(".hero").style.backgroundImage =
      "linear-gradient(135deg, rgba(20, 63, 42, 0.92), rgba(31, 95, 63, 0.78)), url('images/" +
      encodeURIComponent(photos[0].file) + "')";
  }

  // Why us
  var strengths = document.getElementById("strengths");
  S.strengths.forEach(function (s) {
    var box = el("div", "strength");
    box.appendChild(el("h3", null, s.title));
    box.appendChild(el("p", null, s.text));
    strengths.appendChild(box);
  });

  // Hours
  var hours = document.getElementById("hours");
  S.hours.forEach(function (h) {
    var row = el("tr");
    row.appendChild(el("th", null, h.days));
    row.appendChild(el("td", null, h.time));
    hours.appendChild(row);
  });

  // Contact actions: shown only once the details are filled in.
  function show(selector, href, label) {
    document.querySelectorAll(selector).forEach(function (a) {
      a.href = href;
      if (label) {
        var target = a.querySelector("[data-label]");
        if (target) target.textContent = label;
      }
      a.hidden = false;
    });
  }
  if (S.phone) show("[data-call]", "tel:" + S.phone.replace(/[^\d+]/g, ""), S.phone);
  if (S.whatsapp) {
    var msg = encodeURIComponent("Hello " + S.shortName + ", I would like to enquire about ");
    show("[data-whatsapp]", "https://wa.me/" + S.whatsapp.replace(/\D/g, "") + "?text=" + msg);
  }
  if (S.email) show("[data-email]", "mailto:" + S.email, S.email);
  if (!S.phone && !S.whatsapp && !S.email) {
    document.querySelectorAll("[data-no-contact]").forEach(function (n) {
      n.hidden = false;
    });
  }

  // Mobile menu
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();
