import { useState } from 'react';

export function OrderWhatsappFallback({ whatsappUrl }) {
  const [copied, setCopied] = useState(false);

  if (!whatsappUrl) return null;

  const decoded = (() => {
    try {
      const raw = whatsappUrl.split('?text=')[1] || '';
      return decodeURIComponent(raw);
    } catch {
      return '';
    }
  })();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(decoded);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors.
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '520px', textAlign: 'left', marginTop: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>WhatsApp message preview:</span>
        <button type="button" className="cat-pill" onClick={handleCopy}>
          {copied ? 'Copied' : 'Copy Message'}
        </button>
      </div>
      <pre
        style={{
          whiteSpace: 'pre-wrap',
          fontSize: '0.78rem',
          padding: '10px 12px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-page)',
          border: '1px solid var(--border-subtle)',
          maxHeight: '150px',
          overflowY: 'auto',
        }}
      >
        {decoded}
      </pre>
    </div>
  );
}
