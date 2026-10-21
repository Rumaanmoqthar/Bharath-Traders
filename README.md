# Bharath Traders: Website

Website and (upcoming) owner dashboard for Bharath Traders, a cement, steel and hardware dealer in Konanur, Karnataka.

**Start here:** [PROGRESS.md](PROGRESS.md) covers the goal, client requirements, what's done, the milestone tracker and next steps.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Where things live

- `lib/shop.js`: shop details (name, WhatsApp, phone, hours, delivery, offers)
- `lib/products.js`: categories (with "price starts from") and products (with availability)
- `lib/whatsapp.js`: WhatsApp link and message builders
- `app/components/`: Header, AnnouncementBanner, ProductCatalog, Footer, Icons

Stack: Next.js 16 · React 19 · Tailwind CSS 4. See `AGENTS.md` for Next.js 16 notes.
