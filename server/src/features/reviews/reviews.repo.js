import { pool } from '../../shared/config/db.js';

export async function listVisibleReviewsByProduct(productId) {
  const { rows } = await pool.query(
    `SELECT id, product_id, reviewer_name, rating, comment, is_verified_buyer, created_at
     FROM product_reviews
     WHERE product_id = $1 AND is_visible = TRUE
     ORDER BY created_at DESC`,
    [productId]
  );
  return rows;
}

export async function listAllReviews() {
  const { rows } = await pool.query(
    `SELECT r.*, p.name AS product_name
     FROM product_reviews r
     LEFT JOIN products p ON p.id = r.product_id
     ORDER BY r.created_at DESC`
  );
  return rows;
}

export async function findVerifiedOrderForProduct(orderNumber, productId) {
  if (!orderNumber) return null;
  const { rows } = await pool.query(
    `SELECT o.id
     FROM orders o
     INNER JOIN order_items oi ON oi.order_id = o.id
     WHERE o.order_number = $1
       AND oi.product_id = $2
       AND o.status IN ('delivered', 'received')
       AND o.deleted_at IS NULL
     LIMIT 1`,
    [orderNumber, productId]
  );
  return rows[0] || null;
}

export async function insertReview({ productId, orderId, reviewerName, rating, comment, isVerifiedBuyer }) {
  const { rows } = await pool.query(
    `INSERT INTO product_reviews (product_id, order_id, reviewer_name, rating, comment, is_verified_buyer)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, product_id, reviewer_name, rating, comment, is_verified_buyer, is_visible, created_at`,
    [productId, orderId, reviewerName, rating, comment, isVerifiedBuyer]
  );
  return rows[0];
}

export async function setReviewVisibility(id, isVisible) {
  const { rows } = await pool.query(
    `UPDATE product_reviews SET is_visible = $2 WHERE id = $1 RETURNING *`,
    [id, isVisible]
  );
  return rows[0] || null;
}
