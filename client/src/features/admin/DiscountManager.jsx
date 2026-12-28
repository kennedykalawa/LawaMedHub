import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { DiscountForm } from './DiscountForm.jsx';
import { DiscountTable } from './DiscountTable.jsx';

export function DiscountManager({ token }) {
  const [discounts, setDiscounts] = useState([]);

  const load = async () => {
    const res = await apiRequest('/api/discounts', { token });
    setDiscounts(res.discounts || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleToggle = async (id, isActive) => {
    setDiscounts((prev) => prev.map((d) => (d.id === id ? { ...d, is_active: isActive } : d)));
    await apiRequest(`/api/discounts/${id}/active`, { method: 'PATCH', token, body: { isActive } });
  };

  const handleDelete = async (id) => {
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
    await apiRequest(`/api/discounts/${id}`, { method: 'DELETE', token });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Promo Codes &amp; Offers</h2>
      <DiscountForm token={token} onCreated={(d) => setDiscounts((prev) => [d, ...prev])} />
      <DiscountTable discounts={discounts} onToggle={handleToggle} onDelete={handleDelete} />
    </section>
  );
}
