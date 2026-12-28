export const ORDER_STATUS_OPTIONS = [
  { id: 'pending', label: 'Pending' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'invoiced', label: 'Invoiced' },
  { id: 'packed', label: 'Packed' },
  { id: 'in_transit', label: 'In Transit' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'received', label: 'Received' },
  { id: 'cancelled', label: 'Cancelled' },
];

export function canEditOrderStatus(queueTab) {
  return queueTab !== 'trash';
}
