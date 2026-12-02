"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { formatStartingPrice } from "@/lib/format";
import { waLink, productMessage, availabilityMessage, generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, SearchIcon, CloseIcon, CategoryIcon, ArrowRightIcon } from "./Icons";
import { WhatsAppLink } from "./TermsProvider";

const countByCategory = Object.fromEntries(
  CATEGORIES.map((c) => [c.name, PRODUCTS.filter((p) => p.category === c.name).length])
);

function matchesQuery(product, query) {
  return [product.name, product.brand, product.spec, product.category, product.subCategory]
    .some((field) => field?.toLowerCase().includes(query));
}

// Unique values in first-seen order, skipping empty ones.
function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].name);
  const [activeSub, setActiveSub] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const query = searchQuery.trim().toLowerCase();
  const isSearching = query.length > 0;
  const category = CATEGORIES.find((c) => c.name === activeCategory);
  const startingPrice = formatStartingPrice(category);

  const inCategory = useMemo(() => PRODUCTS.filter((p) => p.category === activeCategory), [activeCategory]);
  const subCategories = useMemo(() => unique(inCategory.map((p) => p.subCategory)), [inCategory]);
  const inSub = activeSub === "All" ? inCategory : inCategory.filter((p) => p.subCategory === activeSub);
  // Brand chips come from the data, so a new brand needs no extra edit.
  const brands = unique(inSub.map((p) => p.brand));

  // Searching looks across every category; otherwise filter by category, sub-category and brand.
  const products = isSearching
    ? PRODUCTS.filter((p) => matchesQuery(p, query))
    : inSub.filter((p) => activeBrand === "All" || p.brand === activeBrand);

  function selectCategory(name) {
    setActiveCategory(name);
    setActiveSub("All");
    setActiveBrand("All");
    setSearchQuery("");
  }

  function selectSub(name) {
    setActiveSub(name);
    setActiveBrand("All");
  }

  return (
    <section id="product-catalog" aria-labelledby="catalog-heading" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
        <div>
          <p className="eyebrow text-ember-600">Our collection</p>
          <h2 id="catalog-heading" className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-mocha-900">
            Products
          </h2>
        </div>

        {/* Search — full width on phones, fixed width on larger screens */}
        <div className="relative w-full sm:w-80">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mocha-500 pointer-events-none" />
          <label htmlFor="product-search" className="sr-only">Search all products</label>
          <input
            id="product-search"
            type="search"
            placeholder="Search cement, pipes, sheets…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-10 pr-10 text-sm rounded-full border border-champagne-300 bg-white text-mocha-900 placeholder-mocha-500/70 focus:outline-none focus:ring-2 focus:ring-champagne-400 focus:border-champagne-400 [&::-webkit-search-cancel-button]:hidden"
          />
          {isSearching && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-mocha-500 hover:text-mocha-900 hover:bg-champagne-100"
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-10">
        {/* Categories: horizontal chips on phones, sticky sidebar on desktop */}
        <aside className="md:w-64 shrink-0">
          <nav aria-label="Product categories" className="md:sticky md:top-24">
            <h3 className="hidden md:block eyebrow text-mocha-500 mb-4">Categories</h3>
            <ul className="flex md:flex-col gap-2 md:gap-1.5 overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 pb-1">
              {CATEGORIES.map(({ name }) => {
                const active = !isSearching && activeCategory === name;
                return (
                  <li key={name} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => selectCategory(name)}
                      aria-current={active ? "true" : undefined}
                      className={`w-full flex items-center gap-3 whitespace-nowrap rounded-full md:rounded-xl px-4 py-2.5 md:py-2 text-sm font-medium text-left transition-colors border ${
                        active
                          ? "bg-mocha-900 text-champagne-100 border-mocha-900"
                          : "bg-white text-mocha-700 border-champagne-200 hover:border-champagne-400"
                      }`}
                    >
                      <CategoryIcon category={name} className={`w-5 h-5 shrink-0 ${active ? "text-champagne-400" : "text-mocha-500"}`} />
                      <span className="flex-1">{name}</span>
                      <span className={`hidden md:inline text-xs tabular-nums ${active ? "text-champagne-300" : "text-mocha-500"}`}>
                        {countByCategory[name]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="flex-1 min-w-0">
          {/* Category "price starts from" strip */}
          {!isSearching && (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-mocha-900 text-champagne-100 px-5 py-4">
              <p className="text-sm">
                <span className="font-display text-xl font-semibold">{category.name}</span>
                {startingPrice ? (
                  <>
                    <span className="text-champagne-300/80"> — price starts from </span>
                    <span className="font-semibold text-champagne-300">{startingPrice}</span>
                  </>
                ) : (
                  <span className="text-champagne-300/80"> — rates change daily, ask us for today&apos;s price</span>
                )}
              </p>
              <WhatsAppLink
                href={waLink(`Hi, I'd like a quotation for ${category.name}.`)}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ember-400 hover:text-champagne-200"
              >
                Get exact quote
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </WhatsAppLink>
            </div>
          )}

          {/* Filters, or search summary while searching */}
          {isSearching ? (
            <p className="mb-6 text-sm text-mocha-600">
              <span className="font-bold text-mocha-900">{products.length}</span>{" "}
              {products.length === 1 ? "result" : "results"} for “{searchQuery.trim()}” in all categories
            </p>
          ) : (
            <div className="mb-6 space-y-3">
              {subCategories.length > 1 && (
                <ChipRow label="Filter by type" items={subCategories} active={activeSub} onSelect={selectSub} variant="dark" />
              )}
              <div className="flex items-center justify-between gap-4">
                {brands.length > 1 ? (
                  <ChipRow label="Filter by brand" items={brands} active={activeBrand} onSelect={setActiveBrand} />
                ) : (
                  <span />
                )}
                <p className="hidden sm:block shrink-0 text-sm text-mocha-500">
                  {products.length} {products.length === 1 ? "item" : "items"}
                </p>
              </div>
            </div>
          )}

          {products.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} showCategory={isSearching} onOpen={() => setSelected(product)} />
                </li>
              ))}
              <li>
                <AskCard />
              </li>
            </ul>
          ) : (
            <EmptyState query={searchQuery.trim()} onClear={() => setSearchQuery("")} />
          )}
        </div>
      </div>

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ChipRow({ label, items, active, onSelect, variant = "light" }) {
  const activeClass = variant === "dark" ? "bg-mocha-900 text-champagne-100 border-mocha-900" : "bg-ember-500 text-white border-ember-500";
  return (
    <div role="group" aria-label={label} className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
      {["All", ...items].map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onSelect(item)}
          aria-pressed={active === item}
          className={`whitespace-nowrap h-9 px-4 rounded-full text-sm font-medium border transition-colors ${
            active === item ? activeClass : "bg-white text-mocha-700 border-champagne-300 hover:border-champagne-500"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function ProductImage({ product, sizes, iconClass = "w-14 h-14" }) {
  const { available } = product;
  return product.image ? (
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes={sizes}
      className={`object-cover transition-transform duration-500 group-hover:scale-105 ${available ? "" : "grayscale opacity-70"}`}
    />
  ) : (
    <CategoryIcon category={product.category} className={`${iconClass} ${available ? "text-champagne-500/60" : "text-champagne-400/40"}`} />
  );
}

function QuoteLink({ product, className = "" }) {
  const { available } = product;
  return (
    <WhatsAppLink
      href={waLink(available ? productMessage(product) : availabilityMessage(product))}
      aria-label={`${available ? "Request a quote for" : "Ask about availability of"} ${product.name} on WhatsApp`}
      className={`w-full inline-flex items-center justify-center gap-2 h-11 rounded-full text-sm font-semibold transition-colors active:scale-[0.98] ${
        available
          ? "bg-ember-500 text-white hover:bg-ember-600"
          : "border border-champagne-300 text-mocha-700 hover:bg-champagne-100"
      } ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4" />
      {available ? "Get quote on WhatsApp" : "Notify me when available"}
    </WhatsAppLink>
  );
}

function ProductCard({ product, showCategory, onOpen }) {
  const { available } = product;
  return (
    <article className="group h-full flex flex-col bg-white rounded-2xl border border-champagne-200 overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-mocha-900/10 hover:border-champagne-300">
      {/* Photo + title open the details popup */}
      <button type="button" onClick={onOpen} className="text-left" aria-label={`View details of ${product.name}`}>
        <div className="relative aspect-[4/3] bg-gradient-to-br from-champagne-100 to-champagne-200 grid place-items-center overflow-hidden">
          <ProductImage product={product} sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 100vw" />
          {product.brand && (
            <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-mocha-800 shadow-sm">
              {product.brand}
            </span>
          )}
          {showCategory && (
            <span className="absolute top-3 right-3 rounded-full bg-mocha-900/85 px-3 py-1 text-[11px] font-medium text-champagne-100">
              {product.category}
            </span>
          )}
        </div>
        <div className="px-5 pt-5">
          <div className="flex items-start justify-between gap-3">
            <h4 className={`font-display text-xl font-semibold leading-tight ${available ? "text-mocha-900" : "text-mocha-500"}`}>
              {product.name}
            </h4>
            <AvailabilityBadge available={available} />
          </div>
          {product.spec && <p className="mt-1.5 text-sm text-mocha-600 line-clamp-2">{product.spec}</p>}
        </div>
      </button>

      <div className="mt-auto p-5 pt-5">
        <QuoteLink product={product} />
      </div>
    </article>
  );
}

function ProductDialog({ product, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (product && !dialog.open) dialog.showModal();
  }, [product]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={product?.name ?? "Product details"}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] rounded-2xl bg-champagne-50 text-mocha-900 p-0 shadow-2xl"
    >
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="group relative aspect-[4/3] md:aspect-auto md:min-h-80 bg-gradient-to-br from-champagne-100 to-champagne-200 grid place-items-center overflow-hidden">
            <ProductImage product={product} sizes="(min-width: 768px) 384px, 100vw" iconClass="w-20 h-20" />
          </div>
          <div className="p-6 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow text-ember-600">{product.subCategory || product.category}</p>
              <form method="dialog">
                <button aria-label="Close" className="p-2 -m-2 rounded-md text-mocha-500 hover:text-mocha-900 hover:bg-champagne-100">
                  <CloseIcon className="w-5 h-5" />
                </button>
              </form>
            </div>
            <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">{product.name}</h3>
            <div className="mt-3">
              <AvailabilityBadge available={product.available} />
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              {product.brand && <Detail label="Brand" value={product.brand} />}
              {product.spec && <Detail label="Details" value={product.spec} />}
              <Detail label="Category" value={product.category} />
              {product.unit && <Detail label="Sold per" value={product.unit} />}
            </dl>
            <p className="mt-5 text-xs text-mocha-500">
              Prices change daily. Send us a quotation request for today&apos;s rate.
            </p>
            <div className="mt-auto pt-6">
              <QuoteLink product={product} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Detail({ label, value }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3">
      <dt className="text-mocha-500">{label}</dt>
      <dd className="text-mocha-800">{value}</dd>
    </div>
  );
}

function AvailabilityBadge({ available }) {
  return available ? (
    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
      Available
    </span>
  ) : (
    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-champagne-100 px-2.5 py-0.5 text-xs font-medium text-mocha-500">
      <span className="h-1.5 w-1.5 rounded-full bg-mocha-500" />
      Not available
    </span>
  );
}

// Last card in every grid: the catalogue lists main sellers only.
function AskCard() {
  return (
    <div className="h-full min-h-64 flex flex-col justify-between rounded-2xl bg-mocha-900 text-champagne-100 p-6">
      <div>
        <p className="eyebrow text-champagne-400">Can&apos;t find it?</p>
        <p className="mt-3 font-display text-2xl font-semibold leading-snug">
          We stock much more than what&apos;s listed here.
        </p>
        <p className="mt-2 text-sm text-champagne-200/75">
          Tell us what you need and we&apos;ll check availability and today&apos;s rate.
        </p>
      </div>
      <WhatsAppLink
        href={generalEnquiry()}
        className="mt-6 inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ember-500 text-white text-sm font-semibold hover:bg-ember-600"
      >
        <WhatsAppIcon className="w-4 h-4" />
        Ask on WhatsApp
      </WhatsAppLink>
    </div>
  );
}

function EmptyState({ query, onClear }) {
  return (
    <div className="rounded-2xl border border-dashed border-champagne-400 bg-white px-6 py-14 text-center">
      <SearchIcon className="w-10 h-10 mx-auto text-champagne-400" />
      <p className="mt-4 font-display text-2xl font-semibold text-mocha-900">No products match “{query}”</p>
      <p className="mt-1 text-sm text-mocha-600">
        We stock more than what&apos;s listed here. Ask us and we&apos;ll check for you.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <WhatsAppLink
          href={generalEnquiry()}
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-ember-500 text-white text-sm font-semibold hover:bg-ember-600"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Ask on WhatsApp
        </WhatsAppLink>
        <button
          type="button"
          onClick={onClear}
          className="h-11 px-6 rounded-full border border-champagne-300 text-sm font-semibold text-mocha-700 hover:bg-champagne-100"
        >
          Clear search
        </button>
      </div>
    </div>
  );
}
