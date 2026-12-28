export function encodePayloadBase64(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function buildInvoiceGeneratorLink(baseUrl, payload) {
  const cleanBase = String(baseUrl || 'https://invoice-receipt-generator-taupe.vercel.app').replace(/\/$/, '');
  const encoded = encodePayloadBase64(payload);
  return `${cleanBase}/#payload=${encodeURIComponent(encoded)}`;
}

export async function fetchLogoAsDataUrl(logoPath = '/lawamedhub-logo.png') {
  try {
    const res = await fetch(logoPath);
    if (!res.ok) return '';
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
  } catch {
    return '';
  }
}
