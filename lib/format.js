export function formatRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

// "₹380 / bag", or null when the owner hasn't set a starting price for the category.
export function formatStartingPrice(category) {
  if (category?.startingPrice == null) return null;
  return `${formatRupees(category.startingPrice)} / ${category.unit}`;
}
