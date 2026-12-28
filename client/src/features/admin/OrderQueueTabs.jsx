const QUEUE_TABS = [
  { id: 'active', label: 'Active Queue' },
  { id: 'archive', label: 'Archive' },
  { id: 'trash', label: 'Trash' },
];

export function OrderQueueTabs({ activeQueue, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {QUEUE_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`cat-pill ${activeQueue === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
