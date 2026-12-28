import { formatKsh } from '../../shared/storage.js';
import { getCartItemUnitPrice } from '../cart/cart-pricing.js';

export function buildCheckoutPreviewLines({ customerName, deliveryMethod, items = [], total = 0 }) {
  const header = `LawaMedHub Order (${customerName || 'Customer'})`;
  const lines = items.map((it) => `- ${it.name} x${it.quantity} (${formatKsh(getCartItemUnitPrice(it) * it.quantity)})`);
  return [header, ...lines, `Delivery: ${deliveryMethod}`, `Total: ${formatKsh(total)}`].join('\n');
}
