/* =============================================================================
   FAHZI'S NATURAL SPICES — PRODUCT DATA
   -----------------------------------------------------------------------------
   This is the only file you need to edit to change the product grid.
   Add, remove or rename a product here and the page updates itself.

   Each product takes these fields:

     name         The product name shown on the card (required).
     slug         Short unique id, lowercase with dashes (required).
     shortName    Optional shorter name for the jar label. Falls back to `name`.
     description  One or two short sentences (required).
     image        Path to a real photo, e.g. "assets/products/hausa-koko-paste.jpg".
                  Leave it as "" to use the built-in jar illustration.
     price        Optional. Leave as "" to hide prices (that is how it ships).
                  Once you have prices, write them exactly as you want them seen,
                  for example: price: "GH₵ 25.00",
     tone         Jar label colour: "gold", "ember", "cocoa", "olive" or "sand".
     featured     true makes the card wide and prominent. Use for one product.
     badge        Optional small label on the card, e.g. "The flagship".

   HOW TO ADD A REAL PHOTO
   1. Put the photo in assets/products/ (square or 4:3 works best, ~800px wide).
   2. Set that product's image to the path, e.g.
        image: "assets/products/hausa-koko-paste.jpg",
   3. Save and reload — the illustration is replaced automatically.

   HOW TO ADD A PRICE
   Set `price` on any product, e.g.  price: "GH₵ 25.00",
   Nothing else needs to change. Leaving `price` as "" displays no price.

   DO NOT put the WhatsApp number in more than one place — it is set once below.
   ============================================================================= */

/* WhatsApp number in international format: no "+", no leading zero, no spaces. */
const WHATSAPP_NUMBER = "233535883926";

const PRODUCTS = [
  {
    name: "Hausa Koko Paste",
    slug: "hausa-koko-paste",
    shortName: "Hausa Koko Paste",
    description: "A smooth, ready-to-cook millet paste for the classic spiced porridge. Our flagship, in the large jars.",
    image: "", // e.g. "assets/products/hausa-koko-paste.jpg"
    price: "", // e.g. "GH₵ 25.00"
    tone: "gold",
    featured: true,
    badge: "The flagship",
  },
  {
    name: "Hausa Koko",
    slug: "hausa-koko-spice",
    shortName: "Hausa Koko",
    description: "The spice blend that gives Hausa koko its warm, peppery depth — spoon it into the pot.",
    image: "",
    price: "",
    tone: "sand",
  },
  {
    name: "Tom Brown",
    slug: "tom-brown",
    shortName: "Tom Brown",
    description: "A roasted maize, groundnut and spice blend for a hearty, comforting bowl of porridge.",
    image: "",
    price: "",
    tone: "cocoa",
  },
  {
    name: "Fish Seasoning",
    slug: "fish-seasoning",
    shortName: "Fish Seasoning",
    description: "A savoury seasoning to rub into fish before it goes on the grill or into the pan.",
    image: "",
    price: "",
    tone: "ember",
  },
  {
    name: "All Purpose Spices",
    slug: "all-purpose-spices",
    shortName: "All Purpose Spices",
    description: "One dependable blend for stews, rice, soups and everyday cooking.",
    image: "",
    price: "",
    tone: "gold",
  },
  {
    name: "Shrimp Powder",
    slug: "shrimp-powder",
    shortName: "Shrimp Powder",
    description: "Ground dried shrimp for a deep, savoury base in soups, stews and sauces.",
    image: "",
    price: "",
    tone: "ember",
  },
  {
    name: "Herring Powder (Momoni)",
    slug: "herring-powder-momoni",
    shortName: "Herring Powder",
    description: "Powdered fermented herring — that unmistakable momoni flavour, ready to spoon in.",
    image: "",
    price: "",
    tone: "olive",
  },
  {
    name: "Shito Mix",
    slug: "shito-mix",
    shortName: "Shito Mix",
    description: "A spice mix for making shito at home, with the heat and depth already balanced.",
    image: "",
    price: "",
    tone: "ember",
  },
  {
    name: "Cinnamon Powder",
    slug: "cinnamon-powder",
    shortName: "Cinnamon Powder",
    description: "Warm, sweet cinnamon for porridge, drinks and baking.",
    image: "",
    price: "",
    tone: "cocoa",
  },
  {
    name: "Turmeric Powder",
    slug: "turmeric-powder",
    shortName: "Turmeric Powder",
    description: "Bright, earthy turmeric to colour and season your cooking.",
    image: "",
    price: "",
    tone: "gold",
  },
  {
    name: "Ginger Paste",
    slug: "ginger-paste",
    shortName: "Ginger Paste",
    description: "Fresh ginger blended smooth — ready for marinades, drinks and stews.",
    image: "",
    price: "",
    tone: "sand",
  },
  {
    name: "Garlic Paste",
    slug: "garlic-paste",
    shortName: "Garlic Paste",
    description: "Smooth, fresh garlic paste. No peeling, no pounding.",
    image: "",
    price: "",
    tone: "olive",
  },
];
