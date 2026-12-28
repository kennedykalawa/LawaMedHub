export function validateDiscountDraft(form = {}) {
  const code = String(form.code || '').trim().toUpperCase();
  const value = Number(form.value);
  if (!code) return 'Discount code is required.';
  if (!Number.isFinite(value) || value <= 0) return 'Discount value must be positive.';
  if (form.discountType === 'PERCENT' && value > 100) return 'Percentage cannot exceed 100%.';
  return '';
}
