import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { X } from '../../shared/icons.jsx';

export function CatalogEditModal({ product, token, onClose, onSaved }) {
  const [price, setPrice] = useState(String(product?.price || ''));
  const [discountPrice, setDiscountPrice] = useState(String(product?.discount_price || ''));
  const [stockQty, setStockQty] = useState(String(product?.stock_qty ?? 0));
  const [isFeatured, setIsFeatured] = useState(Boolean(product?.is_featured));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!product) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await apiRequest(`/api/products/${product.id}`, {
        method: 'PUT',
        token,
        body: {
          categoryId: product.category_id,
          sku: product.sku,
          name: product.name,
          description: product.description,
          specs: product.specs,
          certification: product.certification,
          handlingType: product.handling_type,
          imageId: product.image_id,
          specSheetId: product.spec_sheet_id,
          price: Number(price),
          discountPrice: discountPrice ? Number(discountPrice) : null,
          stockQty: Number(stockQty || 0),
          isFeatured,
          isActive: product.is_active,
        },
      });
      onSaved(res.product);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal-panel" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()} onSubmit={handleSave}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Edit {product.name}</h3>
          <button type="button" className="cat-pill" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="field-group">
          <label>Price (KSh)</label>
          <input type="number" min="1" className="field-input" required value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div className="field-group">
          <label>Offer Price (Optional)</label>
          <input type="number" min="1" className="field-input" value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} />
        </div>
        <div className="field-group">
          <label>Stock Qty</label>
          <input type="number" min="0" className="field-input" value={stockQty} onChange={(e) => setStockQty(e.target.value)} />
        </div>
        <label style={{ fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
          Featured on Landing Page
        </label>

        {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.86rem' }}>{error}</p>}
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
