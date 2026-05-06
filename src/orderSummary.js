export function buildOrderSummary(items) {
  const sortedItems = items.toSorted((left, right) => left.name.localeCompare(right.name));
  const subtotal = sortedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return {
    itemCount: sortedItems.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    items: sortedItems.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      lineTotal: item.price * item.quantity
    }))
  };
}
