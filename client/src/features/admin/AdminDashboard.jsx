import { useState } from 'react';
import { clearAdminSession } from '../auth/auth-storage.js';
import { AdminTabsBar } from './AdminTabsBar.jsx';
import { AuditLogsPanel } from './AuditLogsPanel.jsx';
import { CatalogManager } from './CatalogManager.jsx';
import { CategoryManager } from './CategoryManager.jsx';
import { DiscountManager } from './DiscountManager.jsx';
import { OrdersManager } from './OrdersManager.jsx';
import { ReviewsManager } from './ReviewsManager.jsx';
import { TeamManager } from './TeamManager.jsx';
import './admin.css';

export function AdminDashboard({ admin, token, categories, onLogout, onCatalogChanged }) {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <main className="admin-page">
      <section className="admin-header glass-surface">
        <div>
          <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.82rem' }}>
            SELLER PORTAL
          </span>
          <h1 style={{ fontSize: '1.5rem' }}>LawaMedHub Admin</h1>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Signed in as <strong>{admin?.username || 'admin'}</strong> ({admin?.role || 'admin'})
          </span>
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            clearAdminSession();
            onLogout();
          }}
        >
          Sign Out
        </button>
      </section>

      <AdminTabsBar activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'orders' && <OrdersManager token={token} />}
      {activeTab === 'catalog' && (
        <CatalogManager categories={categories} token={token} onCatalogChanged={onCatalogChanged} />
      )}
      {activeTab === 'categories' && (
        <CategoryManager categories={categories} token={token} onChanged={onCatalogChanged} />
      )}
      {activeTab === 'discounts' && <DiscountManager token={token} />}
      {activeTab === 'reviews' && <ReviewsManager token={token} />}
      {activeTab === 'team' && <TeamManager token={token} currentAdmin={admin} />}
      {activeTab === 'audit' && <AuditLogsPanel token={token} />}
    </main>
  );
}
