"use client";

import { useState } from 'react';

// WhatsApp icon for product cards
function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// Dummy product data organized by category and brand
const productData = {
  "Cement": [
    { name: "ACC Suraksha Plus", brand: "ACC", spec: "50kg Bag • Portland Pozzolana Cement", price: "₹420" },
    { name: "ACC Gold", brand: "ACC", spec: "50kg Bag • Premium Quality Cement", price: "₹460" },
    { name: "JSW Concreel HD", brand: "JSW", spec: "50kg Bag • High Durability Cement", price: "₹430" },
    { name: "Dalmia DSP Cement", brand: "Dalmia", spec: "50kg Bag • Composite Cement", price: "₹410" },
    { name: "Suraksha Cement", brand: "Suraksha", spec: "50kg Bag • OPC 53 Grade", price: "₹390" },
    { name: "Concrete Plus PPC", brand: "Concrete Plus", spec: "50kg Bag • Fly Ash Based", price: "₹380" },
  ],
  "Steel & TMT": [
    { name: "Agni 12mm TMT Rebar", brand: "Agni", spec: "12mm • Fe-500D Grade", price: "Price on Request" },
    { name: "Agni 10mm TMT Rebar", brand: "Agni", spec: "10mm • Fe-500D Grade", price: "Price on Request" },
    { name: "Agni 8mm TMT Rebar", brand: "Agni", spec: "8mm • Fe-500D Grade", price: "Price on Request" },
    { name: "Tiger 12mm TMT Bar", brand: "Tiger", spec: "12mm • Fe-550D Grade", price: "Price on Request" },
    { name: "Tiger 16mm TMT Bar", brand: "Tiger", spec: "16mm • Fe-550D Grade", price: "Price on Request" },
  ],
  "Roofing Sheets": [
    { name: "Swastik Color Coated Sheet", brand: "Swastik", spec: "0.45mm • Galvalume Steel", price: "₹85/sqft" },
    { name: "Swastik Plain GI Sheet", brand: "Swastik", spec: "0.50mm • Galvanized Iron", price: "₹75/sqft" },
    { name: "Everest Fibre Cement Sheet", brand: "Everest", spec: "6mm • Asbestos Free", price: "₹650/sheet" },
    { name: "Jindal Aluminium Sheet", brand: "Jindal", spec: "0.71mm • Corrugated Profile", price: "₹95/sqft" },
  ],
  "Pipes & Fittings": [
    { name: "Supreme UPVC Pipe 4\"", brand: "Supreme", spec: "4 inch • 6kg/cm² Pressure", price: "₹1,200" },
    { name: "Astral CPVC Pipe 1\"", brand: "Astral", spec: "1 inch • Hot & Cold Water", price: "₹340" },
    { name: "Finolex SWR Pipe 3\"", brand: "Finolex", spec: "3 inch • Soil Waste Rain", price: "₹580" },
  ],
  "Fabrication & Welding": [
    { name: "Ador Welding Rod 6013", brand: "Ador", spec: "3.15mm • Mild Steel Electrode", price: "₹950/pack" },
    { name: "D&H Secheron Electrode", brand: "D&H", spec: "2.5mm • General Purpose", price: "₹850/pack" },
  ],
  "Hardware & Locks": [
    { name: "Godrej Nav-Tal 7 Lever Lock", brand: "Godrej", spec: "7 Lever • Hardened Shackle", price: "₹450" },
    { name: "Harrison Door Lock", brand: "Harrison", spec: "4 Lever • Iron Body", price: "₹280" },
    { name: "Stanley Measuring Tape 5m", brand: "Stanley", spec: "5 Metre • Powerlock", price: "₹350" },
  ],
};

// Brand filters change based on the active category
const brandFilters = {
  "Cement": ["All", "ACC", "Suraksha", "Concrete Plus", "JSW", "Dalmia"],
  "Steel & TMT": ["All", "Agni", "Tiger"],
  "Roofing Sheets": ["All", "Swastik", "Everest", "Jindal"],
  "Pipes & Fittings": ["All", "Supreme", "Astral", "Finolex"],
  "Fabrication & Welding": ["All", "Ador", "D&H"],
  "Hardware & Locks": ["All", "Godrej", "Harrison", "Stanley"],
};

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState('Cement');
  const [activeBrand, setActiveBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    "Cement", "Steel & TMT", "Roofing Sheets", "Pipes & Fittings", "Fabrication & Welding", "Hardware & Locks"
  ];

  // Filter products based on active category, brand, and search query
  const products = (productData[activeCategory] || []).filter((product) => {
    const matchesBrand = activeBrand === 'All' || product.brand === activeBrand;
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query || 
      product.name.toLowerCase().includes(query) || 
      product.brand.toLowerCase().includes(query) || 
      product.spec.toLowerCase().includes(query);
    return matchesBrand && matchesSearch;
  });

  return (
    <section id="product-catalog" className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      
      {/* 1. LEFT SIDEBAR: Main Categories */}
      <aside className="w-full md:w-64 shrink-0">
        <h3 className="text-lg font-bold text-slate-900 mb-4 hidden md:block">Categories</h3>
        
        {/* Mobile: Horizontal Scroll | Desktop: Vertical List */}
        <div className="flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setActiveBrand('All');
                setSearchQuery('');
              }}
              className={`whitespace-nowrap px-4 py-3 md:py-2 text-left rounded-lg font-medium transition-colors ${
                activeCategory === category 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </aside>

      {/* 2. MAIN CONTENT: Brand Tabs + Search & Product Grid */}
      <div className="flex-1 min-w-0">
        
        {/* Brand Tabs Row + Search Bar */}
        {brandFilters[activeCategory] && (
          <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-4">
            {/* Brand Tabs — scrollable, never wraps */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide shrink min-w-0">
              {brandFilters[activeCategory].map((brand) => (
                <button
                  key={brand}
                  onClick={() => setActiveBrand(brand)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                    activeBrand === brand
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>

            {/* Search Bar — far right, wider */}
            <div className="relative shrink-0 ml-auto w-64 sm:w-72 lg:w-80">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="product-search"
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-shadow"
              />
            </div>
          </div>
        )}

        {/* 3. PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100 flex items-center justify-center relative">
                <span className="text-gray-400">Image</span>
                {/* Brand Badge */}
                <span className="absolute top-2 left-2 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm text-slate-700">
                  {product.brand}
                </span>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-bold text-slate-900 mb-1">{product.name}</h4>
                <p className="text-sm text-gray-500 mb-3">{product.spec}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <div>
                    <span className="text-xs text-gray-500 block">
                      {product.price === "Price on Request" ? "" : "Current Price"}
                    </span>
                    <span className={`font-extrabold ${product.price === "Price on Request" ? "text-sm text-amber-700" : "text-lg text-slate-900"}`}>
                      {product.price}
                    </span>
                  </div>
                  
                  {/* WhatsApp Order Button */}
                  <a 
                    href={`https://wa.me/91XXXXXXXXXX?text=Hi, I want to check availability for ${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-[#25D366] text-white rounded-full hover:bg-[#20bd5a] transition-colors hover:shadow-md"
                  >
                    <WhatsAppIcon />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
