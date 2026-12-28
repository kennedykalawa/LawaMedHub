import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { validateSupportForm } from './support-validation.js';

export function SupportTicketForm() {
  const [form, setForm] = useState({
    orderNumber: '',
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errText = validateSupportForm(form);
    if (errText) {
      setStatus({ type: 'err', text: errText });
      return;
    }
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      await apiRequest('/api/support', { method: 'POST', body: form });
      setStatus({ type: 'ok', text: 'Support ticket opened! Our team will contact you shortly.' });
      setForm({ orderNumber: '', name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form-card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.22rem' }}>Open a Customer Support Ticket</h2>
      <input className="field-input" placeholder="Order Number (Optional, e.g. LMH-1001)" value={form.orderNumber} onChange={(e) => setForm({ ...form, orderNumber: e.target.value })} />
      <input className="field-input" placeholder="Your Name / Clinic" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="field-input" type="email" placeholder="Email Address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="field-input" placeholder="Phone / WhatsApp (Optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input className="field-input" placeholder="Subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      <textarea rows={4} className="field-input" placeholder="Describe your issue or inquiry..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />

      {status.text && (
        <p style={{ color: status.type === 'ok' ? 'var(--status-success)' : 'var(--status-danger)', fontSize: '0.88rem' }}>
          {status.text}
        </p>
      )}

      <button type="submit" className="btn-primary" disabled={submitting} style={{ justifySelf: 'start' }}>
        {submitting ? 'Submitting...' : 'Submit Support Ticket'}
      </button>
    </form>
  );
}
