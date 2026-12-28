import * as categoriesRepo from './categories.repo.js';

function toSlug(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function getAllCategories(repo = categoriesRepo) {
  return repo.listCategories();
}

export async function addCategory({ name, description }, repo = categoriesRepo) {
  const cleanName = String(name || '').trim();
  if (!cleanName) {
    const err = new Error('Category name is required');
    err.status = 400;
    throw err;
  }

  const slug = toSlug(cleanName);
  const existing = await repo.findCategoryBySlug(slug);
  if (existing) {
    const err = new Error('Category already exists');
    err.status = 409;
    throw err;
  }

  return repo.createCategory({ name: cleanName, slug, description });
}

export async function removeCategory(id, repo = categoriesRepo) {
  const deleted = await repo.deleteCategoryById(id);
  if (!deleted) {
    const err = new Error('Category not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}
