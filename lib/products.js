// Sample catalogue. Same shape as the future `categories` / `products` tables.
// TODO: replace starting prices and products with the real list from the owner.

// startingPrice: the "Price starts from" shown for the whole category.
export const CATEGORIES = [
  { name: "Cement", startingPrice: 380, unit: "bag" },
  { name: "Steel & TMT", startingPrice: 62, unit: "kg" },
  { name: "Roofing Sheets", startingPrice: 75, unit: "sq ft" },
  { name: "Pipes & Fittings", startingPrice: 120, unit: "length" },
  { name: "Fabrication & Welding", startingPrice: 850, unit: "pack" },
  { name: "Hardware & Locks", startingPrice: 150, unit: "piece" },
];

// available: toggled by the owner from the dashboard (no prices or stock counts shown).
export const PRODUCTS = [
  { id: "acc-suraksha-plus", category: "Cement", brand: "ACC", name: "ACC Suraksha Plus", spec: "50kg bag • Portland Pozzolana Cement", available: true },
  { id: "acc-gold", category: "Cement", brand: "ACC", name: "ACC Gold", spec: "50kg bag • Premium quality cement", available: true },
  { id: "jsw-concreel-hd", category: "Cement", brand: "JSW", name: "JSW Concreel HD", spec: "50kg bag • High durability cement", available: true },
  { id: "dalmia-dsp", category: "Cement", brand: "Dalmia", name: "Dalmia DSP Cement", spec: "50kg bag • Composite cement", available: false },
  { id: "suraksha-opc-53", category: "Cement", brand: "Suraksha", name: "Suraksha Cement", spec: "50kg bag • OPC 53 grade", available: true },
  { id: "concrete-plus-ppc", category: "Cement", brand: "Concrete Plus", name: "Concrete Plus PPC", spec: "50kg bag • Fly ash based", available: true },

  { id: "agni-tmt-12", category: "Steel & TMT", brand: "Agni", name: "Agni 12mm TMT Rebar", spec: "12mm • Fe-500D grade", available: true },
  { id: "agni-tmt-10", category: "Steel & TMT", brand: "Agni", name: "Agni 10mm TMT Rebar", spec: "10mm • Fe-500D grade", available: true },
  { id: "agni-tmt-8", category: "Steel & TMT", brand: "Agni", name: "Agni 8mm TMT Rebar", spec: "8mm • Fe-500D grade", available: true },
  { id: "tiger-tmt-12", category: "Steel & TMT", brand: "Tiger", name: "Tiger 12mm TMT Bar", spec: "12mm • Fe-550D grade", available: true },
  { id: "tiger-tmt-16", category: "Steel & TMT", brand: "Tiger", name: "Tiger 16mm TMT Bar", spec: "16mm • Fe-550D grade", available: false },

  { id: "swastik-color-coated", category: "Roofing Sheets", brand: "Swastik", name: "Swastik Colour Coated Sheet", spec: "0.45mm • Galvalume steel", available: true },
  { id: "swastik-plain-gi", category: "Roofing Sheets", brand: "Swastik", name: "Swastik Plain GI Sheet", spec: "0.50mm • Galvanised iron", available: true },
  { id: "everest-fibre-cement", category: "Roofing Sheets", brand: "Everest", name: "Everest Fibre Cement Sheet", spec: "6mm • Asbestos free", available: true },
  { id: "jindal-aluminium", category: "Roofing Sheets", brand: "Jindal", name: "Jindal Aluminium Sheet", spec: "0.71mm • Corrugated profile", available: true },

  { id: "supreme-upvc-4", category: "Pipes & Fittings", brand: "Supreme", name: "Supreme UPVC Pipe 4\"", spec: "4 inch • 6kg/cm² pressure", available: true },
  { id: "astral-cpvc-1", category: "Pipes & Fittings", brand: "Astral", name: "Astral CPVC Pipe 1\"", spec: "1 inch • Hot & cold water", available: true },
  { id: "finolex-swr-3", category: "Pipes & Fittings", brand: "Finolex", name: "Finolex SWR Pipe 3\"", spec: "3 inch • Soil, waste & rain", available: true },

  { id: "ador-6013", category: "Fabrication & Welding", brand: "Ador", name: "Ador Welding Rod 6013", spec: "3.15mm • Mild steel electrode", available: true },
  { id: "dh-secheron", category: "Fabrication & Welding", brand: "D&H", name: "D&H Secheron Electrode", spec: "2.5mm • General purpose", available: true },

  { id: "godrej-navtal-7", category: "Hardware & Locks", brand: "Godrej", name: "Godrej Nav-Tal 7 Lever Lock", spec: "7 lever • Hardened shackle", available: true },
  { id: "harrison-door-lock", category: "Hardware & Locks", brand: "Harrison", name: "Harrison Door Lock", spec: "4 lever • Iron body", available: true },
  { id: "stanley-tape-5m", category: "Hardware & Locks", brand: "Stanley", name: "Stanley Measuring Tape 5m", spec: "5 metre • Powerlock", available: true },
];
