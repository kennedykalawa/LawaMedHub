import { formatKsh } from '../../shared/storage.js';

export function DiscountTable({ discounts = [], onToggle, onDelete }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Type</th>
            <th>Value</th>
            <th>Min Order</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {discounts.map((d) => (
            <tr key={d.id}>
              <td><strong>{d.code}</strong></td>
              <td>{d.discount_type}</td>
              <td>{d.discount_type === 'PERCENT' ? `${d.value}%` : formatKsh(d.value)}</td>
              <td>{formatKsh(d.min_order_amount)}</td>
              <td>{d.is_active ? 'Active' : 'Paused'}</td>
              <td style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="cat-pill" onClick={() => onToggle(d.id, !d.is_active)}>
                  {d.is_active ? 'Pause' : 'Activate'}
                </button>
                <button type="button" className="cat-pill" style={{ color: 'var(--status-danger)' }} onClick={() => onDelete(d.id)}>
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
