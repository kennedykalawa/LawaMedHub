import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { validateContactForm } from './contact-validation.js';

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errText = validateContactForm(form);
    if (errText) {
      setStatus({ type: 'err', text: errText });
      return;
    }
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      await apiRequest('/api/support', { method: 'POST', body: form });
      setStatus({ type: 'ok', text: 'Message received! Our medical supply team will respond shortly.' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="contact-form-card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.25rem' }}>Send Us a Message</h2>
      <div className="field-group">
        <label htmlFor="contact-name">Your Name / Clinic</label>
        <input
          id="contact-name"
          className="field-input"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-email">Email Address</label>
        <input
          id="contact-email"
          type="email"
          className="field-input"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-phone">Phone / WhatsApp</label>
        <input
          id="contact-phone"
          className="field-input"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          className="field-input"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-msg">Message</label>
        <textarea
          id="contact-msg"
          rows={4}
          className="field-input"
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      {status.text && (
        <p style={{ color: status.type === 'ok' ? 'var(--status-success)' : 'var(--status-danger)', fontSize: '0.9rem' }}>
          {status.text}
        </p>
      )}

      <button type="submit" className="btn-primary" disabled={sending} style={{ justifySelf: 'start' }}>
        {sending ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
