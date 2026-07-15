# Abdul Salam Handicrafts — Next.js site

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy

Easiest option: push this folder to a GitHub repo and import it at
https://vercel.com/new — it will detect Next.js automatically and give you
a live URL. You can later point your own domain at it from the Vercel
dashboard.

## Where to edit things

- **Products, prices, categories, phone numbers, address** →
  `lib/data.js`. Add a `price` value in the objects and update
  `components/Collections.js` to render `p.price` instead of "Ask price"
  once you have real prices.
- **Homepage text (hero, about story)** → `components/Hero.js` and
  `components/About.js`
- **Colors / fonts / spacing** → `app/globals.css` (all design tokens are
  CSS variables at the top of the file)
- **Product photos** → `public/images/` — replace with better-lit photos
  any time; keep the same filenames or update the paths in `lib/data.js`

## WhatsApp ordering

Every "Order" button links to `https://wa.me/<number>` with the product
name pre-filled. The number is set once in `lib/data.js` under
`shop.whatsapp` (format: country code + number, no plus sign or spaces,
e.g. `923124551419`).
