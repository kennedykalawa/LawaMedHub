import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { FileText } from '../../shared/icons.jsx';
import { buildInvoiceGeneratorLink, fetchLogoAsDataUrl } from './admin-helpers.js';

export function GenerateInvoiceButton({ orderId, token, onGenerated }) {
  const [busy, setBusy] = useState(false);
  const [lastPayload, setLastPayload] = useState(null);

  const handleGenerate = async () => {
    setBusy(true);
    try {
      const logoDataUrl = await fetchLogoAsDataUrl('/lawamedhub-logo.png');
      const res = await apiRequest(`/api/orders/admin/${orderId}/invoice`, {
        method: 'POST',
        token,
        body: { logoDataUrl },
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
    a.download = `${lastPayload.docNumber || 'LMH-invoice'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'inline-flex', gap: '8px', flexWrap: 'wrap' }}>
      <button
        type="button"
        className="btn-primary"
        style={{ padding: '8px 14px', fontSize: '0.84rem' }}
        disabled={busy}
        onClick={handleGenerate}
      >
        <FileText size={15} />
        <span>{busy ? 'Preparing...' : 'Generate Invoice'}</span>
      </button>
      {lastPayload && (
        <button
          type="button"
          className="cat-pill"
          onClick={handleDownloadJson}
        >
          Download JSON
        </button>
      )}
    </div>
  );
}
