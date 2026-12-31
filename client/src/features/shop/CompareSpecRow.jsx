export function CompareSpecRow({ specKey, items = [] }) {
  return (
    <tr>
      <td><strong>{specKey}</strong></td>
      {items.map((item) => (
        <td key={item.id}>{item.specs?.[specKey] ?? '—'}</td>
      ))}
    </tr>
  );
}
