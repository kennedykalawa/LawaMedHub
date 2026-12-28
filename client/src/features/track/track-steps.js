export const TRACK_FLOW_STEPS = [
  { id: 'pending', label: 'Placed' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'invoiced', label: 'Invoiced' },
  { id: 'packed', label: 'Packed' },
  { id: 'in_transit', label: 'In Transit' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'received', label: 'Received' },
];

export function getStepIndex(status) {
  const idx = TRACK_FLOW_STEPS.findIndex((s) => s.id === status);
  return idx === -1 ? 0 : idx;
}

export function canConfirmReceived(status) {
  return status === 'in_transit' || status === 'delivered';
}
