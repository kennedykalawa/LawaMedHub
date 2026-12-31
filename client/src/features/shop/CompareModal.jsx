import { X } from '../../shared/icons.jsx';
import { formatKsh } from '../../shared/storage.js';
import { collectSpecKeys } from './compare-helpers.js';
import { getComparedBestPriceId, getEffectiveComparePrice } from './compare-pricing.js';
import { ComparePreviewCell } from './ComparePreviewCell.jsx';
import { CompareSpecRow } from './CompareSpecRow.jsx';

export function CompareModal({ open, items = [], onClose, onAddToCart }) {
  if (!open || items.length < 2) return null;

  const specKeys = collectSpecKeys(items);
  const bestPriceId = getComparedBestPriceId(items);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: '940px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.3rem' }}>Side-by-Side Equipment Comparison</h2>
          <button type="button" className="cat-pill" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {items.map((item) => (
                  <th key={item.id} style={{ minWidth: '180px' }}>{item.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Preview</strong></td>
                {items.map((item) => <ComparePreviewCell key={item.id} item={item} />)}
              </tr>
              <tr>
                <td><strong>Price</strong></td>
                {items.map((item) => (
                  <td key={item.id}>
                    <strong>{formatKsh(getEffectiveComparePrice(item))}</strong>
                    {item.id === bestPriceId && <span className="compare-best-badge">Best Value</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <td><strong>Certification</strong></td>
                {items.map((item) => <td key={item.id}>{item.certification || 'Standard'}</td>)}
              </tr>
              <tr>
                <td><strong>Handling</strong></td>
                {items.map((item) => <td key={item.id}>{item.handling_type}</td>)}
              </tr>
              <tr>
                <td><strong>Availability</strong></td>
                {items.map((item) => (
                  <td key={item.id}>{Number(item.stock_qty) > 0 ? `${item.stock_qty} in stock` : 'Out of stock'}</td>
                ))}
              </tr>
              {specKeys.map((key) => (
                <CompareSpecRow key={key} specKey={key} items={items} />
              ))}
              <tr>
                <td />
                {items.map((item) => (
                  <td key={item.id}>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                      disabled={Number(item.stock_qty) <= 0}
                      onClick={() => {
                        onAddToCart(item, 1);
                        onClose();
                      }}
                    >
                      Add to Cart
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
