import { useState } from 'react';

export function TrackShareLink({ orderNumber, token }) {
  const [copied, setCopied] = useState(false);

  if (!orderNumber || !token) return null;

  const url = `${window.location.origin}/?track=${encodeURIComponent(orderNumber)}&token=${encodeURIComponent(token)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  return (
    <button type="button" className="cat-pill" onClick={handleCopy}>
      {copied ? 'Tracking Link Copied' : 'Copy Tracking Link'}
    </button>
  );
}
