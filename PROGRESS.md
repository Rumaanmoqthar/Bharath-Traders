# Bharath Traders: Project Progress & Context

> Read this first when picking the project up on a new machine.
> Last updated: 22 Oct 2026

## ▶ Resume here (next session)

**Where we stopped (Dec 2026):** decided **no database or dashboard for now** (see §2). Replaced the sample catalogue with a real **draft shortlist of 114 product types in 13 categories**, taken from the Tally product master. Added sub-category filters, a product details popup, a "Can't find it? Ask us" card, the **Meet the Founder page** (`/founder`), a separate shop **About Us page** (`/about`, with delivery area and map), and the photo import script (`npm run photos`). Tiles removed (not sold). Corrected history: business started **2008**, shop opened **2011**, name registered **2012**. Rule: never mention owned vehicles on the site. Earlier: mocha/champagne/amber theme, Terms popup, WhatsApp agreement check, real WhatsApp number (8710023022).

**Waiting on the owner:**
1. Tick or cross the draft shortlist (`Website_Product_Shortlist.csv` in the work-files folder) and give each category's "price starts from" (currently `null`, so the site shows "ask for today's price").
2. Shop photos named by product id (see `public/products/README.md`), then `npm run photos -- <folder>`.
3. Founder portrait + award photos and details (`lib/founder.js`).
4. Part B · Pricing policy (below) and the Part C feature list. Pricing questions:

1. How often do prices change? (cement daily/weekly · steel daily/weekly · pipes monthly · others rarely)
2. Who decides and updates the "price starts from" rates? (Owner / staff / Rumaan)
3. Bulk or contractor discount rule (e.g. "50+ bags = ₹10 less per bag"), or keep it as "ask us"?
4. Are prices inclusive of GST? (inclusive / exclusive / depends)
5. Show "GST extra" or the GST % on the website? (yes / no)
6. Is the banner offer "Free branded T-shirt & cap on bills above ₹50,000" still running?

Then: Part C features (tick list) → E → F.

**Open questions from earlier answers:**
- Long-distance deliveries are only for ₹1 lakh+ orders. What distance counts as "long" (25 km? 50 km?). Not on the site until defined.
- ₹1 lakh+ bills: free delivery up to 25 km or 50 km? (internal rule, not published)
- Delivery-area spellings: "Bannavara" (which one?) and "Mariyanagara" (not verified).

**Uncommitted personal data:** phone numbers, email, GSTIN and the exact free-delivery limits live only in `Shop_Info_Answers.md` (`~/Desktop/BharathTradersWorkFiles/`). Copy that folder to the new machine.

## 1. Goal

Build a website for **Bharath Traders**, a cement, steel and hardware dealer in Konanur (Hassan district, Karnataka), plus an **owner dashboard**.

- **Public site:** customers browse products, see whether each one is available, and send a quotation request or order on **WhatsApp**. Customers never pay on the site.
- **Owner dashboard (`/admin`):** the owner marks products available or not available, replies to quotations and queries, manages public reviews, and edits shop info and offers.
- **Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4. Content lives in code (`lib/*.js`), photos in `public/`. **No database for now**; Supabase/MongoDB + dashboard only if staff later need to edit without code.

The full plan is in `Bharath_Traders_Website_Roadmap.pdf` (kept outside the repo in `~/Desktop/BharathTradersWorkFiles/`).

## 2. Client requirements (from the owner meeting, Oct 2026)

These **override** the original roadmap wherever they differ:

| Topic | Decision |
|---|---|
| Product prices | **Not shown.** Only a category-level **"Price starts from"** (e.g. "Pipes start from ₹120 / length"). |
| Stock | **Not shown.** Each product shows only **Available / Not available**, toggled from the dashboard. |
| Ordering | WhatsApp quotation request ("Get quote on WhatsApp"); unavailable items get "Notify me when available". |
| Dashboard features | Availability toggle, **reply to quotations & queries**, **public reviews**, shop info / offers. |
| Theme | **Mocha brown, champagne gold, burnt amber** (Nov 2026), with Cormorant Garamond serif headings and spaced-caps labels. Earlier tries: an amber "construction" look (rejected), then blue/white/black. |
| Terms | All terms live in **one popup** (`lib/terms.js`), not on the page. **Every WhatsApp link** shows an "I have read and agree" checkbox first (remembered for the browser session). |
| Database / dashboard | **Deferred (Dec 2026).** Data changes rarely (availability, category starting prices), Rumaan edits `lib/*.js` and pushes; quotations/queries are handled in WhatsApp Business; reviews belong on the Google Business Profile. Data keeps a DB-ready shape so it can move later. |
| Founder portfolio | "Meet the Founder" page on this site (`/founder`). The shop's own **About Us** is a separate page (`/about`). May become a separate site if more shops/ventures start. |
| Catalogue | **Main sellers only**: one card per product type (sizes/brands in the details), ~115 cards. Everything else via "Can't find it? Ask on WhatsApp". |
| Product photos | **Shop's own photos only.** Nothing downloaded from the web. |
| Achievements | Separate section for the owner's awards, trophies and certificates from brands. |

