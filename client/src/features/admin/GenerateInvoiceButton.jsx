import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { FileText } from '../../shared/icons.jsx';
import { buildInvoiceGeneratorLink, fetchLogoAsDataUrl } from './admin-helpers.js';

export function GenerateInvoiceButton({ orderId, token, onGenerated }) {
  const [docType, setDocType] = useState('Invoice');
  const [busy, setBusy] = useState(false);
  const [lastPayload, setLastPayload] = useState(null);

  const handleGenerate = async () => {
    setBusy(true);
    try {
      const logoDataUrl = await fetchLogoAsDataUrl('/lawamedhub-invoice-logo.png');
      const res = await apiRequest(`/api/orders/admin/${orderId}/invoice`, {
        method: 'POST',
        token,
        body: { logoDataUrl, docType },
      });
      setLastPayload(res.payload);
      if (onGenerated) onGenerated(res.order);

      const targetUrl = buildInvoiceGeneratorLink(res.invoiceGeneratorUrl, res.payload);
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadJson = () => {
    if (!lastPayload) return;
    const blob = new Blob([JSON.stringify(lastPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lastPayload.docNumber || 'LMH'}-${docType.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'inline-flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
      <select
        className="field-input"
        style={{ width: 'auto', padding: '6px 10px', fontSize: '0.82rem' }}
        value={docType}
        onChange={(e) => setDocType(e.target.value)}
      >
        <option value="Invoice">Invoice</option>
        <option value="Receipt">Receipt</option>
      </select>
      <button
        type="button"
        className="btn-primary"
        style={{ padding: '8px 14px', fontSize: '0.84rem' }}
        disabled={busy}
        onClick={handleGenerate}
      >
        <FileText size={15} />
        <span>{busy ? 'Preparing...' : `Generate ${docType}`}</span>
      </button>
      {lastPayload && (
        <button type="button" className="cat-pill" onClick={handleDownloadJson}>
          Download JSON
        </button>
      )}
    </div>
  );
}
