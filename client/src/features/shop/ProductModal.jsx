import { useEffect, useState } from 'react';
import { apiRequest, getAssetUrl } from '../../shared/api-client.js';
import { FileText, Package, ShoppingCart, X } from '../../shared/icons.jsx';
import { formatKsh } from '../../shared/storage.js';
import { BulkTiersBox } from './BulkTiersBox.jsx';
import { ProductReviewsBox } from './ProductReviewsBox.jsx';
import { ProductSpecsTable } from './ProductSpecsTable.jsx';
import { StockPill } from './StockPill.jsx';

export function ProductModal({ product, onClose, onAddToCart }) {
  const [details, setDetails] = useState(product);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setDetails(product);
    if (!product?.slug) return;
    apiRequest(`/api/products/${product.slug}`)
      .then((res) => {
        if (res.product) setDetails(res.product);
      })
      .catch(() => {});
  }, [product]);

  if (!details) return null;

  const hasOffer =
    details.discount_price !== null &&
    details.discount_price !== undefined &&
    Number(details.discount_price) > 0 &&
    Number(details.discount_price) < Number(details.price);
  const unitPrice = hasOffer ? details.discount_price : details.price;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-teal)' }}>
              {details.category_name || 'Medical Equipment'} · SKU {details.sku}
            </span>
            <h2 style={{ fontSize: '1.35rem' }}>{details.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ border: 'none', background: 'var(--bg-page)', padding: '8px', borderRadius: '999px', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 240px) 1fr', gap: '20px', alignItems: 'start' }}>
          <div style={{ background: 'var(--bg-page)', borderRadius: 'var(--radius-md)', padding: '16px', display: 'flex', justifyContent: 'center' }}>
            {details.image_id ? (
              <img src={getAssetUrl(details.image_id)} alt={details.name} style={{ maxHeight: '190px', objectFit: 'contain' }} />
            ) : (
              <Package size={64} color="var(--brand-teal)" />
            )}
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              {details.description || 'Hospital-grade medical supply.'}
            </p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.35rem', color: 'var(--brand-blue)' }}>
                {formatKsh(unitPrice)}
              </strong>
              {hasOffer && (
                <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                  {formatKsh(details.price)}
                </span>
              )}
              <StockPill stockQty={details.stock_qty} />
            </div>

            <BulkTiersBox tiers={details.bulk_tiers} />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="field-input"
                style={{ width: '90px' }}
              />
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onAddToCart(details, qty);
                  onClose();
                }}
              >
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </button>
              {details.spec_sheet_id && (
                <a
                  href={getAssetUrl(details.spec_sheet_id)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ textDecoration: 'none' }}
                >
                  <FileText size={16} />
                  <span>Spec Sheet (PDF)</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <ProductSpecsTable
          specs={details.specs}
          handlingType={details.handling_type}
          certification={details.certification}
        />

        <ProductReviewsBox productId={details.id} />
      </div>
    </div>
  );
}