## 3. How to run

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

Note: `AGENTS.md` warns that Next.js 16 has breaking changes. Check `node_modules/next/dist/docs/` before using any Next.js API.

## 4. What's been done

### Initial commits (before Oct 2026)
- Next.js app scaffold; `Header`, `AnnouncementBanner`, `ProductCatalog` with sample data.

### Oct 2026: clean-up, redesign, new requirements
- **Shop config in one place:** `lib/shop.js` (name, WhatsApp, phone, maps, hours, delivery, offers). Every component reads from it, so there are no hard-coded numbers anywhere else.
- **WhatsApp helpers:** `lib/whatsapp.js` (`waLink`, `generalEnquiry`, `productMessage`, `availabilityMessage`). Messages are fully URL-encoded.
- **Product data:** `lib/products.js`. Flat array with stable `id`s and an `available` flag. `CATEGORIES` holds each category's `startingPrice` and `unit`.
- **Header:** compact single row. Call and WhatsApp are always visible on phones (icon buttons), with no hamburger menu. Directions shows on tablet and desktop.
- **Offer banner:** blue strip. Values come from `SHOP`.
- **Catalogue:**
  - Category sidebar (sticky on desktop, horizontal chips on phones) with icons and counts.
  - "Price starts from" strip per category, with a "Get exact quote" link.
  - Brand chips worked out from the data.
  - Search covers **all** categories; empty-state message with a WhatsApp button.
  - Product cards with an **Available / Not available** badge and no prices.
  - Hidden scrollbars, accessible labels, no horizontal scroll at 375px.
- **Footer:** hours, phone, directions, WhatsApp.
- **Terms popup + WhatsApp agreement check** (`app/components/TermsProvider.js`): 24 numbered terms covering delivery, payment, booking, checking goods, cancellation and refunds, returns and warranty, and prices. Wording in `lib/terms.js`, agreed with the owner; keep it exact. Use `<WhatsAppLink>` for every WhatsApp link and `<TermsButton>` to open the popup.
- **Nov 2026 redesign:** new theme, hero ("Built on trust, since 2011"), product photo support (`public/products/`, falls back to the category icon), address in the footer, real WhatsApp number.
- Real shop hours and Google Maps link in `lib/shop.js`.
- **Shared icons:** `app/components/Icons.js`, including an icon per category used as the image fallback.
- `.claude/launch.json` lets Claude Code's preview start the dev server.

## 5. Shop information collected

Collected using `Bharath_Traders_Information_Collection_Form.pdf`. The full answers, including phone numbers, email and GSTIN, are in **`Shop_Info_Answers.md`** in `~/Desktop/BharathTradersWorkFiles/`. They're deliberately **kept out of this public repo**. Copy that folder to the new machine.

| Part | Status |
|---|---|
| A · Basic details | ✅ Done |
| A · Timings | ✅ Done: Mon–Sat 8:00 AM – 7:30 PM, Sunday closed, open through lunch (staff rotate), closed on major festivals |
| A · About the shop | ✅ Done: founder story drafted (owner to approve), USPs, customers, languages, delivery towns |
| A · Online presence | ✅ Done: no social pages, logo or domain yet (all to be created) |
| B · Delivery | ✅ Done: published as the **Delivery terms** section (exact thresholds kept off the site on purpose) |
| B · Payment & credit | ✅ Done: published in the **Terms** section (`lib/terms.js`) |
| B · Pricing policy | ⏳ **Pending** (2-day price hold already decided) |
| B · After-sales | ✅ Done (terms 21–24) |
| C · Website requirements | 🟡 Maintenance + WhatsApp done; feature tick-list pending. Dashboard needs an English / Kannada / Hindi switch; Rumaan + 1 staff will update it, from computer and phone. |
| D · Product details (20 category sheets) | ⬜ To ask |
| E · Unclear items / duplicates | ⬜ To ask |
| F · Photos & documents checklist | ⬜ To ask |

Open questions from Part A:
- "Bannavara": Banavara near Arsikere, or a village near Kushalnagar?
- "Mariyanagara": couldn't verify the spelling online.

Public facts safe to use on the site:
- **Name:** Bharath Traders · **Since 2011** (business started 2009; mention it in About)
- **Owner:** KM Irfan Moqthar
- **Address:** New F.R Road, Near Bus Stand, Konanur – 573 130, Arkalgud Taluk, Hassan District
- **Landmark:** near Konanur Bus Stand and SBI Branch
- **Map:** https://maps.app.goo.gl/5QJLTnTX5xsHdz4M8 (12.6282595, 76.053341)
- **Delivery area:** Hassan, Mysuru and Kodagu districts (town list in `Shop_Info_Answers.md`)

