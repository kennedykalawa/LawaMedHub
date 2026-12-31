import { formatKsh } from '../../shared/storage.js';
import { StockBadge } from './StockBadge.jsx';

export function CatalogTable({ products = [], onEdit, onDelete }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="admin-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Price</th>
            <th>Offer</th>
            <th>Stock</th>
            <th>Handling</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.sku}</strong></td>
                <td>{p.name}</td>
                <td>{formatKsh(p.price)}</td>
                <td>{p.discount_price ? formatKsh(p.discount_price) : '—'}</td>
                <td>
                  <span>{p.stock_qty}</span>{' '}
                  <StockBadge stockQty={p.stock_qty} />
                </td>
                <td>{p.handling_type}</td>
              <td style={{ display: 'flex', gap: '6px' }}>
                {onEdit && (
                  <button type="button" className="cat-pill" onClick={() => onEdit(p)}>
                    Edit
                  </button>
                )}
                <button
                  type="button"
                  className="cat-pill"
                  style={{ color: 'var(--status-danger)' }}
                  onClick={() => onDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
