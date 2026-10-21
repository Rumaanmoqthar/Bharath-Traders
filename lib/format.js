export function formatRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatStartingPrice(category) {
  return `${formatRupees(category.startingPrice)} / ${category.unit}`;
}
