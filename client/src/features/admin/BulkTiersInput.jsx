export function BulkTiersInput({ tiers = [], onChange }) {
  const addTier = () => onChange([...tiers, { minQty: '10', unitPrice: '' }]);
  const updateTier = (idx, key, val) => {
    onChange(tiers.map((t, i) => (i === idx ? { ...t, [key]: val } : t)));
  };
  const removeTier = (idx) => onChange(tiers.filter((_, i) => i !== idx));

  return (
    <div style={{ display: 'grid', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Bulk Pricing Tiers (Optional)
        </span>
        <button type="button" className="cat-pill" onClick={addTier}>
          + Add Tier
        </button>
      </div>
      {tiers.map((tier, idx) => (
        <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="number"
            min="2"
            className="field-input"
            style={{ width: '130px' }}
            placeholder="Min Qty"
            value={tier.minQty}
            onChange={(e) => updateTier(idx, 'minQty', e.target.value)}
          />
          <input
            type="number"
            min="1"
            className="field-input"
            style={{ width: '160px' }}
            placeholder="Unit Price (KSh)"
            value={tier.unitPrice}
            onChange={(e) => updateTier(idx, 'unitPrice', e.target.value)}
          />
          <button type="button" className="cat-pill" onClick={() => removeTier(idx)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
