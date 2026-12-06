# Fahzi’s Natural Spices

A one-page website for Fahzi’s Natural Spices — homemade spices and food products from Spintex, Accra, Ghana. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

## Run it

Just open `index.html` in a browser.

To serve it locally (recommended, so everything loads the same way it will online):

```bash
python3 -m http.server 3000
# then open http://localhost:3000
```

Any static host works — Netlify, Cloudflare Pages, GitHub Pages, or plain web hosting. Upload the folder as-is; all asset paths are relative, so it also works from a subfolder.

## Files

```
index.html            page markup (hero, products, about, contact…)
css/styles.css        all styling
js/main.js            renders the product grid + mobile menu + scroll animations
data/products.js      ← all product data lives here
assets/flyer.jpg      the flyer / range shot
assets/hero-spices.jpg  hero background
assets/products/      real product photos, one per product
```

## Edit products, photos and prices

Everything product-related is in **`data/products.js`**.

**Add or rename a product** — add an entry to the `PRODUCTS` list:

```js
{
  name: "Hausa Koko Paste",
  slug: "hausa-koko-paste",
  shortName: "Hausa Koko Paste",
  description: "A smooth, ready-to-cook millet paste…",
  image: "",
  imageAlt: "",   // describe what the photo actually shows
  size: "150 g",  // as printed on the label; "" shows nothing
  price: "GH₵ 30.00",
  tone: "gold",
}
```

**Add a real product photo**

1. Put the photo in `assets/products/` (square, about 800 × 800 px, under ~200 KB).
2. Point the product at it:

```js
image: "assets/products/hausa-koko-paste.jpg",
```

The illustrated jar is replaced automatically. Every product without a photo keeps the drawn jar.

The ten real packshots in `assets/products/` were cropped to a square and saved at 1000 px / about 60–180 KB each. Give `imageAlt` a sentence describing the actual jar, so the card still makes sense with images off.

**Add a price**

Set `price` on the product, written exactly as you want it displayed:

```js
price: "GH₵ 25.00",
```

Leave `price: ""` to show no price for that product (Herring Powder, Cinnamon Powder and the four not yet photographed are blank).

**Change the WhatsApp number** — it is set once, at the top of `data/products.js`:

```js
const WHATSAPP_NUMBER = "233535883926"; // no +, no leading 0, no spaces
```

The display number `+233 535 883 926` in `index.html` is a link (`tel:`) and is written out in the hero/contact copy.

## Notes

- Ordering is by WhatsApp only; every product card opens a chat with a prefilled message for that product.
- No tracking, no cookies, no analytics; the only external request is Google Fonts (with system-font fallbacks if it fails).
- Scroll animations respect the visitor’s “reduce motion” setting.
