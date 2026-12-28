const ADMIN_TABS = [
  { id: 'orders', label: 'Orders & Invoices' },
  { id: 'quotes', label: 'Bulk Quotes' },
  { id: 'support', label: 'Support Tickets' },
  { id: 'catalog', label: 'Catalog & Stock' },
  { id: 'categories', label: 'Categories' },
  { id: 'discounts', label: 'Discounts & Offers' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'tips', label: 'Health Tips' },
  { id: 'team', label: 'Team' },
  { id: 'visitors', label: 'Visitors' },
  { id: 'audit', label: 'Audit Logs' },
];

export function AdminTabsBar({ activeTab, onChange }) {
  return (
    <div className="admin-tabs">
      {ADMIN_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`cat-pill ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
