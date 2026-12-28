export function ProductSpecsTable({ specs = {}, handlingType, certification }) {
  const entries = Object.entries(specs || {});

  return (
    <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
        <tbody>
          <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <th style={{ textAlign: 'left', padding: '8px 12px', background: 'var(--bg-page)', width: '40%' }}>
              Handling Class
            </th>
            <td style={{ padding: '8px 12px' }}>{handlingType || 'STANDARD'}</td>
          </tr>
          {certification && (
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <th style={{ textAlign: 'left', padding: '8px 12px', background: 'var(--bg-page)' }}>
                Certification
              </th>
              <td style={{ padding: '8px 12px' }}>{certification}</td>
            </tr>
          )}
          {entries.map(([key, value]) => (
            <tr key={key} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <th style={{ textAlign: 'left', padding: '8px 12px', background: 'var(--bg-page)' }}>{key}</th>
              <td style={{ padding: '8px 12px' }}>{String(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
