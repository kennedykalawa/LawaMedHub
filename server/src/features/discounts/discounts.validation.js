export function validateDiscountPayload(body = {}) {
  const code = String(body.code || '').trim().toUpperCase();
  const discountType = body.discountType === 'FIXED' ? 'FIXED' : 'PERCENT';
  const value = Number(body.value);
  const minOrderAmount = Math.max(0, Number(body.minOrderAmount || 0));
  const expiresAt = body.expiresAt ? new Date(body.expiresAt).toISOString() : null;

  if (!code || !Number.isFinite(value) || value <= 0) {
    const err = new Error('Discount code and positive value are required');
    err.status = 400;
    throw err;
  }

  if (discountType === 'PERCENT' && value > 100) {
    const err = new Error('Percentage discount cannot exceed 100%');
    err.status = 400;
    throw err;
  }

  return {
    code,
    discountType,
    value,
    minOrderAmount,
    expiresAt,
    isActive: body.isActive === undefined ? true : Boolean(body.isActive),
  };
}
