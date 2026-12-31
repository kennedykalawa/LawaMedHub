import * as productsService from './products.service.js';
import { validateProductPayload } from './products.validation.js';

export async function list(req, res, next) {
  try {
    const products = await productsService.getCatalog({
      category: req.query.category,
      search: req.query.search,
      minPrice: req.query.minPrice,
      maxPrice: req.query.maxPrice,
      certification: req.query.certification,
      sort: req.query.sort,
      includeInactive: req.query.includeInactive === 'true' && Boolean(req.admin),
    });
    res.json({ products });
  } catch (err) {
    next(err);
  }
}

export async function getBySlug(req, res, next) {
  try {
    const product = await productsService.getProductDetails(req.params.slug);
    res.json({ product });
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const payload = validateProductPayload(req.body);
    const product = await productsService.createEquipment(payload);
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const payload = validateProductPayload(req.body);
    const product = await productsService.updateEquipment(req.params.id, payload);
    res.json({ product });
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const result = await productsService.removeEquipment(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function lowStock(req, res, next) {
  try {
    const threshold = Math.max(0, Number.parseInt(req.query.threshold ?? 5, 10) || 5);
    const products = await productsService.getLowStockAlerts(threshold);
    res.json({ products });
  } catch (err) {
    next(err);
  }
}
