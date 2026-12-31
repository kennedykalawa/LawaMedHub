import { summarizeCatalogStats } from './admin-stats.js';
import { countLowStockProducts } from './stock-alerts.js';

export function AdminStatsBar({ products = [], categories = [] }) {
  const stats = summarizeCatalogStats(products, categories);
  const lowStockCount = countLowStockProducts(products);
  const cards = [
    { label: 'Total Equipment', value: stats.totalProducts },
    { label: 'Featured Items', value: stats.featuredProducts },
    { label: 'Active Offers', value: stats.offerProducts },
    { label: 'Low / Out Stock', value: lowStockCount, warn: lowStockCount > 0 },
    { label: 'Categories', value: stats.totalCategories },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
      {cards.map((c) => (
        <div key={c.label} className="admin-order-card" style={{ textAlign: 'center', padding: '12px' }}>
          <strong style={{ fontSize: '1.3rem', color: c.warn ? 'var(--status-warning)' : 'var(--brand-blue)' }}>{c.value}</strong>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.label}</span>
        </div>
      ))}
    </div>
  );
}
