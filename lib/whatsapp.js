import { SHOP } from "./shop";

export function waLink(message, number = SHOP.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function generalEnquiry() {
  return waLink(`Hi ${SHOP.name}, I would like to enquire about your products.`);
}

export function productMessage(product, qty = 1) {
  return [
    `Hi ${SHOP.name}, I'd like a quotation for:`,
    `• ${product.name} (${product.brand}) – ${product.spec}`,
    `  Qty: ${qty}`,
    "",
    "Please share the price and availability.",
  ].join("\n");
}

export function availabilityMessage(product) {
  return `Hi ${SHOP.name}, please let me know when ${product.name} (${product.brand}) is available again.`;
}
