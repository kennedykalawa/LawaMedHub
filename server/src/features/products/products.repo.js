import { pool } from '../../shared/config/db.js';

const SORT_MAP = {
  newest: 'p.created_at DESC',
  price_asc: 'COALESCE(p.discount_price, p.price) ASC',
  price_desc: 'COALESCE(p.discount_price, p.price) DESC',
  featured: 'p.is_featured DESC, p.created_at DESC',
};

export async function listProducts({
  category,
  search,
  minPrice,
  maxPrice,
  certification,
  sort = 'newest',
  includeInactive = false,
} = {}) {
  const conditions = [];
  const params = [];

  if (!includeInactive) {
    conditions.push('p.is_active = TRUE');
  }
  if (category) {
    params.push(category);
    conditions.push(`c.slug = $${params.length}`);
  }
  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(p.name ILIKE $${params.length} OR p.description ILIKE $${params.length} OR p.sku ILIKE $${params.length})`);
  }
  if (minPrice !== undefined && minPrice !== '') {
    params.push(Number(minPrice));
    conditions.push(`COALESCE(p.discount_price, p.price) >= $${params.length}`);
  }
  if (maxPrice !== undefined && maxPrice !== '') {
    params.push(Number(maxPrice));
    conditions.push(`COALESCE(p.discount_price, p.price) <= $${params.length}`);
  }
  if (certification) {
    params.push(`%${certification}%`);
    conditions.push(`p.certification ILIKE $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = SORT_MAP[sort] || SORT_MAP.newest;

  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     ${whereClause}
     ORDER BY ${orderBy}`,
    params
  );

  return rows;
}

export async function findProductBySlug(slug) {
  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.slug = $1`,
    [slug]
  );
  if (!rows[0]) return null;

  const tiers = await pool.query(
    `SELECT id, min_qty, unit_price
     FROM product_bulk_tiers
     WHERE product_id = $1
     ORDER BY min_qty ASC`,
    [rows[0].id]
  );
  return { ...rows[0], bulk_tiers: tiers.rows };
}

export async function findProductById(id) {
  const { rows } = await pool.query(`SELECT * FROM products WHERE id = $1`, [id]);
  if (!rows[0]) return null;
  const tiers = await pool.query(
    `SELECT id, min_qty, unit_price FROM product_bulk_tiers WHERE product_id = $1 ORDER BY min_qty ASC`,
    [id]
  );
  return { ...rows[0], bulk_tiers: tiers.rows };
}

export async function createProduct(data) {
  const { rows } = await pool.query(
    `INSERT INTO products (
      category_id, sku, name, slug, description, specs, certification,
      price, discount_price, stock_qty, handling_type, image_id, spec_sheet_id, is_featured, is_active
    ) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14,$15)
    RETURNING *`,
    [
      data.categoryId,
      data.sku,
      data.name,
      data.slug,
      data.description,
      JSON.stringify(data.specs),
      data.certification,
      data.price,
      data.discountPrice,
      data.stockQty,
      data.handlingType,
      data.imageId,
      data.specSheetId,
      data.isFeatured,
      data.isActive,
    ]
  );
  return rows[0];
}

export async function updateProduct(id, data) {
  const { rows } = await pool.query(
    `UPDATE products SET
      category_id = $2, sku = $3, name = $4, slug = $5, description = $6,
      specs = $7::jsonb, certification = $8, price = $9, discount_price = $10,
      stock_qty = $11, handling_type = $12, image_id = $13, spec_sheet_id = $14,
      is_featured = $15, is_active = $16, updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [
      id,
      data.categoryId,
      data.sku,
      data.name,
      data.slug,
      data.description,
      JSON.stringify(data.specs),
      data.certification,
      data.price,
      data.discountPrice,
      data.stockQty,
      data.handlingType,
      data.imageId,
      data.specSheetId,
      data.isFeatured,
      data.isActive,
    ]
  );
  return rows[0] || null;
}

export async function replaceBulkTiers(productId, bulkTiers = []) {
  await pool.query(`DELETE FROM product_bulk_tiers WHERE product_id = $1`, [productId]);
  for (const tier of bulkTiers) {
    await pool.query(
      `INSERT INTO product_bulk_tiers (product_id, min_qty, unit_price) VALUES ($1, $2, $3)`,
      [productId, tier.minQty, tier.unitPrice]
    );
  }
}

export async function deleteProductById(id) {
  const { rowCount } = await pool.query(`DELETE FROM products WHERE id = $1`, [id]);
  return rowCount > 0;
}

export async function listLowStockProducts(threshold = 5) {
  const { rows } = await pool.query(
    `SELECT id, sku, name, stock_qty, handling_type
     FROM products
     WHERE is_active = TRUE AND stock_qty <= $1
     ORDER BY stock_qty ASC, name ASC`,
    [Number(threshold)]
  );
  return rows;
}
