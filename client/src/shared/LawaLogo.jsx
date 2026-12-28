/**
 * Renders the transparent LawaMedHub logo inside a fixed-aspect container
 * so it never stretches or clips in navbars, footers, or invoices.
 */
export function LawaLogo({ size = 44, showWordmark = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <img
        src="/lawamedhub-logo.png"
        alt="LawaMedHub — Better Supplies. Better Care."
        style={{
          height: `${size}px`,
          width: 'auto',
          maxWidth: `${Math.round(size * 1.4)}px`,
          objectFit: 'contain',
        }}
      />
      {showWordmark && (
        <div style={{ lineHeight: 1.15 }}>
          <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--brand-green-dark)' }}>
            LAWA MEDHUB
          </strong>
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--brand-blue)' }}>
            Better Supplies. Better Care.
          </span>
        </div>
      )}
    </div>
  );
}
