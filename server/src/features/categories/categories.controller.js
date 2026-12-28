import * as categoriesService from './categories.service.js';

export async function list(_req, res, next) {
  try {
    const categories = await categoriesService.getAllCategories();
    res.json({ categories });
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const category = await categoriesService.addCategory(req.body || {});
    res.status(201).json({ category });
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const result = await categoriesService.removeCategory(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
