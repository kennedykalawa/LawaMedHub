export const CLIENT_DELIVERY_OPTIONS = [
  { id: 'COURIER', label: 'Standard Medical Courier', desc: 'Free on orders KSh 25,000+', fee: 350 },
  { id: 'COLD_CHAIN', label: 'Cold-Chain Refrigerated', desc: 'Temperature-controlled reagents & kits', fee: 900 },
  { id: 'FREIGHT', label: 'Heavy Freight & Setup', desc: 'Autoclaves, hospital beds & theatre gear', fee: 2500 },
  { id: 'PICKUP', label: 'Warehouse Pickup (Nairobi)', desc: 'Collect directly from our supply hub', fee: 0 },
];

export function estimateDeliveryFee(method = 'COURIER', subtotal = 0) {
  const found = CLIENT_DELIVERY_OPTIONS.find((opt) => opt.id === method) || CLIENT_DELIVERY_OPTIONS[0];
  if (found.id === 'COURIER' && Number(subtotal) >= 25000) return 0;
  return found.fee;
}
