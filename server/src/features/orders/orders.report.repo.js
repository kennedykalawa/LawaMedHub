import { pool } from '../../shared/config/db.js';

function buildDateFilter(from, to) {
  const conditions = [`deleted_at IS NULL`, `status != 'cancelled'`];
  const params = [];

  if (from) {
    params.push(from);
    conditions.push(`created_at >= $${params.length}::date`);
  }
  if (to) {
    params.push(to);
    conditions.push(`created_at < ($${params.length}::date + INTERVAL '1 day')`);
  }
  return { where: conditions.join(' AND '), params };
}

export async function getSalesSummary({ from, to } = {}) {
  const { where, params } = buildDateFilter(from, to);
  const { rows } = await pool.query(
    `SELECT
       COUNT(*)::int AS total_orders,
       COALESCE(SUM(total_amount), 0)::numeric(12,2) AS total_revenue,
       COALESCE(AVG(total_amount), 0)::numeric(12,2) AS avg_order_value,
       COALESCE(SUM(discount_amount), 0)::numeric(12,2) AS total_discounts,
       COALESCE(SUM(delivery_fee), 0)::numeric(12,2) AS total_delivery_fees
     FROM orders
     WHERE ${where}`,
    params
  );
  return rows[0];
}

export async function getSalesByStatus({ from, to } = {}) {
  const { where, params } = buildDateFilter(from, to);
  const { rows } = await pool.query(
    `SELECT status, COUNT(*)::int AS count, COALESCE(SUM(total_amount), 0)::numeric(12,2) AS revenue
     FROM orders
     WHERE ${where}
     GROUP BY status
     ORDER BY count DESC`,
    params
  );
  return rows;
}

export async function getTopSellingProducts({ from, to, limit = 10 } = {}) {
  const { where, params } = buildDateFilter(from, to);
  const qualifiedWhere = where.replace(/\b(deleted_at|status|created_at)\b/g, 'o.$1');
  params.push(limit);

  const { rows } = await pool.query(
    `SELECT
       oi.product_name,
       SUM(oi.quantity)::int AS units_sold,
       COALESCE(SUM(oi.line_total), 0)::numeric(12,2) AS revenue
     FROM order_items oi
     INNER JOIN orders o ON o.id = oi.order_id
     WHERE ${qualifiedWhere}
     GROUP BY oi.product_name
     ORDER BY revenue DESC
     LIMIT $${params.length}`,
    params
  );
  return rows;
}

export async function getDailySales({ from, to } = {}) {
  const { where, params } = buildDateFilter(from, to);
  const { rows } = await pool.query(
    `SELECT
       TO_CHAR(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS day,
       COUNT(*)::int AS orders_count,
       COALESCE(SUM(total_amount), 0)::numeric(12,2) AS revenue
     FROM orders
     WHERE ${where}
     GROUP BY day
     ORDER BY day DESC
     LIMIT 30`,
    params
  );
  return rows;
}
