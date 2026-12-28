export function normalizeProductFormPayload(form = {}, bulkTiers = [], imageId = null, specSheetId = null) {
  return {
    categoryId: form.categoryId ? Number(form.categoryId) : null,
    sku: String(form.sku || '').trim().toUpperCase(),
    name: String(form.name || '').trim(),
    description: String(form.description || '').trim(),
    certification: String(form.certification || '').trim() || null,
    price: Number(form.price),
    discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
    stockQty: Number(form.stockQty || 0),
    handlingType: form.handlingType || 'STANDARD',
    isFeatured: Boolean(form.isFeatured),
    imageId,
    specSheetId,
    bulkTiers: (bulkTiers || [])
      .map((t) => ({ minQty: Number(t.minQty), unitPrice: Number(t.unitPrice) }))
      .filter((t) => t.minQty > 1 && t.unitPrice > 0),
  };
}
