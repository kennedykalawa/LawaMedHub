import test from 'node:test';
import assert from 'node:assert/strict';
import { formatSalesReportCsv, getAdminSalesReport } from './orders.report.service.js';

test('getAdminSalesReport aggregates summary, status, top products, and daily sales', async () => {
  const fakeRepo = {
    getSalesSummary: async () => ({ total_orders: 4, total_revenue: '25000.00' }),
    getSalesByStatus: async () => [{ status: 'received', count: 4, revenue: '25000.00' }],
    getTopSellingProducts: async () => [{ product_name: 'Stethoscope', units_sold: 5, revenue: '15000.00' }],
    getDailySales: async () => [{ day: '2026-12-29', orders_count: 4, revenue: '25000.00' }],
  };

  const report = await getAdminSalesReport({ from: '2026-12-01', to: '2026-12-29' }, fakeRepo);
  assert.equal(report.summary.total_orders, 4);
  const csv = formatSalesReportCsv(report);
  assert.match(csv, /2026-12-29,4,25000\.00/);
  assert.match(csv, /"Stethoscope",5,15000\.00/);
});
