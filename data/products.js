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
     size         Optional jar weight/size as printed on the label, e.g. "150 g".
                  Leave as "" to show nothing.
     price        Optional. Leave as "" to hide the price for that product.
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
    size: "2 Litres",
    shortName: "Hausa Koko Paste",
    description: "A smooth, ready-to-cook millet paste for the classic spiced porridge. Our flagship, in the large jars.",
    image: "assets/products/hausa-koko-paste.jpg",
    imageAlt: "A 2-litre jar of Fahzi’s Hausa Koko Paste, with a yellow label showing a bowl of the millet porridge.",
    price: "GH₵ 80.00",
    tone: "gold",
    featured: true,
    badge: "The flagship",
  },
  {
    name: "Hausa Koko Paste",
    slug: "hausa-koko-paste-1l",
    size: "1 Litre",
    shortName: "Hausa Koko Paste",
    description: "The same millet paste in a smaller jar — a few breakfasts’ worth, easy to finish while it is fresh.",
    image: "assets/products/hausa-koko-paste-1l.jpg",
    imageAlt: "A 1-litre jar of Fahzi’s Hausa Koko Paste with a yellow label and a yellow seal across the lid.",
    price: "GH₵ 40.00",
    tone: "gold",
  },
  {
    name: "Hausa Koko",
    slug: "hausa-koko-spice",
    size: "",
    shortName: "Hausa Koko",
    description: "The spice blend that gives Hausa koko its warm, peppery depth — spoon it into the pot.",
    image: "",
    price: "",
    tone: "sand",
  },
  {
    name: "Tom Brown",
    slug: "tom-brown",
    size: "",
    shortName: "Tom Brown",
    description: "A roasted maize, groundnut and spice blend for a hearty, comforting bowl of porridge.",
    image: "",
    price: "",
    tone: "cocoa",
  },
  {
    name: "Fish Seasoning",
    slug: "fish-seasoning",
    size: "",
    shortName: "Fish Seasoning",
    description: "A savoury seasoning to rub into fish before it goes on the grill or into the pan.",
    image: "",
    price: "",
    tone: "ember",
  },
  {
    name: "All Purpose Spices",
    slug: "all-purpose-spices",
    size: "",
    shortName: "All Purpose Spices",
    description: "One dependable blend for stews, rice, soups and everyday cooking.",
    image: "assets/products/all-purpose-spices.jpg",
    imageAlt: "A jar of Fahzi’s All Purpose Spices with a black label, on a cream background.",
    price: "GH₵ 30.00",
    tone: "gold",
  },
  {
    name: "Kebab Spices",
    slug: "kebab-spices",
    size: "",
    shortName: "Kebab Spices",
    description: "A warm, peppery blend for suya and grilled kebabs — rub it on and let it sit before the fire.",
    image: "assets/products/kebab-spices.jpg",
    imageAlt: "A jar of Fahzi’s Kebab Spices with a white label and dark red lettering.",
    price: "GH₵ 60.00",
    tone: "ember",
  },
  {
    name: "Shrimp Powder",
    slug: "shrimp-powder",
    size: "150 g",
    shortName: "Shrimp Powder",
    description: "Ground dried shrimp for a deep, savoury base in soups, stews and sauces.",
    image: "assets/products/shrimp-powder.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Shrimp Powder with an orange label showing dried shrimp and a bowl of the ground powder.",
    price: "GH₵ 50.00",
    tone: "ember",
  },
  {
    name: "Herring Powder (Momoni)",
    slug: "herring-powder-momoni",
    size: "150 g",
    shortName: "Herring Powder",
    description: "Powdered fermented herring — that unmistakable momoni flavour, ready to spoon in.",
    image: "assets/products/herring-powder-momoni.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Herring Powder with a blue label showing dried herring and a bowl of the ground powder.",
    price: "",
    tone: "olive",
  },
  {
    name: "Shito Mix",
    slug: "shito-mix",
    size: "",
    shortName: "Shito Mix",
    description: "A spice mix for making shito at home, with the heat and depth already balanced.",
    image: "",
    price: "",
    tone: "ember",
  },
  {
    name: "Cinnamon Powder",
    slug: "cinnamon-powder",
    size: "150 g",
    shortName: "Cinnamon Powder",
    description: "Warm, sweet cinnamon for porridge, drinks and baking.",
    image: "assets/products/cinnamon-powder.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Cinnamon Powder with a dark red label showing cinnamon sticks and a bowl of the ground spice.",
    price: "",
    tone: "cocoa",
  },
  {
    name: "Turmeric Powder",
    slug: "turmeric-powder",
    size: "150 g",
    shortName: "Turmeric Powder",
    description: "Bright, earthy turmeric to colour and season your cooking.",
    image: "assets/products/turmeric-powder.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Turmeric Powder with a brown label showing fresh turmeric root and a bowl of the bright yellow powder.",
    price: "GH₵ 20.00",
    tone: "gold",
  },
  {
    name: "Ginger Paste",
    slug: "ginger-paste",
    size: "150 g",
    shortName: "Ginger Paste",
    description: "Fresh ginger blended smooth — ready for marinades, drinks and stews.",
    image: "assets/products/ginger-paste.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Ginger Paste with a brown label showing fresh ginger root and a small bowl of the paste.",
    price: "GH₵ 30.00",
    tone: "sand",
  },
  {
    name: "Garlic Paste",
    slug: "garlic-paste",
    size: "150 g",
    shortName: "Garlic Paste",
    description: "Smooth, fresh garlic paste. No peeling, no pounding.",
    image: "assets/products/garlic-paste.jpg",
    imageAlt: "A 150 g jar of Fahzi’s Garlic Paste with a brown label showing fresh garlic bulbs and a small bowl of the paste.",
    price: "GH₵ 20.00",
    tone: "olive",
  },
];
