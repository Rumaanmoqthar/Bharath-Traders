import { SHOP } from "./shop";

export function waLink(message, number = SHOP.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function generalEnquiry() {
  return waLink(`Hi ${SHOP.name}, I would like to enquire about your products.`);
}

// "ACC Cement (ACC) – 50 kg bag", leaving out the brand or details when missing.
function describe(product) {
  const brand = product.brand && !product.name.includes(product.brand) ? ` (${product.brand})` : "";
  const spec = product.spec ? ` – ${product.spec}` : "";
  return `${product.name}${brand}${spec}`;
}

export function productMessage(product, qty = 1) {
  return [
    `Hi ${SHOP.name}, I'd like a quotation for:`,
    `• ${describe(product)}`,
    `  Qty: ${qty}`,
    "",
    "Please share the price and availability.",
  ].join("\n");
}

export function availabilityMessage(product) {
  return `Hi ${SHOP.name}, please let me know when ${product.name} is available again.`;
}
