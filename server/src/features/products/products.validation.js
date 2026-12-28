const ALLOWED_HANDLING = new Set(['STANDARD', 'COLD_CHAIN', 'FREIGHT']);

export function validateProductPayload(body = {}) {
  const name = String(body.name || '').trim();
  const sku = String(body.sku || '').trim().toUpperCase();
  const price = Number(body.price);
  const discountPrice = body.discountPrice !== undefined && body.discountPrice !== '' && body.discountPrice !== null
    ? Number(body.discountPrice)
    : null;
  const stockQty = Math.max(0, Number.parseInt(body.stockQty ?? 0, 10) || 0);
  const handlingType = ALLOWED_HANDLING.has(body.handlingType) ? body.handlingType : 'STANDARD';

  if (!name || !sku || !Number.isFinite(price) || price <= 0) {
    const err = new Error('Product name, SKU, and positive price are required');
    err.status = 400;
    throw err;
  }

  if (discountPrice !== null && (!Number.isFinite(discountPrice) || discountPrice <= 0 || discountPrice >= price)) {
    const err = new Error('Discount price must be positive and lower than base price');
    err.status = 400;
    throw err;
  }

  const bulkTiers = Array.isArray(body.bulkTiers)
    ? body.bulkTiers
        .map((t) => ({
          minQty: Number.parseInt(t.minQty ?? t.min_qty, 10),
          unitPrice: Number(t.unitPrice ?? t.unit_price),
        }))
        .filter((t) => Number.isFinite(t.minQty) && t.minQty > 1 && Number.isFinite(t.unitPrice) && t.unitPrice > 0)
    : [];

  return {
    categoryId: body.categoryId ? Number(body.categoryId) : null,
    sku,
    name,
    description: String(body.description || '').trim(),
    specs: body.specs && typeof body.specs === 'object' ? body.specs : {},
    certification: String(body.certification || '').trim() || null,
    price,
    discountPrice,
    stockQty,
    handlingType,
    imageId: body.imageId || null,
    specSheetId: body.specSheetId || null,
    isFeatured: Boolean(body.isFeatured),
    isActive: body.isActive === undefined ? true : Boolean(body.isActive),
    bulkTiers,
  };
}