## 6. Roadmap: milestones & status

Legend: ✅ done · 🟡 partly done · ⬜ not started · ✏️ changed by the new requirements

### Phase 0: Foundation & clean-up
| ID | Milestone | Status |
|---|---|---|
| M0.1 | Collect shop info, photos, product list | 🟡 A–C mostly done; draft product shortlist ready for approval; photos pending |
| M0.2 | GitHub repo, branch routine (`dev` → `main`), README | 🟡 Repo and `dev` branch done; README still default |
| M0.3 | Shop config + WhatsApp helper, remove placeholders | 🟡 Helpers done; **`lib/shop.js` still has placeholder numbers**. Fill them from `Shop_Info_Answers.md`. |
| M0.4 | Product data reshaped (ids, derived brands) | ✅ ✏️ Uses `available` + category starting price instead of product prices |

### Phase 1: Complete the landing page
| ID | Milestone | Status |
|---|---|---|
| M1.1 | Why-us, Brands sections | ⬜ (✏️ hero dropped per client) |
| M1.2 | About, Contact + map, Footer, floating WhatsApp | 🟡 Footer done; About story drafted; map, contact and floating button pending |
| M1.2b | **Founder page + Achievements** (`/founder`) | 🟡 Page built (story, timeline, values); portrait and award photos/details pending |
| M1.3 | Product images with fallback | 🟡 Support + `npm run photos` script done; real photos pending |
| M1.4 | Product details modal | ✅ |
| M1.5 | SEO, Open Graph, sitemap, JSON-LD | ⬜ |

### Phase 2: WhatsApp ordering
| ID | Milestone | Status |
|---|---|---|
| M2.1 | Single-product WhatsApp message | ✅ ✏️ Quotation request, no price |
| M2.2 | Enquiry cart → multi-item WhatsApp message | ⬜ |
| M2.3 | WhatsApp Business app set up with the owner | ⬜ |
| M2.4 | (Optional) click tracking | ⬜ |

### Phase 3: Database & backend — ⏸ DEFERRED (Dec 2026)
| ID | Milestone | Status |
|---|---|---|
| M3.1–M3.5 | Project + env vars, tables (✏️ add `available`, `category.starting_price`, `quotations`, `queries`, `reviews`), RLS, owner account, seed data | ⬜ |

### Phase 4: Connect site to live data — ⏸ DEFERRED
| ID | Milestone | Status |
|---|---|---|
| M4.1–M4.4 | Supabase clients, home page reads DB, caching/revalidation, loading/empty/error states | ⬜ |

### Phase 5: Owner dashboard — ⏸ DEFERRED (edit `lib/*.js` instead)
| ID | Milestone | Status |
|---|---|---|
| M5.1 | Admin login + route protection | ⬜ |
| M5.2 | ✏️ **Availability toggle table** (replaces the "quick price table") | ⬜ |
| M5.3 | Add / edit / hide products | ⬜ |
| M5.4 | Image upload from phone | ⬜ |
| M5.5 | Categories (+ starting price), shop settings, banner | ⬜ |
| M5.6 | ✏️ **Quotations & queries inbox with replies** | ⬜ |
| M5.7 | ✏️ **Public reviews** (collect, moderate, show) | ⬜ |
| M5.8 | Saves go live instantly | ⬜ |

### Phases 6–8
| Phase | Milestones | Status |
|---|---|---|
| 6 · QA | Functional, device, performance tests + owner UAT | ⬜ |
| 7 · Go-live | Pre-flight, hosting, **domain (not bought yet)**, Google Business Profile link, monitoring, launch | ⬜ |
| 8 · Maintain | Owner guide, account register, backups | ⬜ |

## 7. Next steps (in order)

1. Owner approves the product shortlist and the category starting prices → update `lib/products.js`.
2. Shop photos → `npm run photos -- <folder>`.
3. Founder portrait + awards → `lib/founder.js`.
4. Finish info collection: Pricing policy, Part C features, Call number.
5. Phase 1 leftovers: Contact + map section, SEO (Open Graph, sitemap, JSON-LD), logo.
6. Phase 2: enquiry cart (several products in one WhatsApp message).
7. Go-live: domain, hosting (check commercial-use terms), Google Business Profile website link.

### How to edit content without a dashboard
- **Availability:** set `available: true/false` on the product in `lib/products.js`.
- **"Price starts from":** set `startingPrice` and `unit` on the category in `lib/products.js`.
- **Add a product:** copy a line in `PRODUCTS` with a new unique `id`.
- **Terms:** `lib/terms.js` (owner-approved wording only). **Shop details:** `lib/shop.js`. **Founder:** `lib/founder.js`.
- Push to `dev` → check → merge to `main` (deploys once hosting is set up).

## 8. Branches

- `main`: stable.
- `dev`: active work. Merge into `main` when a milestone passes its tests.
