import * as reportRepo from './orders.report.repo.js';

export async function getAdminSalesReport({ from, to } = {}, repo = reportRepo) {
  const [summary, byStatus, topProducts, daily] = await Promise.all([
    repo.getSalesSummary({ from, to }),
    repo.getSalesByStatus({ from, to }),
    repo.getTopSellingProducts({ from, to, limit: 10 }),
    repo.getDailySales({ from, to }),
  ]);

  return {
    range: { from: from || null, to: to || null },
    summary,
    byStatus,
    topProducts,
    daily,
  };
}

export function formatSalesReportCsv(report) {
  const lines = [
    'Day,Orders,Revenue (KSh)',
    ...(report.daily || []).map((row) => `${row.day},${row.orders_count},${row.revenue}`),
    '',
    'Top Equipment,Units Sold,Revenue (KSh)',
    ...(report.topProducts || []).map(
      (p) => `"${String(p.product_name).replace(/"/g, '""')}",${p.units_sold},${p.revenue}`
    ),
  ];
  return lines.join('\n');
}
