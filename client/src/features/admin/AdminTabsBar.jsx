const ADMIN_TABS = [
  { id: 'orders', label: 'Orders & Invoices', adminOnly: false },
  { id: 'sales', label: 'Sales Report', adminOnly: false },
  { id: 'quotes', label: 'Bulk Quotes', adminOnly: false },
  { id: 'support', label: 'Support Tickets', adminOnly: false },
  { id: 'catalog', label: 'Catalog & Stock', adminOnly: false },
  { id: 'categories', label: 'Categories', adminOnly: false },
  { id: 'discounts', label: 'Discounts & Offers', adminOnly: false },
  { id: 'reviews', label: 'Reviews', adminOnly: false },
  { id: 'tips', label: 'Health Tips', adminOnly: false },
  { id: 'team', label: 'Team', adminOnly: true },
  { id: 'visitors', label: 'Visitors', adminOnly: true },
  { id: 'audit', label: 'Audit Logs', adminOnly: true },
];

export function AdminTabsBar({ activeTab, role = 'seller', onChange }) {
  const visibleTabs = ADMIN_TABS.filter((tab) => !tab.adminOnly || role === 'admin');

  return (
    <div className="admin-tabs">
      {visibleTabs.map((tab) => (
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
