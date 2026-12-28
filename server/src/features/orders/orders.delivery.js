import { roundMoney } from '../../shared/utils/currency.js';

export const DELIVERY_OPTIONS = {
  COURIER: { id: 'COURIER', label: 'Standard Medical Courier', baseFee: 350 },
  COLD_CHAIN: { id: 'COLD_CHAIN', label: 'Cold-Chain Refrigerated', baseFee: 900 },
  FREIGHT: { id: 'FREIGHT', label: 'Heavy Freight & Setup', baseFee: 2500 },
  PICKUP: { id: 'PICKUP', label: 'Warehouse Pickup (Nairobi)', baseFee: 0 },
};

/**
 * Computes delivery fee based on the selected handling method and subtotal.
 */
export function calculateDeliveryFee(method = 'COURIER', subtotal = 0) {
  const option = DELIVERY_OPTIONS[method] || DELIVERY_OPTIONS.COURIER;
  if (option.id === 'COURIER' && Number(subtotal) >= 25000) {
    return 0;
  }
  return roundMoney(option.baseFee);
}
