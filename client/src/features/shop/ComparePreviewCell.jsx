import { getAssetUrl } from '../../shared/api-client.js';
import { Package } from '../../shared/icons.jsx';

export function ComparePreviewCell({ item }) {
  return (
    <td>
      {item.image_id ? (
        <img
          src={getAssetUrl(item.image_id)}
          alt={item.name}
          style={{ height: '64px', objectFit: 'contain' }}
        />
      ) : (
        <Package size={32} color="var(--brand-teal)" />
      )}
    </td>
  );
}
