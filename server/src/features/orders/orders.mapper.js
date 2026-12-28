export function toOrderSummary(order) {
  if (!order) return null;
  return {
    id: order.id,
    order_number: order.order_number,
    order_type: order.order_type,
    status: order.status,
    customer_name: order.customer_name,
    organization_name: order.organization_name,
    delivery_method: order.delivery_method,
    delivery_address: order.delivery_address,
    subtotal: order.subtotal,
    discount_amount: order.discount_amount,
    delivery_fee: order.delivery_fee,
    total_amount: order.total_amount,
    received_at: order.received_at,
    created_at: order.created_at,
  };
}
