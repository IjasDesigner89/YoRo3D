# YoRo 3D

Website for YoRo 3D, a 3D printing studio that sells printed products and offers custom printing services.

## Pages

- `index.html`: landing page with a 3D printer animation in the hero, services, an instant quote calculator, reviews, and a Cal.com booking section.
- `products.html`: product list with category tiles, filters, search, sorting, color choices, custom text for keychains, and a cart drawer.

## Files

- `assets/shop.js`: product catalog, product illustrations, and the cart. Both pages share the cart, which is saved in the browser's `localStorage`.
- `assets/logo.svg`: logo (placeholder).
- `assets/faq-chatbot.js`: FAQ chat button shown on both pages. It answers only from the approved answers in its `APPROVED_FAQ` list; anything else gets a reply pointing to email or a free call. Edit that list to change answers.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

Then go to http://localhost:8000.

## Before going live

- Set `CAL_LINK` in `index.html` to your Cal.com event (for example `your-name/15min`).
- Connect the checkout button in `products.html` to your e-commerce platform (Shopify, Stripe, etc.).
- Replace the placeholder logo, stats, reviews and contact details.
