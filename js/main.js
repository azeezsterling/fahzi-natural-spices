/* =============================================================================
   Fahzi's Natural Spices — page behaviour
   Renders the product grid from data/products.js, powers the mobile menu,
   scroll-reveal animations and the sticky WhatsApp button behaviour.
   No dependencies.
   ============================================================================= */
(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     Helpers
     -------------------------------------------------------------------------- */
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function waLink(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  /* The size goes into the message too, so two jars of the same paste
     (the 1 litre and the 2 litre) can never be mixed up. */
  function orderMessage(product) {
    var name = product.name + (product.size ? " (" + product.size + ")" : "");
    return "Hello Fahzi\u2019s Natural Spices! I\u2019d like to order " + name + ".";
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Wrap a product name onto up to `maxLines` lines for the jar label. */
  function wrapLabel(text, maxChars, maxLines) {
    var words = String(text).split(/\s+/);
    var lines = [];
    var line = "";

    words.forEach(function (word) {
      var next = line ? line + " " + word : word;
      if (next.length > maxChars && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);

    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "\u2026";
    }
    return lines;
  }

  /* The built-in jar illustration used until a real product photo is added. */
  function jarSVG(product) {
    var id = "jar-shine-" + product.slug;
    var lines = wrapLabel(product.shortName || product.name, 11, 3);
    var startY = 142 - (lines.length - 1) * 8;
    var labelText = lines.map(function (line, i) {
      return '<tspan x="110" y="' + (startY + i * 17) + '">' + escapeHtml(line) + "</tspan>";
    }).join("");

    return [
      '<svg class="jar" viewBox="0 0 220 252" aria-hidden="true" focusable="false">',
      '<defs>',
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0">',
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".5"/>',
      '<stop offset=".22" stop-color="#ffffff" stop-opacity=".12"/>',
      '<stop offset=".62" stop-color="#000000" stop-opacity=".06"/>',
      '<stop offset=".88" stop-color="#ffffff" stop-opacity=".22"/>',
      '<stop offset="1" stop-color="#ffffff" stop-opacity=".05"/>',
      "</linearGradient>",
      "</defs>",
      '<ellipse cx="110" cy="238" rx="66" ry="9" fill="#3a2418" opacity=".18"/>',
      '<rect x="56" y="14" width="108" height="30" rx="9" fill="var(--lid)"/>',
      '<rect x="56" y="14" width="108" height="9" rx="4.5" fill="#ffffff" opacity=".22"/>',
      '<rect x="42" y="42" width="136" height="190" rx="26" fill="var(--jar)"/>',
      '<rect x="50" y="78" width="120" height="146" rx="16" fill="var(--content)" opacity=".55"/>',
      '<rect x="58" y="90" width="104" height="114" rx="7" fill="#fdf8ef"/>',
      '<text x="110" y="112" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif"',
      ' font-size="7.5" letter-spacing="1.7" fill="#9a7a58">FAHZI\u2019S</text>',
      '<text text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="14.5"',
      ' font-weight="600" fill="#33200f">' + labelText + "</text>",
      '<rect x="76" y="172" width="68" height="1.2" rx=".6" fill="#d9a13b" opacity=".8"/>',
      '<text x="110" y="188" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif"',
      ' font-size="5.5" letter-spacing="1.2" fill="#b09578">NATURAL SPICES</text>',
      '<rect x="42" y="42" width="136" height="190" rx="26" fill="url(#' + id + ')"/>',
      "</svg>",
    ].join("");
  }

  /* --------------------------------------------------------------------------
     Product grid
     -------------------------------------------------------------------------- */
  function renderProducts() {
    var grid = document.getElementById("product-grid");
    if (!grid || typeof PRODUCTS === "undefined") return;

    grid.innerHTML = PRODUCTS.map(function (product, index) {
      var name = escapeHtml(product.name);
      var media = product.image
        ? '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.imageAlt || product.name) + '" width="600" height="600" loading="lazy" decoding="async">'
        : jarSVG(product);

      return [
        '<a class="p-card' + (product.featured ? " p-card--featured" : "") + ' reveal"',
        ' style="--d:' + Math.min(index, 8) * 45 + 'ms"',
        ' href="' + waLink(orderMessage(product)) + '"',
        ' target="_blank" rel="noopener"',
        ' aria-label="Order ' + name + ' on WhatsApp (opens in a new tab)">',
        '<div class="p-media" data-tone="' + escapeHtml(product.tone || "gold") + '">' + media + "</div>",
        '<div class="p-body">',
        product.badge ? '<p class="p-badge">' + escapeHtml(product.badge) + "</p>" : "",
        "<h3>" + name + "</h3>",
        (product.size || product.price)
          ? '<p class="p-meta">' +
            (product.size ? '<span class="p-size">' + escapeHtml(product.size) + "</span>" : "") +
            (product.price ? '<span class="p-price">' + escapeHtml(product.price) + "</span>" : "") +
            "</p>"
          : "",
        '<p class="p-desc">' + escapeHtml(product.description) + "</p>",
        '<p class="p-foot">',
        '<span class="p-cta">Order on WhatsApp</span>',
        '<svg class="icon p-arrow" aria-hidden="true"><use href="#i-arrow"></use></svg>',
        "</p>",
        "</div>",
        "</a>",
      ].join("");
    }).join("");

    /* Closing card: a filler that keeps the grid rows complete and gives
       anyone who can't decide a one-tap way to ask. */
    var ask = [
      '<a class="p-ask reveal" href="' + waLink("Hello Fahzi\u2019s Natural Spices! I\u2019d like some help choosing what to order.") + '"',
      ' target="_blank" rel="noopener"',
      ' aria-label="Ask us what to order on WhatsApp (opens in a new tab)">',
      '<p class="p-ask__label">Not sure where to start?</p>',
      '<h3>Let us help you choose</h3>',
      '<p>Tell us what you\u2019re cooking and we\u2019ll point you to the right jar.</p>',
      '<span class="p-ask__cta">Ask on WhatsApp',
      '<svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></span>',
      "</a>",
    ].join("");

    grid.innerHTML += ask;
  }

  /* --------------------------------------------------------------------------
     Mobile navigation
     -------------------------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) setOpen(false);
    });
  }

  /* --------------------------------------------------------------------------
     Scroll reveal + header shadow
     -------------------------------------------------------------------------- */
  function initScrollEffects() {
    var items = document.querySelectorAll(".reveal");
    var canAnimate = "IntersectionObserver" in window && !reducedMotion;

    if (!canAnimate) {
      items.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

      items.forEach(function (el) { observer.observe(el); });
    }

    var header = document.getElementById("site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function initYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  renderProducts();
  initNav();
  initScrollEffects();
  initYear();
})();
