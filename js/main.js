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
        '<article class="p-card' + (product.featured ? " p-card--featured" : "") + ' reveal"',
        ' data-slug="' + escapeHtml(product.slug) + '"',
        ' style="--d:' + Math.min(index, 8) * 45 + 'ms">',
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
        '<div class="p-actions">',
        '<button class="p-add" type="button" data-add="' + escapeHtml(product.slug) + '"',
        ' aria-label="Add ' + name + ' to your order">Add to order</button>',
        '<div class="qty" data-qty="' + escapeHtml(product.slug) + '" hidden>',
        '<button class="qty__btn" type="button" data-step="-1" data-slug="' + escapeHtml(product.slug) + '"',
        ' aria-label="One less ' + name + '">\u2212</button>',
        '<span class="qty__count">1</span>',
        '<button class="qty__btn" type="button" data-step="1" data-slug="' + escapeHtml(product.slug) + '"',
        ' aria-label="One more ' + name + '">+</button>',
        "</div>",
        '<a class="p-wa" href="' + waLink(orderMessage(product)) + '" target="_blank" rel="noopener"',
        ' aria-label="Order ' + name + ' on WhatsApp (opens in a new tab)">',
        "WhatsApp",
        '<svg class="icon p-arrow" aria-hidden="true"><use href="#i-arrow"></use></svg>',
        "</a>",
        "</div>",
        "</div>",
        "</article>",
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
     Order list
     Quantities are kept in localStorage so a shopper can come back to the tab,
     and the whole list is sent to the shop as one WhatsApp message.
     -------------------------------------------------------------------------- */
  var CART_KEY = "fahzi-order-list";
  var cart = {};

  function productBySlug(slug) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].slug === slug) return PRODUCTS[i];
    }
    return null;
  }

  function priceOf(product) {
    if (!product || !product.price) return null;
    var value = parseFloat(String(product.price).replace(/[^0-9.]/g, ""));
    return isNaN(value) ? null : value;
  }

  function money(value) {
    return "GH\u20b5 " + value.toFixed(2);
  }

  function cartSlugs() {
    return Object.keys(cart);
  }

  function cartCount() {
    return cartSlugs().reduce(function (sum, slug) { return sum + cart[slug]; }, 0);
  }

  /* No total at all while one item is still priced on the day, rather than an
     amount the shop would have to correct. */
  function cartTotal() {
    var slugs = cartSlugs();
    if (!slugs.length) return null;
    var total = 0;
    for (var i = 0; i < slugs.length; i++) {
      var price = priceOf(productBySlug(slugs[i]));
      if (price === null) return null;
      total += price * cart[slugs[i]];
    }
    return total;
  }

  function loadCart() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(CART_KEY) || "{}");
      Object.keys(saved).forEach(function (slug) {
        var qty = parseInt(saved[slug], 10);
        if (productBySlug(slug) && qty > 0) cart[slug] = Math.min(qty, 99);
      });
    } catch (error) {
      /* private mode or storage turned off: the list just will not persist */
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* nothing to do */
    }
  }

  function setQuantity(slug, qty) {
    qty = Math.max(0, Math.min(99, qty));
    if (qty) cart[slug] = qty;
    else delete cart[slug];
    saveCart();
    syncCards();
    renderCart();
  }

  /* Card footer: "Add to order" until there is one, then a stepper. */
  function syncCards() {
    var cards = document.querySelectorAll("#product-grid [data-slug]");
    Array.prototype.forEach.call(cards, function (card) {
      var slug = card.getAttribute("data-slug");
      var qty = cart[slug] || 0;
      var add = card.querySelector("[data-add]");
      var stepper = card.querySelector("[data-qty]");
      var count = card.querySelector(".qty__count");
      if (add) add.hidden = qty > 0;
      if (stepper) stepper.hidden = qty === 0;
      if (count && qty) count.textContent = String(qty);
    });
  }

  function orderListMessage() {
    var lines = cartSlugs().map(function (slug) {
      var product = productBySlug(slug);
      var qty = cart[slug];
      var price = priceOf(product);
      var line = "\u2022 " + qty + " \u00d7 " + product.name +
        (product.size ? " (" + product.size + ")" : "");
      return price === null ? line : line + " \u2014 " + money(price * qty);
    });
    var total = cartTotal();
    var message = "Hello Fahzi\u2019s Natural Spices! I\u2019d like to order:\n\n" + lines.join("\n");
    message += total === null
      ? "\n\nSome of these are priced on the day."
      : "\n\nTotal: " + money(total);
    return message + "\n\nPlease confirm what\u2019s in stock.";
  }

  function cartLines() {
    return cartSlugs().map(function (slug) {
      var product = productBySlug(slug);
      return { product: product, qty: cart[slug], price: priceOf(product) };
    });
  }

  function orderReference() {
    var now = new Date();
    function pad(value) { return value < 10 ? "0" + value : String(value); }
    return "FZ-" + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) +
      "-" + pad(now.getHours()) + pad(now.getMinutes());
  }

  /* --------------------------------------------------------------------------
     Confirm, then hand over a PDF slip plus the same list in WhatsApp
     -------------------------------------------------------------------------- */
  function openConfirm() {
    if (!cartCount()) return;

    var dialog = document.getElementById("confirm");
    var list = document.getElementById("confirm-list");
    if (!dialog || !list) return;

    list.innerHTML = cartLines().map(function (line) {
      return "<li><span>" + line.qty + " \u00d7 " + escapeHtml(line.product.name) +
        (line.product.size ? " <em>(" + escapeHtml(line.product.size) + ")</em>" : "") +
        "</span><span>" + (line.price === null ? "Priced on the day" : money(line.price * line.qty)) +
        "</span></li>";
    }).join("");

    var total = cartTotal();
    var totalEl = document.getElementById("confirm-total");
    if (totalEl) totalEl.textContent = total === null ? "Some items priced on the day" : money(total);

    var note = document.getElementById("confirm-note");
    if (note) {
      note.textContent = "Sending saves an order PDF to your device and opens WhatsApp with the same list, " +
        "addressed to Fahzi's Natural Spices.";
    }

    var cartDialog = document.getElementById("cart");
    if (cartDialog && cartDialog.open) cartDialog.close();

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("cart-is-open");

    var back = document.getElementById("confirm-back");
    if (back) back.focus();
  }

  function closeConfirm() {
    var dialog = document.getElementById("confirm");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("cart-is-open");
  }

  /* PDF strings are Latin-1 only, so the cedi sign is written as GHS. */
  function pdfText(value) {
    return String(value)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u00d7/g, "x")
      .replace(/\u00b7/g, "-")
      .replace(/\u2022/g, "-")
      .replace(/\u20b5/g, "GHS ")
      .replace(/[^\x20-\x7e]/g, "")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function pdfWrap(value, maxChars) {
    var words = String(value).split(/\s+/);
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
    return lines;
  }

  function pdfMoney(value) {
    return "GHS " + value.toFixed(2);
  }

  function orderPdfBlob(reference) {
    var now = new Date();
    var when = now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) +
      ", " + now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    var total = cartTotal();
    var body = [];

    function text(x, y, size, bold, value) {
      body.push("BT /" + (bold ? "F1" : "F2") + " " + size + " Tf " + x + " " + y +
        " Td (" + pdfText(value) + ") Tj ET");
    }
    function rule(y) {
      body.push("0.7 w 56 " + y + " m 539 " + y + " l S");
    }

    var y = 792;
    text(56, y, 20, true, "FAHZI'S NATURAL SPICES");
    y -= 17;
    text(56, y, 10, false, "Homemade spices & pastes - Spintex, Accra - +233 535 883 926");
    y -= 14;
    rule(y);
    y -= 30;
    text(56, y, 14, true, "Order " + reference);
    y -= 16;
    text(56, y, 10, false, "Placed " + when);
    y -= 28;

    text(56, y, 9, true, "ITEM");
    text(352, y, 9, true, "QTY");
    text(392, y, 9, true, "PRICE");
    text(462, y, 9, true, "LINE TOTAL");
    y -= 8;
    rule(y);
    y -= 18;

    cartLines().forEach(function (line) {
      var label = line.product.name + (line.product.size ? " (" + line.product.size + ")" : "");
      var wrapped = pdfWrap(label, 46);
      text(56, y, 10, false, wrapped[0]);
      text(352, y, 10, false, String(line.qty));
      text(392, y, 10, false, line.price === null ? "-" : pdfMoney(line.price));
      text(462, y, 10, false, line.price === null ? "on the day" : pdfMoney(line.price * line.qty));
      y -= 15;
      for (var i = 1; i < wrapped.length; i++) {
        text(56, y, 10, false, wrapped[i]);
        y -= 15;
      }
    });

    y -= 6;
    rule(y);
    y -= 22;
    text(352, y, 12, true, "TOTAL");
    text(462, y, 12, true, total === null ? "on the day" : pdfMoney(total));
    y -= 30;

    if (total === null) {
      text(56, y, 9, false, "Some items are priced on the day - please confirm the total with us.");
      y -= 15;
    }
    text(56, y, 9, false, "Pick up in Spintex, Accra - or ask us about getting it to you.");
    y -= 15;
    text(56, y, 9, false, "WhatsApp +233 535 883 926 with any changes to this order.");

    var content = body.join("\n");
    var objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] " +
        "/Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
      "<< /Length " + (content.length + 1) + " >>\nstream\n" + content + "\nendstream",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    ];

    var pdf = "%PDF-1.4\n";
    var offsets = [];
    objects.forEach(function (object, index) {
      offsets.push(pdf.length);
      pdf += (index + 1) + " 0 obj\n" + object + "\nendobj\n";
    });

    var xref = pdf.length;
    pdf += "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
    offsets.forEach(function (offset) {
      pdf += ("0000000000" + offset).slice(-10) + " 00000 n \n";
    });
    pdf += "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";

    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadPdf(blob, filename) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 8000);
  }

  function submitOrder() {
    if (!cartCount()) return;

    var reference = orderReference();
    downloadPdf(orderPdfBlob(reference), "fahzi-order-" + reference + ".pdf");

    /* A real link keeps the page where it is, like the other WhatsApp buttons. */
    var href = waLink(orderListMessage());
    var link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();

    var jars = cartCount();
    cart = {};
    saveCart();
    syncCards();
    renderCart();
    closeConfirm();

    showToast("Order " + reference + " saved as a PDF and opened in WhatsApp with your " +
      jars + (jars === 1 ? " jar." : " jars."));

    var opener = document.getElementById("cart-open");
    if (opener) opener.focus();
  }

  function renderCart() {
    var lines = document.getElementById("cart-lines");
    if (!lines) return;

    var empty = document.getElementById("cart-empty");
    var foot = document.getElementById("cart-foot");
    var badge = document.getElementById("cart-count");
    var openButton = document.getElementById("cart-open");
    var totalEl = document.getElementById("cart-total");
    var count = cartCount();

    if (badge) {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    }
    if (openButton) {
      openButton.setAttribute("aria-label", count
        ? "Your order, " + count + (count === 1 ? " item" : " items")
        : "Your order (empty)");
    }

    lines.innerHTML = cartSlugs().map(function (slug) {
      var product = productBySlug(slug);
      var price = priceOf(product);
      var name = escapeHtml(product.name);
      var thumb = product.image
        ? '<img src="' + escapeHtml(product.image) + '" alt="" width="120" height="120" loading="lazy" decoding="async">'
        : jarSVG(product);

      return [
        '<li class="cart-line">',
        '<div class="p-media cart-line__media" data-tone="' + escapeHtml(product.tone || "gold") + '">' + thumb + "</div>",
        '<div class="cart-line__info">',
        '<p class="cart-line__name">' + name + "</p>",
        '<p class="cart-line__meta">' + escapeHtml(product.size || "") +
          (product.size ? " \u00b7 " : "") +
          (price === null ? "Priced on the day" : money(price) + " each") + "</p>",
        '<button class="cart-line__remove" type="button" data-remove="' + escapeHtml(slug) + '">Remove</button>',
        "</div>",
        '<div class="qty qty--sm">',
        '<button class="qty__btn" type="button" data-step="-1" data-slug="' + escapeHtml(slug) + '"',
        ' aria-label="One less ' + name + '">\u2212</button>',
        '<span class="qty__count">' + cart[slug] + "</span>",
        '<button class="qty__btn" type="button" data-step="1" data-slug="' + escapeHtml(slug) + '"',
        ' aria-label="One more ' + name + '">+</button>',
        "</div>",
        "</li>",
      ].join("");
    }).join("");

    if (empty) empty.hidden = count > 0;
    if (foot) foot.hidden = count === 0;

    var total = cartTotal();
    if (totalEl) totalEl.textContent = total === null ? "Some items priced on the day" : money(total);
  }

  function openCart() {
    var dialog = document.getElementById("cart");
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("cart-is-open");
    var close = document.getElementById("cart-close");
    if (close) close.focus();
  }

  function closeCart() {
    var dialog = document.getElementById("cart");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("cart-is-open");
  }

  function initCart() {
    loadCart();

    var dialog = document.getElementById("cart");
    var openButton = document.getElementById("cart-open");
    var closeButton = document.getElementById("cart-close");

    if (openButton) openButton.addEventListener("click", openCart);
    if (closeButton) closeButton.addEventListener("click", closeCart);

    if (dialog) {
      dialog.addEventListener("close", function () {
        document.body.classList.remove("cart-is-open");
      });
      /* a tap on the dimmed page behind the panel */
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) closeCart();
      });
    }

    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;

      var add = target.closest("[data-add]");
      if (add) {
        var addSlug = add.getAttribute("data-add");
        setQuantity(addSlug, (cart[addSlug] || 0) + 1);
        return;
      }

      var step = target.closest("[data-step]");
      if (step) {
        var stepSlug = step.getAttribute("data-slug");
        var host = step.closest("[data-slug]");
        if (!stepSlug && host) stepSlug = host.getAttribute("data-slug");
        if (stepSlug) {
          setQuantity(stepSlug, (cart[stepSlug] || 0) + parseInt(step.getAttribute("data-step"), 10));
        }
        return;
      }

      var remove = target.closest("[data-remove]");
      if (remove) setQuantity(remove.getAttribute("data-remove"), 0);
    });

    /* links inside the panel (the empty-state "browse the range") close it */
    if (dialog) {
      dialog.addEventListener("click", function (event) {
        var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
        if (link) closeCart();
      });
    }

    /* submit -> confirm -> PDF + WhatsApp */
    var submit = document.getElementById("cart-submit");
    if (submit) submit.addEventListener("click", openConfirm);

    var confirmDialog = document.getElementById("confirm");
    var backButton = document.getElementById("confirm-back");
    var sendButton = document.getElementById("confirm-send");
    if (backButton) {
      backButton.addEventListener("click", function () {
        closeConfirm();
        openCart();
      });
    }
    if (sendButton) sendButton.addEventListener("click", submitOrder);

    if (confirmDialog) {
      confirmDialog.addEventListener("close", function () {
        if (!document.getElementById("cart").open) {
          document.body.classList.remove("cart-is-open");
        }
      });
      confirmDialog.addEventListener("click", function (event) {
        if (event.target === confirmDialog) closeConfirm();
      });
    }

    renderCart();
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

  initCart();
  renderProducts();
  syncCards();
  initNav();
  initScrollEffects();
  initYear();
})();
