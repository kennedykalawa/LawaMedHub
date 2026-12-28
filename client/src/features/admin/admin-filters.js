export function filterAdminOrders(orders = [], query = '') {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return orders;
  return orders.filter((o) =>
    [o.order_number, o.customer_name, o.customer_phone, o.organization_name]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(q))
  );
}
