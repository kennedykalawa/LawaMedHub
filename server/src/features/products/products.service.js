import * as productsRepo from './products.repo.js';

function makeSlug(name, sku) {
  const base = String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const suffix = String(sku || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  return suffix ? `${base}-${suffix}` : base;
}

export async function getCatalog(filters = {}, repo = productsRepo) {
  return repo.listProducts(filters);
}

export async function getProductDetails(slug, repo = productsRepo) {
  const product = await repo.findProductBySlug(slug);
  if (!product) {
    const err = new Error('Product not found');
    err.status = 404;
    throw err;
  }
  return product;
}

export async function createEquipment(data, repo = productsRepo) {
  const slug = makeSlug(data.name, data.sku);
  const created = await repo.createProduct({ ...data, slug });
  if (data.bulkTiers?.length) {
    await repo.replaceBulkTiers(created.id, data.bulkTiers);
  }
  return repo.findProductById(created.id);
}

export async function updateEquipment(id, data, repo = productsRepo) {
  const slug = makeSlug(data.name, data.sku);
  const updated = await repo.updateProduct(id, { ...data, slug });
  if (!updated) {
    const err = new Error('Product not found');
    err.status = 404;
    throw err;
  }
  await repo.replaceBulkTiers(id, data.bulkTiers || []);
  return repo.findProductById(id);
}

export async function removeEquipment(id, repo = productsRepo) {
  const deleted = await repo.deleteProductById(id);
  if (!deleted) {
    const err = new Error('Product not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}

export async function getLowStockAlerts(threshold = 5, repo = productsRepo) {
  return repo.listLowStockProducts(threshold);
}
