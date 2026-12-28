import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { LawaLogo } from '../../shared/LawaLogo.jsx';
import { saveAdminSession } from './auth-storage.js';
import { validateLoginInputs } from './login-validation.js';
import './auth.css';

export function LoginPage({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateLoginInputs(username, password);
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { username, password },
      });
      saveAdminSession(res);
      onSuccess(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card glass-surface" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <LawaLogo size={42} />
        </div>
        <h1 style={{ fontSize: '1.35rem', textAlign: 'center' }}>Admin &amp; Seller Sign In</h1>

        <div className="field-group">
          <label htmlFor="adm-user">Username</label>
          <input
            id="adm-user"
            className="field-input"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="adm-pass">Password</label>
          <input
            id="adm-pass"
            type="password"
            className="field-input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.88rem' }}>{error}</p>}

        <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: 'center' }}>
          {loading ? 'Signing In...' : 'Sign In to Seller Portal'}
        </button>
      </form>
    </main>
  );
}
