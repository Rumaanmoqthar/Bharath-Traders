"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { formatStartingPrice } from "@/lib/format";
import { waLink, productMessage, availabilityMessage, generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon, SearchIcon, CloseIcon, CategoryIcon } from "./Icons";

const countByCategory = Object.fromEntries(
  CATEGORIES.map((c) => [c.name, PRODUCTS.filter((p) => p.category === c.name).length])
);

function matchesQuery(product, query) {
  return [product.name, product.brand, product.spec, product.category]
    .some((field) => field.toLowerCase().includes(query));
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].name);
  const [activeBrand, setActiveBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();
  const isSearching = query.length > 0;
  const category = CATEGORIES.find((c) => c.name === activeCategory);

  // Brand chips are derived from the data, so a new brand needs no extra edit.
  const brands = useMemo(
    () => ["All", ...new Set(PRODUCTS.filter((p) => p.category === activeCategory).map((p) => p.brand))],
    [activeCategory]
  );

  // Searching looks across every category; otherwise filter by category + brand.
  const products = isSearching
    ? PRODUCTS.filter((p) => matchesQuery(p, query))
    : PRODUCTS.filter(
        (p) => p.category === activeCategory && (activeBrand === "All" || p.brand === activeBrand)
      );

  function selectCategory(name) {
    setActiveCategory(name);
    setActiveBrand("All");
    setSearchQuery("");
  }

  return (
    <section id="product-catalog" aria-labelledby="catalog-heading" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <h2 id="catalog-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Our Products
        </h2>

        {/* Search — full width on phones, fixed width on larger screens */}
        <div className="relative w-full sm:w-80">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <label htmlFor="product-search" className="sr-only">Search all products</label>
          <input
            id="product-search"
            type="search"
            placeholder="Search cement, TMT, pipes…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-9 pr-9 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 [&::-webkit-search-cancel-button]:hidden"
          />
          {isSearching && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
        {/* Categories: horizontal chips on phones, sticky sidebar on desktop */}
        <aside className="md:w-64 shrink-0">
          <nav aria-label="Product categories" className="md:sticky md:top-24">
            <h3 className="hidden md:block text-lg font-bold text-slate-900 mb-3">Categories</h3>
            <ul className="flex md:flex-col gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 pb-1">
              {CATEGORIES.map(({ name }) => {
                const active = !isSearching && activeCategory === name;
                return (
                  <li key={name} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => selectCategory(name)}
                      aria-current={active ? "true" : undefined}
                      className={`w-full flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold text-left transition-colors ${
                        active
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <CategoryIcon category={name} className={`w-5 h-5 shrink-0 ${active ? "text-blue-400" : "text-slate-400"}`} />
                      <span className="flex-1">{name}</span>
                      <span className={`hidden md:inline text-xs tabular-nums text-slate-400`}>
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
            <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3">
              <p className="text-sm text-slate-700">
                <span className="font-bold text-slate-900">{category.name}</span> — price starts from{" "}
                <span className="font-extrabold text-blue-700">{formatStartingPrice(category)}</span>
              </p>
              <a
                href={waLink(`Hi, I'd like a quotation for ${category.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-blue-700 hover:text-blue-800 hover:underline"
              >
                Get exact quote →
              </a>
            </div>
          )}

          {/* Brand chips, or search summary while searching */}
          <div className="flex items-center justify-between gap-4 mb-5 min-h-9">
            {isSearching ? (
              <p className="text-sm text-slate-600">
                <span className="font-bold text-slate-900">{products.length}</span>{" "}
                {products.length === 1 ? "result" : "results"} for “{searchQuery.trim()}” in all categories
              </p>
            ) : (
              <div role="group" aria-label="Filter by brand" className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setActiveBrand(brand)}
                    aria-pressed={activeBrand === brand}
                    className={`whitespace-nowrap h-9 px-4 rounded-full text-sm font-semibold border transition-colors ${
                      activeBrand === brand
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-slate-600 border-slate-300 hover:border-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}
            {!isSearching && (
              <p className="hidden sm:block shrink-0 text-sm text-slate-500">
                {products.length} {products.length === 1 ? "item" : "items"}
              </p>
            )}
          </div>

          {products.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} showCategory={isSearching} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState query={searchQuery.trim()} onClear={() => setSearchQuery("")} />
          )}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, showCategory }) {
  const { available } = product;
  return (
    <article className="h-full flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden transition-shadow hover:shadow-lg">
      {/* Image placeholder: category icon until real photos are added */}
      <div className="relative aspect-[4/3] bg-slate-100 grid place-items-center">
        <CategoryIcon category={product.category} className={`w-14 h-14 ${available ? "text-slate-300" : "text-slate-200"}`} />
        <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-1 text-xs font-bold text-slate-800 shadow-sm">
          {product.brand}
        </span>
        {showCategory && (
          <span className="absolute top-3 right-3 rounded-md bg-slate-900/80 px-2 py-1 text-[11px] font-semibold text-white">
            {product.category}
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h4 className={`font-bold leading-snug ${available ? "text-slate-900" : "text-slate-500"}`}>{product.name}</h4>
          <AvailabilityBadge available={available} />
        </div>
        <p className="mt-1 text-sm text-slate-500">{product.spec}</p>

        <div className="mt-auto pt-4">
        <a
          href={waLink(available ? productMessage(product) : availabilityMessage(product))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${available ? "Request a quote for" : "Ask about availability of"} ${product.name} on WhatsApp`}
          className={`w-full inline-flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-bold transition-colors active:scale-[0.98] ${
            available
              ? "bg-[#25D366] text-white hover:bg-[#1ebe5d]"
              : "border border-slate-300 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <WhatsAppIcon className={`w-4 h-4 ${available ? "" : "text-[#25D366]"}`} />
          {available ? "Get quote on WhatsApp" : "Notify me when available"}
        </a>
        </div>
      </div>
    </article>
  );
}

function AvailabilityBadge({ available }) {
  return available ? (
    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-700">
      <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
      Available
    </span>
  ) : (
    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      Not available
    </span>
  );
}

function EmptyState({ query, onClear }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <SearchIcon className="w-10 h-10 mx-auto text-slate-300" />
      <p className="mt-4 font-bold text-slate-900">No products match “{query}”</p>
      <p className="mt-1 text-sm text-slate-500">
        We stock more than what&apos;s listed here. Ask us and we&apos;ll check for you.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={generalEnquiry()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe5d]"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Ask on WhatsApp
        </a>
        <button
          type="button"
          onClick={onClear}
          className="h-10 px-5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Clear search
        </button>
      </div>
    </div>
  );
}
